/* 存档解析核心。所有函数都可以在浏览器里离线运行。 */
(function (global) {
  'use strict';

  var GUIDE = global.WaltzGuide || (typeof require !== 'undefined' ? require('./guide-data.js') : null);

  var Collectibles = global.WaltzCollectibles || (typeof require === 'function' ? require('./collectibles.js') : null);

  var MAIN_LEVEL_META = {
    'MainLevel_Cradle.dat': { area: 'cradle', name: '摇篮', en: 'Cradle' },
    'MainLevel_Forest.dat': { area: 'forest', name: '福戈森林', en: 'Forgo Forest' },
    'MainLevel_Station.dat': { area: 'station', name: '5号中央站', en: 'Central Station No.5' },
    'MainLevel_Restaurant.dat': { area: 'restaurant', name: 'EATEAT餐厅', en: 'Restaurant EATEAT' },
    'MainLevel_EnvyCastle.dat': { area: 'castle', name: '影之城', en: 'Shadow Castle' },
    'MainLevel_DesertField.dat': { area: 'desert', name: '沙海', en: 'Sea Desert' },
    'MainLevel_Volcano.dat': { area: 'james', name: '詹姆斯山', en: 'Mt. James' }
  };

  var CURRENT_AREA_NAMES = {
    AREA_CRADLE: '摇篮',
    AREA_OLD_HIDEOUT: '老旧据点',
    AREA_ROAD_TO_BIGFOOT_GARDEN: '前往大脚的庭园的路',
    AREA_FORGO_FOREST: '福戈森林',
    AREA_DEEP_FOREST: '圣所之林',
    AREA_FORGO_VIL: '福戈村',
    AREA_ORIGIN_LAKE: '始祖之湖',
    AREA_LOST_HIDEOUT: '废弃据点',
    AREA_DOCK: '码头',
    AREA_RESTAURANT_EATEAT: 'EATEAT餐厅',
    AREA_RESTAURANT_BACKSIDE: '餐厅后方',
    AREA_RESTAURANT_VENT: '通风口',
    AREA_RESTAURANT_2F: '餐厅2楼',
    AREA_RESTAURANT_3F: '餐厅3楼',
    AREA_RESTAURANT_4F: '餐厅4楼',
    AREA_GLUTTONY_BOSSROOM: '拉福的厨房',
    AREA_GLUTTONY_PRIVATEROOM: '拉福的房间',
    AREA_MACHINE_ROOM: '机械室',
    AREA_CENTRAL_STATION: '5号中央站',
    AREA_BLUE_NIGHT_SHOP: '蓝夜商会',
    AREA_A_ROOM: 'A房间',
    AREA_M_PUB: 'M的酒馆',
    AREA_TOII: '托伊玩具工坊',
    AREA_MISTAKE: '爆料报',
    AREA_BROWN_SUGAR_HQ: '黑砂糖团大本营',
    AREA_BROWN_SUGAR_SQUAD_HQ: '黑砂糖团大本营',
    AREA_VIRGIL_TOWER: '维吉尔之塔',
    AREA_CREEPY_FOREST: '寒栗之林',
    AREA_SHADOW_CASTLE: '影之城',
    AREA_CASTLE_BEYOND_MIRROR: '镜后之城',
    AREA_CASTLE_BEYOND_MIRROR_3F: '镜后之城3楼',
    AREA_SHADOW_CASTLE_3F: '影之城3楼',
    AREA_PIPO_ATELIER: '碧波的画室',
    AREA_LIBRARY: '书房',
    AREA_BATHROOM: '澡堂',
    AREA_TERRACE: '阳台',
    AREA_BASEMENT: '地下室',
    AREA_CATACOMB: '地下墓地',
    AREA_BANQUET_ENTRANCE: '宴会场入口',
    AREA_BANQUET_HALL: '宴会场',
    AREA_CASTELLAN_ROOM: '城主的房间',
    AREA_SEA_DESERT: '沙海',
    AREA_TEMPLE_OF_THE_FLAT: '俯伏神殿',
    AREA_STAR_CANYON: '星之峡谷',
    AREA_INSIDE_DUMBO: '噔宝的腹中',
    AREA_TEMPLE_ENTRANCE: '神殿入口',
    AREA_SAND_TRIBE_VILLAGE: '沙沙族村',
    AREA_FAUCET_OF_THE_WORLD: '世界水栓',
    AREA_TEMPLE_BACKSIDE: '村落后方',
    AREA_STAR_CANYON_DEEP: '星之峡谷深处',
    AREA_INKSTAR_NEST: '墨墨星巢穴',
    AREA_WRATH_ENTRANCE: '詹姆斯山入口',
    AREA_SKY_ISLAND: '不醒乐园',
    AREA_ISLAND_TOWN: '安息所',
    AREA_ISLAND_ORATORY: '祈祷室',
    AREA_ISLAND_CRIMSON_ISLAND: '赤云地带',
    AREA_ISLAND_TOWN_REAL: '苏醒安息所',
    AREA_ISLAND_AS_HIDEOUT: 'A/S团据点',
    AREA_HIGH_TREE: '沉睡者的树之宫殿',
    AREA_ISLAND_DANGER: '危险区域',
    AREA_JAMES_HAND: '詹姆斯的右手',
    AREA_JAMES_HEAD: '詹姆斯的头',
    AREA_JAMES_1F: '詹姆斯的脊椎1楼',
    AREA_JAMES_2F: '詹姆斯的脊椎2楼',
    AREA_JAMES_3F: '詹姆斯的脊椎3楼',
    AREA_JAMES_HOTSPRING: '淋巴温泉',
    AREA_JAMES_STOMACH: '詹姆斯的胃',
    AREA_JAMES_STOMACH_ENTRANCE: '詹姆斯的胃入口',
    AREA_JAMES_PANCREAS: '詹姆斯的胰脏',
    AREA_JAMES_HEARTROOM: '詹姆斯的心房',
    AREA_JAMES_LIVER: '詹姆斯的肝',
    AREA_JAMES_CECUM: '詹姆斯的盲肠',
    AREA_JAMES: '詹姆斯山',
    AREA_JAMES_TOPFLOOR: '詹姆斯山顶层',
    AREA_JAMES_OUTSIDE: '詹姆斯山外围',
    AREA_ARENA: '恶魔之口',
    AREA_ARENA_ENTER: '可疑的场所',
    AREA_MAINSHRINE: '最初的秘门',
    AREA_NOWHERE: '无处之地',
    AREA_NOWHERE_DOOR: '通往无处之地的门',
    AREA_PRIDE_HOUSE: '华尔兹的家',
    AREA_PRIDE_ROGUELITE: '未知地点',
    AREA_NAME_SLOTH_HIGHTREE: '沉睡者的树之宫殿'
  };

  var LAST_LEVEL_NAMES = {
    0: '摇篮',
    1: '福戈森林',
    2: '5号中央站',
    3: 'EATEAT餐厅',
    4: '影之城',
    5: '沙海',
    6: '詹姆斯山'
  };

  function isObject(value) {
    return value !== null && typeof value === 'object' && !Array.isArray(value);
  }

  function parseSaveData(value) {
    if (isObject(value)) return value;
    if (typeof value !== 'string') return null;
    try {
      return JSON.parse(value);
    } catch (error) {
      return null;
    }
  }

  function componentList(object) {
    return Array.isArray(object && object.componentSaveInfoList) ? object.componentSaveInfoList : [];
  }

  function getComponent(object, type) {
    var list = componentList(object);
    for (var i = 0; i < list.length; i += 1) {
      if (list[i] && list[i].componentType === type) return list[i];
    }
    return null;
  }

  function parseComponent(component) {
    if (!component) return null;
    return parseSaveData(component.saveDataStr);
  }

  function readPositionFromDescendant(notePath, objects, iconName) {
    var iconRoot = notePath + '/' + iconName;
    for (var i = 0; i < objects.length; i += 1) {
      var candidate = objects[i];
      if (!candidate || typeof candidate.path !== 'string') continue;
      if (candidate.path !== iconRoot && candidate.path.indexOf(iconRoot + '/') !== 0) continue;
      var list = componentList(candidate);
      for (var j = 0; j < list.length; j += 1) {
        if (!list[j] || list[j].componentType !== 'LoadSaveGameObject') continue;
        var state = parseComponent(list[j]);
        var pos = state && state.position;
        if (!pos || typeof pos.x !== 'number' || typeof pos.y !== 'number' || typeof pos.z !== 'number') continue;
        if (Math.abs(pos.x) + Math.abs(pos.y) + Math.abs(pos.z) > 0.0001) {
          return { x: pos.x, y: pos.y, z: pos.z };
        }
      }
    }
    return null;
  }

  function cleanSublevel(sublevel) {
    return String(sublevel || '').replace(/^SubLevel_/, '');
  }

  function mainLevelMeta(fileName) {
    return MAIN_LEVEL_META[fileName] || { area: 'other', name: '其他区域', en: 'Other' };
  }

  function friendlySector(fileName, objectPath) {
    var path = objectPath || '';
    var sublevel = cleanSublevel(path.split('/')[0]);

    if (/FieldPickableItem_Collection/.test(path)) {
      if (fileKey(fileName) === 'forest') {
        if (/LeafRoof/.test(path)) return 'A-2 · 叶屋顶';
        if (/SubLevel_Forest_A-2\//.test(path)) return 'A-2';
        if (/SubLevel_Forest_B-2\//.test(path)) return 'B-2';
        if (/SubLevel_Forest_C-1\//.test(path)) return 'C-1';
        if (/SubLevel_Forest_C-2\//.test(path)) return 'C-2';
      }
      if (fileKey(fileName) === 'station') {
        if (/LensHint_Collection/.test(path)) return sublevel.replace('Station_', '') + ' · 透镜隐藏点';
        var stationSub = sublevel.replace('Station_', '');
        if (stationSub === 'E-1') return 'E-1 · M的酒馆';
        if (stationSub === 'F-1') return 'F-1 · 托伊玩具工坊';
        if (stationSub === 'I-1') return 'I-1 · 黑砂糖团大本营';
        return stationSub;
      }
      if (fileKey(fileName) === 'restaurant') {
        if (/3F_Puzzle_02/.test(path)) return '3楼 · 水槽';
        if (/Vent_02/.test(path)) return '3楼–4楼 · 通风口';
      }
      if (fileKey(fileName) === 'castle') {
        if (/EnvyCastle_Outside/.test(path)) return '寒栗之林 · 迷雾区';
        if (/EnvyCastle_Hall\//.test(path)) return '主厅 · 吊灯';
        if (/Light_Hall/.test(path)) return '镜后之城 · 大厅';
        if (/Light_A-5/.test(path)) return '镜后之城 · A-5';
        return sublevel.replace(/^EnvyCastle_/, '');
      }
      if (fileKey(fileName) === 'desert') {
        if (/DesertField_Town/.test(path)) return '沙沙族村';
        return sublevel.replace(/^DesertField_/, '');
      }
      if (fileKey(fileName) === 'james') {
        if (/HotSpring/.test(path)) {
          return /POC_Lensable/.test(path) ? '淋巴温泉 · 透镜隐藏点' : '淋巴温泉';
        }
        if (/Volcano_2F_5/.test(path)) return '詹姆斯的胰脏';
        if (/Volcano_3F_2/.test(path) || /Volcano_3F_4/.test(path)) return '詹姆斯的心房';
        if (/POC_Lensable/.test(path)) return sublevel.replace(/^Volcano_/, '') + ' · 透镜隐藏点';
        return sublevel.replace(/^Volcano_/, '');
      }
    }

    if (/MusicSheet/i.test(path)) {
      if (/EnvyCastle_B-1/.test(path)) return 'B-1 · 画中乐谱';
      if (/Volcano_MainPassage/.test(path)) return 'MainPassage · 乐谱';
      return sublevel + ' · 乐谱';
    }

    return sublevel.replace(/^Station_/, '').replace(/^Restaurant_/, '').replace(/^EnvyCastle_/, '').replace(/^DesertField_/, '').replace(/^Volcano_/, '');
  }

  function fileKey(fileName) {
    if (fileName === 'MainLevel_Forest.dat') return 'forest';
    if (fileName === 'MainLevel_Station.dat') return 'station';
    if (fileName === 'MainLevel_Restaurant.dat') return 'restaurant';
    if (fileName === 'MainLevel_EnvyCastle.dat') return 'castle';
    if (fileName === 'MainLevel_DesertField.dat') return 'desert';
    if (fileName === 'MainLevel_Volcano.dat') return 'james';
    return 'other';
  }

  function scanLevelFile(fileName, doc) {
    var result = { notes: [], music: [] };
    if (!isObject(doc) || !Array.isArray(doc.objectSaveInfoList)) return result;

    var objects = doc.objectSaveInfoList;
    for (var i = 0; i < objects.length; i += 1) {
      var object = objects[i];
      if (!object || typeof object.path !== 'string') continue;
      var pickable = getComponent(object, 'FieldPickableItem');
      if (!pickable) continue;

      var isNote = object.path.indexOf('FieldPickableItem_Collection') !== -1;
      var isMusic = /MusicSheet/i.test(object.path);
      if (!isNote && !isMusic) continue;

      var state = parseComponent(pickable);
      var acquired = !!(state && state.isAcquired === true);
      var record = {
        key: fileName + '/' + object.path,
        mainFile: fileName,
        objectPath: object.path,
        acquired: acquired,
        position: readPositionFromDescendant(object.path, objects, isNote ? 'GMapIcon_Collection' : 'GMapIcon_Item'),
        sectorLabel: friendlySector(fileName, object.path),
        area: mainLevelMeta(fileName).area,
        areaName: mainLevelMeta(fileName).name
      };
      if (isNote) result.notes.push(record);
      if (isMusic) result.music.push(record);
    }
    return result;
  }

  function summarizeWarnings(files, savedLevelFiles) {
    var warnings = [];
    if (!isObject(files['PLAYER_SAVE_DATA.dat'])) {
      warnings.push('没有找到 PLAYER_SAVE_DATA.dat，存档槽、游戏时间、当前区域和背包数据会显示不全。');
    }
    if (!isObject(files['GAME_MANAGER_SAVE_DATA.dat'])) {
      warnings.push('没有找到 GAME_MANAGER_SAVE_DATA.dat，唱片、支线和部分解锁状态可能显示不全。');
    }
    if (!isObject(files['GMapManager.dat'])) {
      warnings.push('没有找到 GMapManager.dat，未解锁区域的判断会退回到按纸条点位数据判断，可能不够准确。');
    }
    if (savedLevelFiles.length === 0) {
      warnings.push('没有找到 MainLevel_*.dat 关卡存档。导入整个存档槽文件夹可读取更多点位状态。');
    }
    return warnings;
  }

  var AREA_UNLOCK_PATTERNS = {
    forest: /Gluttony_Forest|SubLevel_Forest_/i,
    station: /MapHub_Contents|SubLevel_Station_/i,
    restaurant: /Gluttony_Restaurant|SubLevel_Restaurant_/i,
    castle: /MapEnvy_Contents|SubLevel_EnvyCastle_/i,
    desert: /Greed_Desert|SubLevel_DesertField_/i,
    temple: /Greed_Temple|DesertTemple|SubLevel_DesertTemple/i,
    paradise: /Sloth_Island/i,
    tree: /Sloth_HighTree|Sloth_Hightree|MapSloth_HighTree/i,
    james: /MapWrath_Contents|SubLevel_Volcano_|SubLevel_WrathSub_/i,
    devil: /MapLust_|Lust_Contents|Lust_Arena|SubLevel_Lust|SubLevel_Devil/i
  };

  function detectManagerUnlockedAreas(gmap) {
    var unlocked = {};
    if (!isObject(gmap)) return unlocked;
    var parts = [];
    ['ActivatedMapSectorList', 'ActivatedMapPartsList', 'MapIconOwnerMapPieceIDList'].forEach(function (key) {
      if (Array.isArray(gmap[key])) {
        gmap[key].forEach(function (item) {
          if (typeof item === 'string') parts.push(item);
        });
      }
    });
    var text = parts.join(' ');
    Object.keys(AREA_UNLOCK_PATTERNS).forEach(function (key) {
      unlocked[key] = AREA_UNLOCK_PATTERNS[key].test(text);
    });
    return unlocked;
  }

  function collectAbilityStates(player, manager) {
    var items = player && Array.isArray(player.ItemList) ? player.ItemList : [];
    var specialAbilities = {};
    var equipment = {};
    var stamps = {};

    items.forEach(function (item) {
      if (!item) return;
      var type = Number(item.itemType);
      var id = Number(item.itemId);
      if (!Number.isFinite(type) || !Number.isFinite(id)) return;
      if (type === 302) specialAbilities[id] = true;
      if (type === 303) equipment[id] = true;
      if (type === 8) stamps[id] = true;
    });

    var episodes = {};
    if (manager && Array.isArray(manager.CompletedEpisodeList)) {
      manager.CompletedEpisodeList.forEach(function (id) {
        if (typeof id === 'string') episodes[id] = true;
      });
    }
    var hasLustEpisode = Object.keys(episodes).some(function (id) { return id.indexOf('Lust_') === 0; });
    var jamBombUnlocked = !!stamps[1] || !!episodes.Gluttony_ContractCompleted || !!episodes.Gluttony_DefeatGluttony;
    var doubleJumpUnlocked = !!stamps[6] || !!episodes.Lust_ChapterEnter || hasLustEpisode;

    var raw = {
      dash: !!specialAbilities[1],
      power: !!specialAbilities[24],
      fling: !!specialAbilities[29],
      punch: !!equipment[23],
      slingshot: !!equipment[3],
      hammer: !!equipment[9],
      hook: !!equipment[27],
      lens: !!specialAbilities[31],
      jam: true,
      jamBomb: jamBombUnlocked,
      doubleJump: doubleJumpUnlocked
    };

    var result = {};
    Object.keys(raw).forEach(function (id) {
      var info = GUIDE.abilities && GUIDE.abilities[id] ? GUIDE.abilities[id] : { name: id, en: '' };
      result[id] = { id: id, name: info.name, en: info.en, unlocked: raw[id] };
    });
    return result;
  }

  function analyzeSaveGroup(group) {
    var files = group && isObject(group.files) ? group.files : {};
    var manager = isObject(files['GAME_MANAGER_SAVE_DATA.dat']) ? files['GAME_MANAGER_SAVE_DATA.dat'] : null;
    var player = isObject(files['PLAYER_SAVE_DATA.dat']) ? files['PLAYER_SAVE_DATA.dat'] : null;
    var gmap = isObject(files['GMapManager.dat']) ? files['GMapManager.dat'] : null;
    var abilityStates = collectAbilityStates(player, manager);
    var managerUnlockedAreas = detectManagerUnlockedAreas(gmap);

    var levelFiles = Object.keys(files).filter(function (name) {
      return /^MainLevel_.*\.dat$/i.test(name) && isObject(files[name]) && Array.isArray(files[name].objectSaveInfoList);
    }).sort();

    var noteByKey = {};
    var musicObjects = [];
    levelFiles.forEach(function (name) {
      var scanned = scanLevelFile(name, files[name]);
      scanned.notes.forEach(function (note) { noteByKey[note.key] = note; });
      musicObjects = musicObjects.concat(scanned.music);
    });

    var globalAcquired = {};
    if (manager && Array.isArray(manager.AcquiredCollectionItemList)) {
      manager.AcquiredCollectionItemList.forEach(function (key) {
        if (typeof key === 'string') globalAcquired[key] = true;
      });
    }

    var usedKeys = {};
    var guideEntries = GUIDE.notes.map(function (guideNote) {
      var expectedKey = guideNote.mainFile && guideNote.objectPath
        ? guideNote.mainFile + '/' + guideNote.objectPath
        : null;
      var object = expectedKey ? noteByKey[expectedKey] : null;
      var isGloballyAcquired = !!(expectedKey && globalAcquired[expectedKey]);

      var status;
      var foundInLevel = !!object;
      if (object) {
        status = object.acquired ? 'acquired' : 'missing';
      } else if (isGloballyAcquired) {
        status = 'acquired';
      } else {
        status = 'unloaded';
      }

      if (expectedKey) usedKeys[expectedKey] = true;

      var requirements = (guideNote.requires || []).map(function (abilityId) {
        var ability = abilityStates[abilityId] || { id: abilityId, name: abilityId, en: '', unlocked: false };
        return {
          id: abilityId,
          name: ability.name,
          en: ability.en,
          unlocked: !!ability.unlocked
        };
      });
      var allRequirementsMet = requirements.every(function (req) { return req.unlocked; });
      var guideImages = Array.isArray(guideNote.images)
        ? guideNote.images.filter(Boolean)
        : (guideNote.image ? [guideNote.image] : []);

      return {
        n: guideNote.n,
        area: guideNote.area,
        title: guideNote.title,
        hint: guideNote.hint,
        sectorLabel: guideNote.sectorLabel || (object ? object.sectorLabel : ''),
        status: status,
        foundInLevel: foundInLevel,
        acquiredInGlobalList: isGloballyAcquired,
        position: object ? object.position : null,
        mainFile: guideNote.mainFile,
        objectPath: guideNote.objectPath,
        image: guideImages[0] || null,
        images: guideImages,
        requires: guideNote.requires || [],
        requirements: requirements,
        allRequirementsMet: allRequirementsMet,
        ready: status === 'missing' && foundInLevel && allRequirementsMet
      };
    });

    var extras = [];
    Object.keys(noteByKey).forEach(function (key) {
      if (usedKeys[key]) return;
      var note = noteByKey[key];
      extras.push({
        n: null,
        area: note.area,
        title: '新发现的纸条点位',
        hint: '这个点位没有出现在当前版本的攻略资料中，但存档里能读到它。',
        sectorLabel: note.sectorLabel,
        status: note.acquired ? 'acquired' : 'missing',
        foundInLevel: true,
        acquiredInGlobalList: !!globalAcquired[key],
        position: note.position,
        mainFile: note.mainFile,
        objectPath: note.objectPath,
        isExtra: true,
        image: null,
        images: [],
        requires: [],
        requirements: [],
        allRequirementsMet: true,
        ready: !note.acquired
      });
    });

    var allEntries = guideEntries.concat(extras);
    var counts = { total: allEntries.length, acquired: 0, missing: 0, unloaded: 0, loaded: 0 };
    allEntries.forEach(function (entry) {
      if (entry.status === 'acquired') counts.acquired += 1;
      if (entry.status === 'missing') counts.missing += 1;
      if (entry.status === 'unloaded') counts.unloaded += 1;
      if (entry.status !== 'unloaded') counts.loaded += 1;
    });

    var areaList = GUIDE.areaOrder.map(function (areaKey) {
      var area = GUIDE.areas[areaKey];
      return {
        key: areaKey,
        name: area.name,
        en: area.en,
        subtitle: area.subtitle,
        order: area.order,
        image: area.image || null,
        notes: []
      };
    });
    var areaByKey = {};
    areaList.forEach(function (area) { areaByKey[area.key] = area; });

    allEntries.forEach(function (entry) {
      if (!areaByKey[entry.area]) {
        areaByKey[entry.area] = {
          key: entry.area,
          name: '其他新点位',
          en: 'Other',
          subtitle: '当前攻略资料之外的点位',
          order: 99,
          image: null,
          notes: []
        };
        areaList.push(areaByKey[entry.area]);
      }
      areaByKey[entry.area].notes.push(entry);
    });

    areaList.forEach(function (area) {
      area.notes.sort(function (a, b) {
        if (a.n == null && b.n == null) return 0;
        if (a.n == null) return 1;
        if (b.n == null) return -1;
        return a.n - b.n;
      });
      area.acquired = area.notes.filter(function (n) { return n.status === 'acquired'; }).length;
      area.missing = area.notes.filter(function (n) { return n.status === 'missing'; }).length;
      area.unloaded = area.notes.filter(function (n) { return n.status === 'unloaded'; }).length;
      area.total = area.notes.length;
      area.missingAll = area.total - area.acquired;
      area.unlocked = !!managerUnlockedAreas[area.key] ||
        area.notes.some(function (n) { return n.foundInLevel || n.acquiredInGlobalList; });
      area.complete = area.unlocked && area.missingAll === 0;
      area.readyCount = area.notes.filter(function (n) { return n.ready; }).length;
    });
    areaList = areaList.filter(function (area) { return area.total > 0; }).sort(function (a, b) { return a.order - b.order; });

    var submittedRaw = manager && Number.isFinite(Number(manager.SubmittedCollectedItemCount))
      ? Number(manager.SubmittedCollectedItemCount) : null;
    var submitted = submittedRaw == null ? null : Math.min(submittedRaw, counts.acquired);
    var inHand = submitted == null ? null : Math.max(0, counts.acquired - submitted);

    var musicOwned = [];
    if (manager && Array.isArray(manager.MusicSheetItemIDList)) musicOwned = manager.MusicSheetItemIDList.slice();
    var missingMusic = musicObjects.filter(function (music) { return !music.acquired; });

    var warnings = summarizeWarnings(files, levelFiles);
    if (group && group.error) warnings.push(group.error);
    if (levelFiles.length > 0 && allEntries.length === 0) {
      warnings.push('读到了关卡文件，但没有识别到舌尖纸条数据。它可能来自不同的游戏版本，或者选择的不是《磕磕绊绊圆舞曲》的存档。');
    }

    var meta = {
      slotId: player && player.slotId != null ? player.slotId : null,
      playTimeSec: player && Number.isFinite(Number(player.totalPlayTimeSec)) ? Number(player.totalPlayTimeSec) : null,
      lastSavedUnixTime: player && Number.isFinite(Number(player.LastSavedUnixTime)) ? Number(player.LastSavedUnixTime) : null,
      areaName: player && typeof player.areaName === 'string' ? player.areaName : null,
      areaLabel: friendlyCurrentArea(player && player.areaName),
      lastMainLevelID: player && Number.isFinite(Number(player.lastMainLevelID)) ? Number(player.lastMainLevelID) : null,
      lastMainLevelName: player && LAST_LEVEL_NAMES[player.lastMainLevelID] ? LAST_LEVEL_NAMES[player.lastMainLevelID] : null,
      levelFiles: levelFiles,
      fileCount: Object.keys(files).length
    };

    return {
      label: group && group.label ? group.label : '所选存档',
      meta: meta,
      counts: counts,
      submitted: submitted,
      submittedRaw: submittedRaw,
      inHand: inHand,
      areas: areaList,
      entries: allEntries,
      extras: extras,
      abilities: abilityStates,
      collections: Collectibles ? Collectibles.analyze(files, player, manager, group) : [],
      music: {
        ownedCount: musicOwned.length,
        ownedIds: musicOwned,
        loadedObjects: musicObjects,
        missingObjects: missingMusic,
        missingCount: missingMusic.length
      },
      warnings: warnings,
      guideCount: guideEntries.length,
      hasLevelFiles: levelFiles.length > 0,
      hasPlayerOrManager: !!(player || manager)
    };
  }

  function friendlyCurrentArea(code) {
    if (!code || typeof code !== 'string') return null;
    if (CURRENT_AREA_NAMES[code]) return CURRENT_AREA_NAMES[code];
    return code.replace(/^AREA_/, '').replace(/_\d+$/, '').replace(/_/g, ' ');
  }

  function formatPlayTime(seconds) {
    if (seconds == null || !Number.isFinite(Number(seconds))) return '未知';
    var total = Math.max(0, Math.floor(Number(seconds)));
    var hours = Math.floor(total / 3600);
    var minutes = Math.floor((total % 3600) / 60);
    if (hours > 0) return hours + ' 小时 ' + minutes + ' 分钟';
    return minutes + ' 分钟';
  }

  function formatDate(unixSeconds) {
    if (unixSeconds == null || !Number.isFinite(Number(unixSeconds))) return '未知';
    var date = new Date(Number(unixSeconds) * 1000);
    if (isNaN(date.getTime())) return '未知';
    function pad(value) { return value < 10 ? '0' + value : String(value); }
    return date.getFullYear() + '-' + pad(date.getMonth() + 1) + '-' + pad(date.getDate()) + ' ' + pad(date.getHours()) + ':' + pad(date.getMinutes());
  }

  global.WaltzEngine = {
    analyzeSaveGroup: analyzeSaveGroup,
    friendlyCurrentArea: friendlyCurrentArea,
    formatPlayTime: formatPlayTime,
    formatDate: formatDate,
    cleanSublevel: cleanSublevel,
    mainLevelMeta: mainLevelMeta,
    guide: GUIDE
  };

  if (typeof module !== 'undefined' && module.exports) {
    module.exports = global.WaltzEngine;
  }
})(typeof window !== 'undefined' ? window : globalThis);
