/* 收集品的存档对照。游戏资料和存档证据各自保留。 */
(function (global) {
  'use strict';

  var DATA = global.WaltzCollectibleData ||
    (typeof require === 'function' ? require('./collectible-data.js') : null);

  var labels = {
    heart: '生命碎片', syrup: '糖浆碎片', records: '唱片', parts: '武器零件',
    items: '道具', stones: '魔力石', arcade: '游戏机', quests: '支线任务'
  };

  var statusLabels = {
    acquired: '已收集', missing: '未收集', unknown: '待确认', inProgress: '进行中'
  };

  function readJson(value) {
    if (typeof value !== 'string') return value;
    try { return JSON.parse(value); } catch (error) { return null; }
  }

  function objectIndex(files) {
    var index = new Map();
    Object.entries(files).forEach(function (pair) {
      var level = /^MainLevel_(.+)\.dat$/i.exec(pair[0]);
      var objects = pair[1] && pair[1].objectSaveInfoList;
      if (!level || !Array.isArray(objects)) return;
      objects.forEach(function (obj) {
        if (!obj || typeof obj.path !== 'string' || !Array.isArray(obj.componentSaveInfoList)) return;
        var path = obj.path.replace(/^MainLevel_[^/]+\//, '');
        index.set(level[1] + '/' + path, obj.componentSaveInfoList);
      });
    });
    return index;
  }

  function pointState(point, index) {
    var list = index.get(point.level + '/' + point.path) || [];
    var component = list.find(function (entry) { return entry && entry.componentType === point.component; });
    var save = component && readJson(component.saveDataStr);
    if (!save) return 'unknown';
    if (typeof save.isAcquired === 'boolean') return save.isAcquired ? 'acquired' : 'missing';
    if (point.component === 'TreasureChest' && typeof save.isOpened === 'boolean') {
      return save.isOpened ? 'acquired' : 'missing';
    }
    return 'unknown';
  }

  function numericId(value) {
    return (typeof value === 'number' || (typeof value === 'string' && /^\d+$/.test(value)))
      ? Number(value) : null;
  }

  function inventoryAmount(inventory, type, id) {
    if (!inventory) return null;
    var matching = inventory.filter(function (item) {
      return item && numericId(item.itemType) === type && numericId(item.itemId) === id;
    });
    if (!matching.length) return 0;
    var amounts = matching.map(function (item) {
      return numericId(item.itemValue == null ? item.itemCount : item.itemValue);
    });
    return amounts.some(function (amount) { return amount == null; })
      ? null : amounts.reduce(function (sum, amount) { return sum + amount; }, 0);
  }

  function findArcadeList(doc, slotId) {
    if (!doc || typeof doc !== 'object') return null;
    if (Array.isArray(doc.ArcadeCheckList)) return doc.ArcadeCheckList;
    var matches = [];
    if (doc.slotSaveData && Array.isArray(doc.slotSaveData.ArcadeCheckList)) {
      return doc.slotSaveData.ArcadeCheckList;
    }
    Object.values(doc).forEach(function (value) {
      var candidate = readJson(value);
      if (!candidate || typeof candidate !== 'object') return;
      if (Array.isArray(candidate.ArcadeCheckList)) matches.push(candidate);
    });
    if (matches.length === 1) return matches[0].ArcadeCheckList;
    var slot = matches.filter(function (entry) { return slotId != null && Number(entry.slotId) === Number(slotId); });
    return slot.length === 1 ? slot[0].ArcadeCheckList : null;
  }

  function arcadeProgress(files, player, manager) {
    // 当前版本把 ArcadeCheckList 放在 GAME_MANAGER_SAVE_DATA 的 AchievementSlotSaveData 里。
    // 仍保留独立的 ACHIEVEMENT_SAVE_DATA.dat 兼容分支，方便读取旧备份。
    var list = manager && manager.AchievementSlotSaveData &&
      Array.isArray(manager.AchievementSlotSaveData.ArcadeCheckList)
      ? manager.AchievementSlotSaveData.ArcadeCheckList
      : manager && Array.isArray(manager.ArcadeCheckList)
        ? manager.ArcadeCheckList
        : findArcadeList(files['ACHIEVEMENT_SAVE_DATA.dat'], player && player.slotId);
    if (!list) return null;
    var keys = new Set();
    var recognized = list.every(function (entry) {
      if (typeof entry === 'string' && /^CLEAR_ARCADE_\d+$/.test(entry)) {
        keys.add(entry);
        return true;
      }
      return false;
    });
    return recognized ? keys : null;
  }

  var QUEST_PLACE_LEVELS = [
    ['摇篮', 'Cradle'],
    ['福戈森林', 'Forest'], ['寒栗之林', 'Forest'],
    ['5号中央站', 'Station'],
    ['EATEAT餐厅', 'Restaurant'],
    ['影之城', 'EnvyCastle'], ['镜后之城', 'EnvyCastle'], ['地下墓地', 'EnvyCastle'],
    ['沙海', 'DesertField'], ['沙沙族村', 'DesertField'], ['星之峡谷', 'DesertField'],
    ['俯伏神殿', 'DesertTemple'],
    ['噔宝的腹中', 'Dumbo'],
    ['不醒乐园', 'Island'], ['危险区域', 'Island'], ['安息所', 'Island'], ['风之路', 'Island'],
    ['沉睡者的树之宫殿', 'HighTree'],
    ['詹姆斯山', 'Volcano'], ['詹姆斯的胃', 'Volcano'], ['淋巴温泉', 'Volcano'],
    ['恶魔之口', 'Arena'], ['华尔兹的家', 'House']
  ];

  function questLevel(item, step) {
    var places = [
      step && step.place,
      item.guide && item.guide.place,
      item.place
    ];
    for (var i = 0; i < places.length; i += 1) {
      if (!places[i]) continue;
      for (var j = 0; j < QUEST_PLACE_LEVELS.length; j += 1) {
        if (places[i].indexOf(QUEST_PLACE_LEVELS[j][0]) !== -1) return QUEST_PLACE_LEVELS[j][1];
      }
    }
    return item.level || '';
  }

  function questProgress(manager) {
    var list = manager && manager.QuestProgressList;
    if (!Array.isArray(list)) return null;
    var progress = new Map();
    list.forEach(function (entry) {
      var row = readJson(entry);
      var id = typeof entry === 'string' && entry.indexOf('MiniQuest_') === 0 ? entry
        : row && (row.QuestKey || row.questID || row.questId);
      if (typeof id !== 'string' || !id.startsWith('MiniQuest_')) return;
      var base = id.split('#')[0];
      var finished = /#END$/i.test(id) || (row && row.isCompleted === true);
      var existing = progress.get(base);
      if (!existing || existing.status !== 'acquired') {
        progress.set(base, { id: id, status: finished ? 'acquired' : 'inProgress' });
      }
    });
    return progress;
  }

  function analyze(files, player, manager) {
    var index = objectIndex(files);
    var inventory = player && Array.isArray(player.ItemList) ? player.ItemList : null;
    var records = manager && Array.isArray(manager.MusicSheetItemIDList)
      ? new Set(manager.MusicSheetItemIDList.map(numericId)) : null;
    var arcades = arcadeProgress(files, player, manager);
    var quests = questProgress(manager);
    var submitted = numericId(manager && manager.SubmittedCollectedItemCount);

    return Object.entries(DATA.categories).map(function (pair) {
      var category = pair[0];
      var summaries = [];
      var entries = [];
      pair[1].forEach(function (item) {
        var amount = item.type ? inventoryAmount(inventory, item.type, item.id) : null;
        if (category === 'heart' || category === 'syrup' || category === 'parts') {
          summaries.push({ name: item.name, amount: amount, needed: item.needed });
        }

        if (category === 'quests') {
          var progress = quests && quests.get(item.id);
          var step = item.steps.find(function (candidate) { return progress && candidate.id === progress.id; }) || item.steps[0];
          entries.push({
            name: item.name, media: item.media,
            level: item.level || questLevel(item, step),
            place: item.guide ? item.guide.place : step && step.place,
            hint: item.guide ? item.guide.hint : step && step.hint, reference: item.guide && item.guide.url,
            status: progress ? progress.status : 'unknown'
          });
          return;
        }

        var pointEntries = item.points.map(function (point) {
          var sector = point.path.split('/')[0].replace(/^SubLevel_/, '');
          var prefix = point.level + '_';
          if (sector.startsWith(prefix)) sector = sector.slice(prefix.length);
          var hint = point.component === 'TreasureChest' ? '宝箱' : '场景拾取';
          if (/Lens|Lensable/i.test(point.path)) hint += ' · 透镜隐藏点';
          return {
            name: item.name, level: point.level, place: sector, hint: category === 'arcade' ? '前往该分区与游戏机互动' : hint,
            usage: item.usage, media: item.media,
            path: point.path, ability: point.ability, status: pointState(point, index)
          };
        });

        if (category === 'arcade') {
          entries.push(Object.assign(pointEntries[0], {
            status: arcades ? (arcades.has(item.id) ? 'acquired' : 'missing') : 'unknown'
          }));
          return;
        }

        var rewardEntry = item.noteReward ? {
          name: item.name, level: 'Station', place: '爆料报 · 提交 ' + item.noteReward + ' 张舌尖纸条',
          status: submitted == null ? 'unknown' : submitted >= item.noteReward ? 'acquired' : 'missing'
        } : null;

        if (category === 'heart' || category === 'syrup' || category === 'parts') {
          entries.push.apply(entries, pointEntries);
          if (rewardEntry) entries.push(rewardEntry);
          (item.shops || []).forEach(function (shop) {
            entries.push({ name: item.name, level: shop.level, place: shop.place,
              hint: '售价 ' + shop.price + ' 灵币', status: 'unknown' });
          });
          return;
        }

        var isPersistent = category === 'stones' || item.type === 302 || item.type === 303;
        var evidence = pointEntries.map(function (point) { return point.status; });
        if (rewardEntry) evidence.push(rewardEntry.status);
        var owned = amount > 0 || (category === 'records' && records && records.has(item.id));
        var missing = evidence.length > 0 && evidence.every(function (status) { return status === 'missing'; });
        if (category === 'records' && records) missing = !records.has(item.id);
        if (isPersistent && amount === 0) missing = true;

        var primary = pointEntries[0] || { level: item.level, place: item.place };
        var sources = pointEntries.slice();
        if (rewardEntry) sources.push(rewardEntry);
        (item.shops || []).forEach(function (shop) {
          sources.push({ level: shop.level, place: shop.place, hint: '售价 ' + shop.price + ' 灵币' });
        });
        if (item.guide) {
          sources.unshift(item.guide);
          primary = item.guide;
        } else if (!primary.level && sources.length) {
          primary = sources[0];
        }
        entries.push({
          name: item.name, level: primary.level, place: primary.place, itemType: item.type, itemId: item.id,
          usage: item.usage, media: item.media, reference: item.guide && item.guide.url,
          sources: sources, status: owned || evidence.includes('acquired') ? 'acquired' : missing ? 'missing' : 'unknown'
        });
      });

      return {
        id: category, name: labels[category], entries: entries, summaries: summaries,
        reference: DATA.references && DATA.references[category],
        media: DATA.categoryPhotos && DATA.categoryPhotos[category],
        coverage: category === 'arcade' && !arcades ? '需要存档槽内可识别的游戏机记录才能判断是否游玩。' :
          (category === 'heart' || category === 'syrup' || category === 'parts') ?
            '清单覆盖已找到的来源。背包数量会随合成、升级等操作变化。' : '' ,
        acquired: entries.filter(function (entry) { return entry.status === 'acquired'; }).length,
        missing: entries.filter(function (entry) { return entry.status === 'missing'; }).length,
        unknown: entries.filter(function (entry) { return entry.status === 'unknown'; }).length,
        inProgress: entries.filter(function (entry) { return entry.status === 'inProgress'; }).length
      };
    });
  }

  var api = { analyze: analyze, levels: DATA.levels, levelPhotos: DATA.levelPhotos, statusLabels: statusLabels };
  global.WaltzCollectibles = api;
  if (typeof module !== 'undefined' && module.exports) module.exports = api;
})(typeof window !== 'undefined' ? window : globalThis);

