(function () {
  'use strict';

  var GUIDE = window.WaltzGuide;
  var Engine = window.WaltzEngine;
  var Collectibles = window.WaltzCollectibles;

  var ICONS = {
    lock: '<svg viewBox="0 0 24 24" aria-hidden="true"><rect x="4.8" y="10.2" width="14.4" height="10.1" rx="2.7" fill="none" stroke="currentColor" stroke-width="1.9"/><path d="M8.2 10.2V7.4a3.8 3.8 0 0 1 7.6 0v2.8" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round"/><circle cx="12" cy="15.2" r="1.25" fill="currentColor"/></svg>',
    pin: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 21s6.5-6 6.5-11.2A6.5 6.5 0 0 0 5.5 9.8C5.5 15 12 21 12 21Z" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linejoin="round"/><circle cx="12" cy="9.8" r="2.1" fill="none" stroke="currentColor" stroke-width="1.9"/></svg>',
    arrow: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M5 12h13m0 0-5-5m5 5-5 5" fill="none" stroke="currentColor" stroke-width="2.1" stroke-linecap="round" stroke-linejoin="round"/></svg>',
    back: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="m14 6-6 6 6 6" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"/></svg>',
    tick: '<svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="12" r="8.5" fill="none" stroke="currentColor" stroke-width="2"/><path d="m8.4 12.3 2.4 2.4 4.8-5" fill="none" stroke="currentColor" stroke-width="2.1" stroke-linecap="round" stroke-linejoin="round"/></svg>',
    slot: '<svg viewBox="0 0 24 24" aria-hidden="true"><rect x="4" y="5" width="16" height="14" rx="2.5" fill="none" stroke="currentColor" stroke-width="1.8"/><path d="M4 9.5h16M8 5v4.5" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round"/></svg>',
    clock: '<svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="12" r="8.3" fill="none" stroke="currentColor" stroke-width="1.8"/><path d="M12 7.5v5l3.2 2" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"/></svg>',
    calendar: '<svg viewBox="0 0 24 24" aria-hidden="true"><rect x="4" y="6" width="16" height="14" rx="2.2" fill="none" stroke="currentColor" stroke-width="1.8"/><path d="M8 4v4M16 4v4M4 10h16" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round"/></svg>'
  };

  var SAVE_ROOT = '%USERPROFILE%\\AppData\\LocalLow\\Flyway Games\\WaltzAndJam\\Save\\RELEASE';

  var state = {
    analyses: [],
    selectedId: null,
    view: 'overview',
    currentMapKey: null,
    collection: 'notes',
    overviewScrollY: 0,
    busy: false
  };

  var currentAnalysis = null;
  var photoGalleries = {};
  var photoGallerySeq = 0;
  var currentPhotoGallery = null;
  var currentPhotoIndex = 0;
  var toastTimer = null;
  var dragDepth = 0;
  var draggingFiles = false;
  var el = {};

  function $(selector, root) {
    return (root || document).querySelector(selector);
  }

  function escapeHtml(value) {
    return String(value == null ? '' : value).replace(/[&<>"']/g, function (char) {
      return {
        '&': '&amp;',
        '<': '&lt;',
        '>': '&gt;',
        '"': '&quot;',
        "'": '&#39;'
      }[char];
    });
  }

  function pad2(value) {
    return value < 10 ? '0' + value : String(value);
  }

  function normalizePath(path) {
    return String(path || '').replace(/\\/g, '/').replace(/^\/+/, '');
  }

  function isFileDrag(event) {
    var types = event.dataTransfer && event.dataTransfer.types;
    if (!types) return false;
    for (var i = 0; i < types.length; i += 1) {
      if (String(types[i]).toLowerCase() === 'files') return true;
    }
    return false;
  }

  function setBusy(value) {
    state.busy = value;
    el.loadingOverlay.hidden = !value;
  }

  function showToast(message) {
    window.clearTimeout(toastTimer);
    el.toast.textContent = message;
    el.toast.classList.add('show');
    toastTimer = window.setTimeout(function () {
      el.toast.classList.remove('show');
    }, 2800);
  }

  function showLandingError(message) {
    document.body.classList.remove('results-active');
    state.view = 'landing';
    el.landingView.hidden = false;
    el.results.hidden = true;
    el.landingError.textContent = message;
    el.landingError.hidden = false;
    try {
      history.replaceState({ waltzView: 'landing' }, '');
    } catch (error) {
      // Ignore History API restrictions.
    }
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }

  function reportProblem(message) {
    if (state.analyses.length > 0 && !el.results.hidden) {
      var item = document.createElement('div');
      item.className = 'warning-item';
      item.textContent = message;
      el.warnings.appendChild(item);
      item.scrollIntoView({ behavior: 'smooth', block: 'center' });
      showToast('这次没有读取成功，请看黄色提示');
      return;
    }
    showLandingError(message);
  }

  function getErrorMessage(error) {
    if (error && error.name === 'SyntaxError') return '文件内容不是可识别的 JSON 存档';
    if (error && error.message) return error.message;
    return '未知错误';
  }

  function supportsBrowserFeatures() {
    return typeof window.DecompressionStream === 'function' && typeof window.Blob === 'function';
  }

  async function decodeDatFile(file) {
    var buffer = await file.arrayBuffer();
    var bytes = new Uint8Array(buffer);

    if (bytes.length >= 2 && bytes[0] === 0x1F && bytes[1] === 0x8B) {
      if (typeof window.DecompressionStream !== 'function') {
        throw new Error('当前浏览器不支持解压 gzip 存档');
      }
      var stream = new Blob([buffer]).stream().pipeThrough(new window.DecompressionStream('gzip'));
      buffer = await new Response(stream).arrayBuffer();
    }

    var text = new TextDecoder('utf-8').decode(buffer);
    if (text.charCodeAt(0) === 0xFEFF) text = text.slice(1);
    return JSON.parse(text);
  }

  function groupLabelFromDir(dir) {
    var parts = dir ? dir.split('/').filter(Boolean) : [];
    var leaf = parts.length ? parts[parts.length - 1] : '';
    if (leaf === '1') return '当前存档槽 1';
    if (/^1_\d+$/.test(leaf)) return '备份槽 ' + leaf.slice(2);
    return leaf || '所选 .dat 文件';
  }

  function buildGroups(fileEntries) {
    var groups = new Map();

    fileEntries.forEach(function (entry) {
      var normalized = normalizePath(entry.path || (entry.file && entry.file.name) || '');
      var name = normalized.split('/').pop();
      if (!name || !/\.dat$/i.test(name)) return;

      var dir = normalized.indexOf('/') !== -1 ? normalized.slice(0, normalized.lastIndexOf('/')) : '';
      var id = dir || '__flat__';
      var group = groups.get(id);
      if (!group) {
        group = {
          id: id,
          dir: dir,
          label: groupLabelFromDir(dir),
          isCurrentSlot: dir.split('/').pop() === '1',
          files: new Map()
        };
        groups.set(id, group);
      }
      group.files.set(name, entry.file);
    });

    return Array.from(groups.values());
  }

  function isSaveGroup(group) {
    if (group.files.has('PLAYER_SAVE_DATA.dat') || group.files.has('GAME_MANAGER_SAVE_DATA.dat')) return true;
    var names = Array.from(group.files.keys());
    return names.some(function (name) { return /^MainLevel_.*\.dat$/i.test(name); });
  }

  async function decodeGroup(group) {
    var files = {};
    var warnings = [];

    await Promise.all(Array.from(group.files.entries()).map(async function (pair) {
      var name = pair[0];
      var file = pair[1];
      try {
        files[name] = await decodeDatFile(file);
      } catch (error) {
        warnings.push('「' + name + '」没有读出来：' + getErrorMessage(error));
      }
    }));

    return {
      id: group.id,
      dir: group.dir,
      label: group.label,
      isCurrentSlot: group.isCurrentSlot,
      files: files,
      warnings: warnings
    };
  }

  function compareAnalyses(a, b) {
    if (a.isCurrentSlot !== b.isCurrentSlot) return a.isCurrentSlot ? -1 : 1;
    var at = a.meta.lastSavedUnixTime || 0;
    var bt = b.meta.lastSavedUnixTime || 0;
    if (bt !== at) return bt - at;
    return String(a.label).localeCompare(String(b.label), 'zh-CN');
  }

  function optionLabel(analysis) {
    var date = Engine.formatDate(analysis.meta.lastSavedUnixTime);
    var timePart = date === '未知' ? '' : ' · ' + date.slice(5);
    return analysis.label + ' · ' + analysis.counts.acquired + '/' + analysis.counts.total + timePart;
  }

  function describeGroupError(analyses) {
    var warnings = [];
    analyses.forEach(function (analysis) {
      (analysis.warnings || []).forEach(function (warning) {
        if (warnings.indexOf(warning) === -1) warnings.push(warning);
      });
    });
    if (warnings.length) return ' 详情：' + warnings.slice(0, 2).join('；');
    return '';
  }

  async function analyzeFileEntries(fileEntries) {
    var datEntries = fileEntries.filter(function (entry) {
      var name = (entry.file && entry.file.name) || entry.path || '';
      return /\.dat$/i.test(name);
    });

    if (!datEntries.length) {
      reportProblem('没有找到 .dat 存档文件。请选择存档槽「1」整个文件夹，或者确认你拖入的是《磕磕绊绊圆舞曲》的存档。');
      return;
    }

    var groups = buildGroups(datEntries).filter(isSaveGroup);
    if (!groups.length) {
      reportProblem('这些文件里没有找到《磕磕绊绊圆舞曲》的存档。请选择存档槽「1」文件夹，里面应该有 PLAYER_SAVE_DATA.dat 和 MainLevel_*.dat。');
      return;
    }

    var decoded = await Promise.all(groups.map(decodeGroup));
    var analyses = decoded.map(function (group) {
      var result = Engine.analyzeSaveGroup(group);
      result.id = group.id;
      result.dir = group.dir;
      result.isCurrentSlot = group.isCurrentSlot;
      result.warnings = (group.warnings || []).concat(result.warnings || []);
      return result;
    });

    var usable = analyses.filter(function (analysis) { return analysis.hasLevelFiles || analysis.hasPlayerOrManager; }).sort(compareAnalyses);
    if (!usable.length) {
      reportProblem('没有读到有效的玩家、游戏管理或关卡存档。请选择存档槽「1」整个文件夹。' + describeGroupError(analyses));
      return;
    }

    state.analyses = usable;
    state.selectedId = usable[0].id;
    state.view = 'overview';
    state.currentMapKey = null;
    state.overviewScrollY = 0;
    el.landingError.hidden = true;

    try {
      if (document.body.classList.contains('results-active')) {
        history.replaceState({ waltzView: 'overview' }, '');
      } else {
        history.pushState({ waltzView: 'overview' }, '');
      }
    } catch (error) {
      // The page still works if a browser blocks History API on file:// pages.
    }

    renderResults(true);
  }

  async function handleEntries(fileEntries) {
    if (state.busy) return;
    if (!supportsBrowserFeatures()) {
      showLandingError('这个浏览器版本不能解压存档。请用 Microsoft Edge 或 Google Chrome 打开本工具。');
      return;
    }
    if (el.results.hidden) el.landingError.hidden = true;

    setBusy(true);
    try {
      await analyzeFileEntries(fileEntries);
    } catch (error) {
      console.error(error);
      reportProblem('读取存档时出错：' + getErrorMessage(error));
    } finally {
      setBusy(false);
      el.folderInput.value = '';
      el.filesInput.value = '';
    }
  }

  function readDirectoryEntries(reader) {
    return new Promise(function (resolve, reject) {
      var all = [];
      function next() {
        reader.readEntries(function (batch) {
          if (!batch.length) {
            resolve(all);
            return;
          }
          all = all.concat(Array.from(batch));
          next();
        }, reject);
      }
      next();
    });
  }

  function entryFile(entry) {
    return new Promise(function (resolve, reject) {
      entry.file(resolve, reject);
    });
  }

  async function walkEntry(entry) {
    if (!entry) return [];
    if (entry.isFile) {
      var file = await entryFile(entry);
      return [{ file: file, path: normalizePath(entry.fullPath || ('/' + entry.name)) }];
    }
    if (entry.isDirectory) {
      var reader = entry.createReader();
      var children = await readDirectoryEntries(reader);
      var files = [];
      for (var i = 0; i < children.length; i += 1) {
        var found = await walkEntry(children[i]);
        files = files.concat(found);
      }
      return files;
    }
    return [];
  }

  async function filesFromDataTransfer(dataTransfer) {
    if (!dataTransfer) return [];
    var items = dataTransfer.items ? Array.from(dataTransfer.items) : [];
    var roots = [];

    items.forEach(function (item) {
      if (item.kind !== 'file') return;
      if (typeof item.webkitGetAsEntry === 'function') {
        var entry = item.webkitGetAsEntry();
        if (entry) roots.push(entry);
      }
    });

    if (roots.length) {
      var lists = [];
      for (var i = 0; i < roots.length; i += 1) {
        lists.push(await walkEntry(roots[i]));
      }
      return [].concat.apply([], lists);
    }

    return Array.from(dataTransfer.files || []).map(function (file) {
      return { file: file, path: file.name };
    });
  }

  function filesFromInput(fileList) {
    return Array.from(fileList || []).map(function (file) {
      return { file: file, path: file.webkitRelativePath || file.name };
    });
  }

  function revealDrag() {
    if (!draggingFiles) return;
    el.dragOverlay.hidden = false;
    el.dropzone.classList.add('is-dragging');
  }

  function hideDrag() {
    draggingFiles = false;
    dragDepth = 0;
    el.dragOverlay.hidden = true;
    el.dropzone.classList.remove('is-dragging');
  }

  function openHelp() {
    if (!el.helpDialog) return;
    if (typeof el.helpDialog.showModal === 'function') {
      if (!el.helpDialog.open) el.helpDialog.showModal();
    } else {
      el.helpDialog.setAttribute('open', '');
    }
  }

  function closeHelp() {
    if (!el.helpDialog) return;
    if (typeof el.helpDialog.close === 'function') {
      el.helpDialog.close();
    } else {
      el.helpDialog.removeAttribute('open');
    }
  }

  function setPhotoGalleryPosition(galleryId, index) {
    var gallery = photoGalleries[galleryId];
    if (!gallery || !gallery.images.length) return;
    var total = gallery.images.length;
    currentPhotoGallery = gallery;
    currentPhotoIndex = ((index % total) + total) % total;
    el.photoDialogImage.src = gallery.images[currentPhotoIndex];
    el.photoDialogImage.alt = (gallery.caption || '纸条位置') + '，第 ' + (currentPhotoIndex + 1) + ' 张，共 ' + total + ' 张';
    el.photoCaption.textContent = gallery.caption || '';
    if (el.photoDialogCount) {
      el.photoDialogCount.textContent = '（' + (currentPhotoIndex + 1) + '/' + total + '）';
      el.photoDialogCount.hidden = total <= 1;
    }
    if (el.prevPhotoButton) el.prevPhotoButton.hidden = total <= 1;
    if (el.nextPhotoButton) el.nextPhotoButton.hidden = total <= 1;
  }

  function openPhotoGallery(galleryId) {
    var gallery = photoGalleries[galleryId];
    if (!gallery || !gallery.images.length) return;
    setPhotoGalleryPosition(galleryId, 0);
    if (typeof el.photoDialog.showModal === 'function') {
      if (!el.photoDialog.open) el.photoDialog.showModal();
    } else {
      el.photoDialog.setAttribute('open', '');
    }
  }

  function stepPhoto(delta) {
    if (!currentPhotoGallery) return;
    setPhotoGalleryPosition(currentPhotoGallery.id, currentPhotoIndex + delta);
  }

  function closePhoto() {
    if (typeof el.photoDialog.close === 'function') {
      el.photoDialog.close();
    } else {
      el.photoDialog.removeAttribute('open');
    }
    currentPhotoGallery = null;
  }

  async function copyText(text) {
    try {
      if (navigator.clipboard && window.isSecureContext) {
        await navigator.clipboard.writeText(text);
        return true;
      }
    } catch (error) {
      // Fall through to the older clipboard method for file:// pages.
    }

    var area = document.createElement('textarea');
    area.value = text;
    area.setAttribute('readonly', '');
    area.style.position = 'fixed';
    area.style.left = '-9999px';
    document.body.appendChild(area);
    area.select();
    var copied = false;
    try {
      copied = document.execCommand('copy');
    } catch (error) {
      copied = false;
    }
    area.remove();
    return copied;
  }

  async function copySavePath(selector) {
    var copied = await copyText(SAVE_ROOT);
    if (copied) {
      showToast('存档路径已复制');
      return;
    }
    var target = document.querySelector(selector);
    if (target) {
      var range = document.createRange();
      range.selectNodeContents(target);
      var selection = window.getSelection();
      selection.removeAllRanges();
      selection.addRange(range);
    }
    showToast('路径已选中，请按 Ctrl+C 复制');
  }

  function metaChip(icon, label, value) {
    return '<span class="meta-chip">' + icon + '<span>' + escapeHtml(label) + '：' + escapeHtml(value) + '</span></span>';
  }

  function mapImage(area) {
    return area && area.image ? area.image : '';
  }

  function mapRegionNumber(area) {
    var index = GUIDE.areaOrder.indexOf(area.key);
    return index >= 0 ? index + 1 : area.order;
  }

  function getMapGroups(analysis) {
    var incomplete = [];
    var complete = [];
    var locked = [];

    analysis.areas.forEach(function (area) {
      if (!area.unlocked) locked.push(area);
      else if (area.missingAll > 0) incomplete.push(area);
      else complete.push(area);
    });

    return {
      incomplete: incomplete,
      complete: complete,
      locked: locked
    };
  }

  function renderOverviewSummary(analysis, groups) {
    var counts = analysis.counts;
    var meta = analysis.meta || {};
    var chips = [];
    if (meta.slotId != null) chips.push(metaChip(ICONS.slot, '存档槽', meta.slotId));
    if (meta.playTimeSec != null) chips.push(metaChip(ICONS.clock, '已游玩', Engine.formatPlayTime(meta.playTimeSec)));
    if (meta.lastSavedUnixTime != null) chips.push(metaChip(ICONS.calendar, '最后保存', Engine.formatDate(meta.lastSavedUnixTime)));
    if (meta.areaLabel) chips.push(metaChip(ICONS.pin, '当前位置', meta.areaLabel));
    else if (meta.lastMainLevelName) chips.push(metaChip(ICONS.pin, '最后关卡', meta.lastMainLevelName));

    var category = analysis.collection;
    var incompleteText = groups.incomplete.length > 0
      ? groups.incomplete.length + ' 个地图还没收齐'
      : '已解锁的地图都收齐了';
    var detailText = groups.complete.length + ' 个已收齐 · ' + (category ? category.unknown + ' 项待确认' : groups.locked.length + ' 个区域未解锁');

    return '<div class="overview-strip">' +
      '<div class="overview-progress">' +
        '<div class="overview-total"><span class="label">' + (category ? collectionStatus({ status: 'acquired' }, category) : '已收集') + '</span><strong>' + counts.acquired + '</strong><em>/ ' + counts.total + '</em></div>' +
        '<div class="overview-copy"><strong>' + escapeHtml(incompleteText) + '</strong><span>' + escapeHtml(detailText) + '</span></div>' +
      '</div>' +
      (chips.length ? '<div class="overview-meta">' + chips.join('') + '</div>' : '') +
    '</div>';
  }

  function renderMapCard(area, groupKind) {
    if (groupKind === 'locked') {
      return '<div class="map-card locked" aria-label="区域未解锁">' +
        '<div class="locked-inner">' + ICONS.lock + '<strong>区域未解锁</strong></div>' +
      '</div>';
    }

    var total = area.total || 0;
    var acquired = area.acquired || 0;
    var percent = total ? (acquired / total) * 100 : 0;
    var complete = groupKind === 'complete';
    var label = complete ? '已收齐' : area.collection ? area.missingAll + ' 项未完成或待确认' : '还差 ' + area.missingAll + ' 张';
    var cta = complete ? '查看已收齐' : '查看未收集';
    var image = mapImage(area);
    var fallback = !image && area.collection && collectionIconFiles[area.collection.id];
    var photo = image
      ? '<span class="map-photo"><img src="' + escapeHtml(image) + '" alt="' + escapeHtml(area.name + '代表照片') + '" loading="lazy" decoding="async"></span>'
      : fallback
        ? '<span class="map-photo map-photo-icon"><img src="' + escapeHtml('images/icons/' + collectionIconFiles[area.collection.id].file + '.png') + '" alt="' + escapeHtml(area.collection.name) + '图标" loading="lazy" decoding="async"></span>'
        : '<span class="map-photo no-photo"><span>新点位</span></span>';

    return '<button class="map-card ' + groupKind + '" type="button" data-area="' + escapeHtml(area.key) + '" ' +
      'aria-label="' + escapeHtml(area.name + '，已收集 ' + acquired + ' / ' + total + '，' + cta) + '">' +
      '<span class="map-info">' +
        '<span class="map-kicker">区域 ' + pad2(mapRegionNumber(area)) + '</span>' +
        '<strong class="map-name">' + escapeHtml(area.name) + '</strong>' +
        '<span class="map-progress"><b>' + acquired + '</b><i>/ ' + total + '</i></span>' +
        '<span class="map-progress-label">' + escapeHtml(label) + '</span>' +
        '<span class="map-mini-bar" aria-hidden="true"><span style="width:' + percent.toFixed(2) + '%"></span></span>' +
        '<span class="map-cta">' + escapeHtml(cta) + ICONS.arrow + '</span>' +
      '</span>' +
      photo +
    '</button>';
  }

  function renderMapGroup(title, description, areas, groupKind) {
    if (!areas.length) return '';
    var cards = areas.map(function (area) { return renderMapCard(area, groupKind); }).join('');
    return '<section class="map-group" data-group="' + groupKind + '">' +
      '<div class="map-group-head">' +
        '<h2>' + escapeHtml(title) + '<span class="group-count">' + areas.length + '</span></h2>' +
        '<p>' + escapeHtml(description) + '</p>' +
      '</div>' +
      '<div class="map-grid">' + cards + '</div>' +
    '</section>';
  }

  function renderOverview(analysis) {
    var groups = getMapGroups(analysis);
    el.resultsTitle.textContent = '地图收集进度';
    el.overviewMount.innerHTML = renderOverviewSummary(analysis, groups);
    el.mapGroups.innerHTML =
      renderMapGroup('还没收齐', '点开地图查看没收集的纸条；能力齐全的排在前面', groups.incomplete, 'incomplete') +
      renderMapGroup('已经收齐', '这些地图的舌尖纸条都已经拿到了', groups.complete, 'complete') +
      renderMapGroup('未解锁区域', '继续推进剧情后才会开放', groups.locked, 'locked');
  }

  function requirementChips(entry) {
    var requirements = entry.requirements || [];
    if (!requirements.length) {
      return '<span class="ability-chip none"><span class="ability-mark">✓</span>无需前置能力</span>';
    }
    return requirements.map(function (req) {
      var unlocked = !!req.unlocked;
      return '<span class="ability-chip ' + (unlocked ? 'unlocked' : 'locked') + '" title="' + escapeHtml(req.en || req.name) + '">' +
        '<span class="ability-mark">' + (unlocked ? '✓' : '×') + '</span>' + escapeHtml(req.name) +
      '</span>';
    }).join('');
  }

  function readinessBadges(entry) {
    var badges = [];
    var missingCount = (entry.requirements || []).filter(function (req) { return !req.unlocked; }).length;

    if (entry.foundInLevel && entry.allRequirementsMet) {
      badges.push('<span class="ready-badge ready">现在能拿</span>');
    }
    if (missingCount > 0) {
      badges.push('<span class="ready-badge blocked">还缺 ' + missingCount + ' 项能力</span>');
    }
    if (!entry.foundInLevel) {
      badges.push('<span class="ready-badge wait">尚未到达</span>');
    }
    if (!badges.length) {
      badges.push('<span class="ready-badge wait">当前不可收集</span>');
    }
    return badges.join('');
  }

  function detailSort(a, b) {
    function rank(entry) {
      if (entry.status === 'missing' && entry.foundInLevel && entry.allRequirementsMet) return 0;
      if (entry.allRequirementsMet) return 1;
      return 2;
    }
    var difference = rank(a) - rank(b);
    if (difference !== 0) return difference;
    var an = a.n == null ? 9999 : a.n;
    var bn = b.n == null ? 9999 : b.n;
    return an - bn;
  }

  function collectedSort(a, b) {
    var an = a.n == null ? 9999 : a.n;
    var bn = b.n == null ? 9999 : b.n;
    return an - bn;
  }

  function notePhotoImages(entry) {
    if (entry.images && entry.images.length) return entry.images.filter(Boolean);
    if (entry.image) return [entry.image];
    if (entry.n && !entry.collection) {
      return ['images/notes/' + (entry.n < 10 ? '0' : '') + entry.n + '.jpg'];
    }
    return [];
  }

  function renderDetailNote(entry, area, collected) {
    var number = entry.n == null ? 'NEW' : '#' + pad2(entry.n);
    var images = notePhotoImages(entry);
    var title = entry.title || '新发现的纸条点位';
    var sector = entry.sectorLabel || '具体位置暂未记录';
    var hint = entry.hint || '当前攻略资料里还没有这个点位的详细拿法。';
    var caption = entry.media ? title + ' · ' + entry.media.caption : area.name + ' · ' + number + (entry.title ? ' ' + entry.title : '');
    var badges = entry.collection
      ? '<span class="ready-badge ' + (collected ? 'acquired' : entry.status === 'missing' ? 'blocked' : 'wait') + '">' +
        escapeHtml(collectionStatus(entry, entry.collection)) + '</span>'
      : collected
      ? '<span class="ready-badge acquired">已收集</span>'
      : readinessBadges(entry);

    var photo;
    if (images.length) {
      var galleryId = 'photo-gallery-' + (++photoGallerySeq);
      photoGalleries[galleryId] = { id: galleryId, images: images, caption: caption };
      var countLabel = images.length > 1 ? '（1/' + images.length + '）' : '';
      var ariaLabel = '查看' + caption + '的照片' + (images.length > 1 ? '（共 ' + images.length + ' 张）' : '');
      photo = '<button class="note-photo' + (entry.media && entry.media.icon ? ' note-photo-icon' : '') + '" type="button" data-photo-gallery="' + galleryId + '" ' +
        'aria-label="' + escapeHtml(ariaLabel) + '">' +
        '<img src="' + escapeHtml(images[0]) + '" alt="' + escapeHtml(caption) + (entry.media ? '' : '位置照片') + '" loading="lazy" decoding="async">' +
        (countLabel ? '<span class="note-photo-count">' + countLabel + '</span>' : '') +
        '<span class="note-photo-zoom">查看大图</span>' +
      '</button>';
    } else {
      photo = '<div class="note-photo note-photo-placeholder"><span>暂无照片</span></div>';
    }

    return '<article class="note-detail-card' + (collected ? ' is-collected' : '') + '">' +
      photo +
      '<div class="note-body">' +
        '<div class="note-topline">' +
          '<span class="note-number">' + escapeHtml(number) + '</span>' +
          badges +
        '</div>' +
        '<h3>' + escapeHtml(title) + '</h3>' +
        '<p class="note-specific"><span class="field-label">具体位置：</span>' + escapeHtml(sector) + '</p>' +
        '<p class="note-hint"><span class="field-label">拿法：</span>' + escapeHtml(hint) + '</p>' +
        '<div class="note-requirements">' +
          '<span class="req-label">前置能力</span>' +
          (entry.collection && !entry.requirements.length ? '<span class="ability-chip none">攻略未标注</span>' : requirementChips(entry)) +
        '</div>' +
        (entry.collection ? collectionCardExtra(entry) : '') +
      '</div>' +
    '</article>';
  }

  function renderCollectedFold(entries, area) {
    if (!entries.length) return '';
    return '<details class="collected-fold">' +
      '<summary>' +
        '<span class="collected-fold-icon">' + ICONS.tick + '</span>' +
        '<span class="collected-fold-title">' + (area.collection ? collectionStatus({ status: 'acquired' }, area.collection) + '的条目' : '已收集的纸条') + '</span>' +
        '<span class="collected-fold-count">' + entries.length + (area.collection ? ' 项' : ' 张') + '</span>' +
        '<span class="collected-fold-chevron" aria-hidden="true"></span>' +
      '</summary>' +
      '<div class="collected-fold-body">' +
        '<div class="collected-note-list">' +
          entries.map(function (entry) {
            return renderDetailNote(entry, area, true);
          }).join('') +
        '</div>' +
      '</div>' +
    '</details>';
  }

  function renderDetail(analysis, area) {
    if (!area || !area.unlocked) {
      state.view = 'overview';
      renderOverview(analysis);
      return;
    }

    photoGalleries = {};
    photoGallerySeq = 0;
    var missing = area.notes.filter(function (entry) { return entry.status !== 'acquired'; }).sort(detailSort);
    var collected = area.notes.filter(function (entry) { return entry.status === 'acquired'; }).sort(collectedSort);
    var readyCount = missing.filter(function (entry) { return entry.foundInLevel && entry.allRequirementsMet; }).length;
    var blockedCount = missing.filter(function (entry) { return !entry.allRequirementsMet; }).length;
    var number = mapRegionNumber(area);
    var image = mapImage(area);

    var heroImage = image
      ? '<img src="' + escapeHtml(image) + '" alt="' + escapeHtml(area.name + '代表照片') + '">'
      : '';
    var hero =
      '<div class="detail-hero">' +
        heroImage +
        '<div class="detail-hero-copy">' +
          '<p class="eyebrow"><span></span>区域 ' + pad2(number) + '</p>' +
          '<h1>' + escapeHtml(area.name) + '</h1>' +
          '<span>' + escapeHtml(area.en) + '</span>' +
        '</div>' +
        '<div class="detail-hero-progress"><strong>' + area.acquired + '</strong><span>/ ' + area.total + '</span></div>' +
      '</div>';

    var summaryText;
    if (area.collection) {
      var unknown = missing.filter(function (entry) { return entry.status === 'unknown'; }).length;
      summaryText = '<strong>' + (missing.length ? missing.length + ' 项未完成或待确认' : '已收齐') + '</strong>' +
        '<span>' + collected.length + ' 项已完成 · ' + unknown + ' 项待确认</span>';
    } else if (missing.length === 0) {
      summaryText = '<strong>这张地图已经收齐了</strong><span>全部 ' + area.total + ' 张舌尖纸条都拿到了</span>';
    } else {
      summaryText = '<strong>还差 ' + missing.length + ' 张</strong>' +
        '<span>现在能拿 ' + readyCount + ' 张' + (blockedCount > 0 ? ' · 还缺能力 ' + blockedCount + ' 张' : '') + '</span>';
    }

    var body;
    if (missing.length === 0) {
      body = '<div class="map-complete-panel">' +
        '<div class="complete-tick">' + ICONS.tick + '</div>' +
        '<h2>这张地图已经收齐了</h2>' +
        '<p>' + (area.collection ? '这个区域的清单条目都已完成。' : '没有还没收集的舌尖纸条，可以放心去下一张地图。') + '</p>' +
      '</div>';
    } else {
      body = '<div class="detail-note-list">' + missing.map(function (entry) {
        return renderDetailNote(entry, area);
      }).join('') + '</div>';
    }

    el.mapDetailMount.innerHTML = hero +
      '<div class="detail-summary"><div>' + summaryText + '</div>' +
      '<p>' + (area.collection ? '待确认表示当前存档缺少对应状态。' : '能力齐全、现在能拿的纸条排在最前；绿色已解锁，红色还没解锁。') + '</p></div>' +
      body +
      renderCollectedFold(collected, area);
  }

  function renderWarnings(analysis) {
    if (!analysis.warnings || !analysis.warnings.length) {
      el.warnings.innerHTML = '';
      return;
    }
    el.warnings.innerHTML = analysis.warnings.map(function (warning) {
      return '<div class="warning-item">' + escapeHtml(warning) + '</div>';
    }).join('');
  }

  function renderSlotPicker() {
    if (state.analyses.length <= 1) {
      el.slotPickerWrap.hidden = true;
      el.slotSelect.innerHTML = '';
      return;
    }

    el.slotPickerWrap.hidden = false;
    el.slotSelect.innerHTML = state.analyses.map(function (analysis) {
      return '<option value="' + escapeHtml(analysis.id) + '"' + (analysis.id === state.selectedId ? ' selected' : '') + '>' +
        escapeHtml(optionLabel(analysis)) +
      '</option>';
    }).join('');
  }


  function selectedCollection(analysis) {
    return analysis.collections.find(function (category) { return category.id === state.collection; });
  }

  function collectionGroups(entries) {
    var groups = new Map();
    entries.forEach(function (entry) {
      var level = entry.level || '';
      if (!groups.has(level)) groups.set(level, []);
      groups.get(level).push(entry);
    });
    var order = Object.keys(Collectibles.levels);
    return Array.from(groups).sort(function (a, b) {
      var first = order.indexOf(a[0]);
      var second = order.indexOf(b[0]);
      return (first < 0 ? order.length : first) - (second < 0 ? order.length : second);
    });
  }

  function collectionStatus(entry, category) {
    if (category.id === 'quests' && entry.status === 'acquired') return '已完成';
    if (category.id === 'arcade' && entry.status === 'acquired') return '已游玩';
    if (category.id === 'arcade' && entry.status === 'missing') return '未游玩';
    return Collectibles.statusLabels[entry.status];
  }

  function collectionLocation(source) {
    var prefix = source.path && /^SubLevel_([^/]+)\//.exec(source.path);
    var place = source.place || (prefix && prefix[1]) || '';
    var ability = source.ability && currentAnalysis.collections.find(function (category) {
      return category.id === 'items';
    });
    var requirement = ability && ability.entries.find(function (entry) {
      return entry.itemType === 302 && entry.itemId === source.ability;
    });
    return [place, source.hint, requirement && '需要' + requirement.name].filter(Boolean).join(' · ');
  }

  function guideLink(url, label) {
    if (typeof url !== 'string' || !/^https:\/\//.test(url)) return '';
    return '<a class="collection-reference" href="' + escapeHtml(url) +
      '" target="_blank" rel="noopener noreferrer">' + label + '</a>';
  }


  var collectionMapKeys = {
    Cradle: 'cradle', Forest: 'forest', Station: 'station', Restaurant: 'restaurant',
    EnvyCastle: 'castle', DesertField: 'desert', DesertTemple: 'temple', Dumbo: 'dumbo',
    Island: 'paradise', HighTree: 'tree', Volcano: 'james', Arena: 'devil', House: 'house'
  };

  function collectionRequirements(entry) {
    var sources = entry.sources || [entry];
    var abilityIds = Array.from(new Set(sources.map(function (source) { return source.ability; }).filter(Boolean)));
    var items = currentAnalysis.collections.find(function (category) { return category.id === 'items'; });
    return abilityIds.map(function (id) {
      var ability = items.entries.find(function (item) { return item.itemType === 302 && item.itemId === id; });
      return ability && { name: ability.name, unlocked: ability.status === 'acquired' };
    }).filter(Boolean);
  }

  var collectionIconFiles = {
    heart: { file: 'heart', caption: '游戏内 · 爱心碎片图标' },
    syrup: { file: 'syrup', caption: '游戏内 · 糖浆碎片图标' },
    records: { file: 'records', caption: '游戏内 · 唱片图标' },
    arcade: { file: 'arcade', caption: '游戏内 · 游戏机图标' },
    items: { file: 'items', caption: '游戏内 · 道具图标' },
    quests: { file: 'quests', caption: '游戏内 · 支线任务图标' }
  };

  function collectionFallbackMedia(category, entry) {
    if (!category) return null;
    if (category.id === 'items' && (entry.itemType === 201 || entry.itemType === 101)) {
      var kind = entry.itemType === 101 ? '钥匙'
        : (entry.itemId >= 22 && entry.itemId <= 31 ? '图纸' : '道具');
      return {
        src: 'images/icons/item-' + entry.itemType + '-' + entry.itemId + '.png',
        caption: '游戏内 · ' + kind + '图标',
        icon: true
      };
    }
    var fallback = collectionIconFiles[category.id];
    return fallback ? {
      src: 'images/icons/' + fallback.file + '.png',
      caption: fallback.caption,
      icon: true
    } : null;
  }

  function collectionAreas(category) {
    var groups = collectionGroups(category.entries);
    return groups.map(function (group, index) {
      var level = group[0];
      var key = collectionMapKeys[level] || 'other';
      var map = GUIDE.areas[key] || {};
      var levelPhoto = Collectibles.levelPhotos[level];
      var entries = group[1].map(function (entry, i) {
        var primary = entry.sources && entry.sources[0] || entry;
        var requirements = collectionRequirements(entry);
        var media = entry.media || collectionFallbackMedia(category, entry);
        return Object.assign({}, entry, {
          n: i + 1, title: entry.name, sectorLabel: primary.place,
          hint: [primary.hint, entry.usage].filter(Boolean).join('。'),
          images: media ? [media.src] : [], media: media,
          requirements: requirements,
          allRequirementsMet: requirements.every(function (requirement) { return requirement.unlocked; }),
          collection: category, foundInLevel: entry.status === 'missing'
        });
      });
      var acquired = entries.filter(function (entry) { return entry.status === 'acquired'; }).length;
      return {
        key: key, order: index + 1, name: Collectibles.levels[level] || '其他来源',
        en: map.en || '', image: map.image || (levelPhoto && levelPhoto.src), collection: category,
        unlocked: true, notes: entries, acquired: acquired, total: entries.length, missingAll: entries.length - acquired
      };
    });
  }

  function activeAreas(analysis) {
    var category = selectedCollection(analysis);
    return category ? collectionAreas(category) : analysis.areas;
  }

  function collectionCardExtra(entry) {
    var sources = entry.sources || (entry.path ? [entry] : []);
    return (entry.media ? '<p class="note-guide-caption">' + escapeHtml(entry.media.caption) + '</p>' : '') +
      guideLink(entry.reference, '攻略来源') +
      (sources.length ? '<details class="note-guide-sources"><summary>获取线索与对象路径</summary><ul>' +
        sources.map(function (source) {
          var area = source.level !== entry.level && Collectibles.levels[source.level];
          return '<li>' + escapeHtml([area, collectionLocation(source)].filter(Boolean).join(' · ')) +
            (source.path ? '<code>' + escapeHtml(source.path) + '</code>' : '') + '</li>';
        }).join('') + '</ul></details>' : '');
  }

  function renderCollectionView(analysis) {
    var category = selectedCollection(analysis);
    var tabs = [{ id: 'notes', name: '舌尖纸条' }].concat(analysis.collections);
    el.collectionNav.innerHTML = tabs.map(function (tab) {
      return '<button class="btn btn-ghost" type="button" data-collection="' + tab.id +
        '" aria-pressed="' + String(tab.id === state.collection) + '">' + escapeHtml(tab.name) + '</button>';
    }).join('');
    el.mapLegend.hidden = !!category;
    el.collectionMount.hidden = !category;
    el.resultsNote.hidden = !!category;
    el.collectionEyebrow.lastChild.textContent = (category ? category.name : '舌尖纸条') + ' · 地图总览';
    if (!category) return false;

    var reference = category.reference;
    var referenceLine = reference ? escapeHtml(reference.text) +
      (reference.total > category.entries.length ? ' 当前可定位 ' + category.entries.length + ' 个。' : '') +
      ' ' + guideLink(reference.url, '查看来源') : '';
    var groups = getMapGroups({ areas: collectionAreas(category) });
    var overview = { counts: { total: category.entries.length, acquired: category.acquired }, meta: analysis.meta, collection: category };
    el.resultsTitle.textContent = category.name + '收集进度';
    document.title = category.name + '进度 · 圆舞曲收集助手';
    el.overviewMount.innerHTML = renderOverviewSummary(overview, groups);
    el.collectionMount.innerHTML = '<div class="detail-summary"><div>' +
      (category.coverage ? '<span>' + escapeHtml(category.coverage) + '</span>' : '') +
      '<span>' + referenceLine + '</span></div>' +
      (category.summaries.length ? '<p>' + category.summaries.map(function (item) {
        return escapeHtml(item.name) + ' · 背包 ' + (item.amount == null ? '未知' : item.amount + ' 个') +
          (item.needed ? ' · 完整升级共需 ' + item.needed + ' 个' : '');
      }).join('<br>') + '</p>' : '') + '</div>' +
      (category.media ? '<figure class="collection-example"><img src="' + escapeHtml(category.media.src) +
        '" alt="' + escapeHtml(category.media.caption) + '"><figcaption>' + escapeHtml(category.media.caption) +
        '</figcaption></figure>' : '');
    el.mapGroups.innerHTML =
      renderMapGroup('还没收齐', '点开地图查看获取线索、进度和攻略图片', groups.incomplete, 'incomplete') +
      renderMapGroup('已经收齐', '这组地图的清单条目都已完成', groups.complete, 'complete');
    return true;
  }

  function buildCollectionExport(category) {
    var lines = ['圆舞曲收集助手 · ' + category.name, currentAnalysis.label];
    if (category.reference) {
      lines.push(category.reference.text, category.reference.url);
      if (category.reference.total > category.entries.length) {
        lines.push('当前可定位 ' + category.entries.length + ' 个。');
      }
    }
    lines.push('');
    var hasOpenEntries = category.entries.some(function (entry) { return entry.status !== 'acquired'; });
    collectionGroups(category.entries.filter(function (entry) { return entry.status !== 'acquired'; }))
      .forEach(function (group) {
        lines.push(Collectibles.levels[group[0]] || '其他来源');
        group[1].forEach(function (entry) {
          lines.push('  [' + collectionStatus(entry, category) + '] ' + entry.name);
          if (entry.usage) lines.push('    ' + entry.usage);
          if (entry.reference) lines.push('    ' + entry.reference);
          (entry.sources && entry.sources.length ? entry.sources : [entry]).forEach(function (source) {
            var location = collectionLocation(source);
            if (location) lines.push('    ' + location.replace(/\n/g, ' '));
            if (source.path) lines.push('    ' + source.path);
          });
        });
        lines.push('');
      });
    if (!hasOpenEntries) lines.push(category.reference && category.reference.total > category.entries.length
      ? '目前已定位的条目全部收齐。' : '已全部收齐。');
    return lines.join('\r\n');
  }

  function renderCurrentAnalysis() {
    currentAnalysis = state.analyses.find(function (analysis) { return analysis.id === state.selectedId; }) || state.analyses[0];
    if (!currentAnalysis) return;

    renderWarnings(currentAnalysis);
    renderSlotPicker();

    if (state.view === 'detail' && state.currentMapKey) {
      var area = activeAreas(currentAnalysis).find(function (item) { return item.key === state.currentMapKey; });
      if (area && area.unlocked) {
        el.mapOverviewView.hidden = true;
        el.mapDetailView.hidden = false;
        renderDetail(currentAnalysis, area);
        document.title = area.name + ' · ' + (area.collection ? area.collection.name : '舌尖纸条') + ' · 圆舞曲收集助手';
        return;
      }
      state.view = 'overview';
      state.currentMapKey = null;
    }

    el.mapOverviewView.hidden = false;
    el.mapDetailView.hidden = true;
    if (renderCollectionView(currentAnalysis)) return;
    var groups = getMapGroups(currentAnalysis);
    document.title = '地图进度 ' + groups.complete.length + '/' + (groups.incomplete.length + groups.complete.length) + ' · 圆舞曲收集助手';
    renderOverview(currentAnalysis);
  }

  function activateResultsView() {
    document.body.classList.add('results-active');
    el.landingView.hidden = true;
    el.results.hidden = false;
    el.landingError.hidden = true;
    renderCurrentAnalysis();
  }

  function displayLandingOnly() {
    state.view = 'landing';
    state.currentMapKey = null;
    document.body.classList.remove('results-active');
    el.results.hidden = true;
    el.landingView.hidden = false;
    el.landingError.hidden = true;
    document.title = '圆舞曲收集助手 · 存档收集检查';
    window.scrollTo(0, 0);
  }

  function renderResults(scrollToResults) {
    state.view = 'overview';
    state.currentMapKey = null;
    state.overviewScrollY = 0;
    activateResultsView();

    if (scrollToResults) {
      window.requestAnimationFrame(function () {
        el.results.scrollIntoView({ behavior: 'smooth', block: 'start' });
        el.resultsTitle.focus({ preventScroll: true });
      });
    }
  }

  function showLanding() {
    document.body.classList.remove('results-active');
    state.analyses = [];
    state.selectedId = null;
    state.view = 'landing';
    state.currentMapKey = null;
    state.overviewScrollY = 0;
    state.busy = false;
    currentAnalysis = null;
    el.folderInput.value = '';
    el.filesInput.value = '';
    el.results.hidden = true;
    el.landingView.hidden = false;
    el.landingError.hidden = true;
    el.mapOverviewView.hidden = false;
    el.mapDetailView.hidden = true;
    el.dragOverlay.hidden = true;
    el.loadingOverlay.hidden = true;
    document.title = '圆舞曲收集助手 · 存档收集检查';
    try {
      history.replaceState({ waltzView: 'landing' }, '');
    } catch (error) {
      // Ignore History API restrictions.
    }
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }

  function openMapDetail(areaKey) {
    if (!currentAnalysis) return;
    var area = activeAreas(currentAnalysis).find(function (item) { return item.key === areaKey; });
    if (!area || !area.unlocked) return;
    state.overviewScrollY = window.scrollY;
    state.view = 'detail';
    state.currentMapKey = areaKey;

    try {
      if (!(history.state && history.state.waltzView === 'overview')) {
        history.replaceState({ waltzView: 'overview' }, '');
      }
      history.replaceState({ waltzView: 'overview', collection: state.collection }, '');
      history.pushState({ waltzView: 'detail', areaKey: areaKey, collection: state.collection }, '');
    } catch (error) {
      // Ignore History API restrictions.
    }

    renderCurrentAnalysis();
    window.requestAnimationFrame(function () {
      el.results.scrollIntoView({ behavior: 'auto', block: 'start' });
      el.backToMaps.focus({ preventScroll: true });
    });
  }

  function showOverviewFromHistory() {
    if (!currentAnalysis) {
      displayLandingOnly();
      return;
    }
    state.view = 'overview';
    state.currentMapKey = null;
    activateResultsView();
    window.requestAnimationFrame(function () {
      window.scrollTo(0, state.overviewScrollY);
    });
  }

  function handlePopState(event) {
    var historyState = event.state || {};

    if (!currentAnalysis) {
      displayLandingOnly();
      return;
    }

    if (historyState.collection) state.collection = historyState.collection;
    if (historyState.waltzView === 'detail' && historyState.areaKey) {
      var area = activeAreas(currentAnalysis).find(function (item) { return item.key === historyState.areaKey; });
      if (area && area.unlocked) {
        state.view = 'detail';
        state.currentMapKey = historyState.areaKey;
        activateResultsView();
        return;
      }
      showOverviewFromHistory();
      return;
    }

    if (historyState.waltzView === 'overview') {
      showOverviewFromHistory();
      return;
    }

    displayLandingOnly();
  }

  function closeMapDetail() {
    if (!currentAnalysis) return;
    if (history.state && history.state.waltzView === 'detail') {
      history.back();
      return;
    }
    state.view = 'overview';
    state.currentMapKey = null;
    activateResultsView();
    window.requestAnimationFrame(function () {
      window.scrollTo(0, state.overviewScrollY);
    });
  }

  function buildExportText(analysis) {
    var lines = [];
    var meta = analysis.meta || {};
    var groups = getMapGroups(analysis);

    lines.push('圆舞曲收集助手 · 未收集舌尖纸条清单');
    lines.push('存档：' + analysis.label);
    if (meta.slotId != null) lines.push('存档槽：' + meta.slotId);
    if (meta.lastSavedUnixTime != null) lines.push('最后保存：' + Engine.formatDate(meta.lastSavedUnixTime));
    if (meta.areaLabel) lines.push('当前位置：' + meta.areaLabel);
    lines.push('总进度：已收集 ' + analysis.counts.acquired + ' / ' + analysis.counts.total + '；' +
      groups.incomplete.length + ' 个地图还没收齐；' + groups.complete.length + ' 个已收齐；' + groups.locked.length + ' 个区域未解锁。');
    lines.push('');

    lines.push('一、还没收齐的地图');
    if (!groups.incomplete.length) {
      lines.push('（已解锁的地图都收齐了）');
    }
    groups.incomplete.forEach(function (area) {
      lines.push('');
      lines.push('【' + area.name + '】已收集 ' + area.acquired + ' / ' + area.total + '，还差 ' + area.missingAll + ' 张');
      area.notes.filter(function (entry) { return entry.status !== 'acquired'; }).sort(detailSort).forEach(function (entry) {
        var number = entry.n == null ? '新点位' : '#' + pad2(entry.n);
        var abilityText = (entry.requirements || []).length
          ? entry.requirements.map(function (req) { return (req.unlocked ? '✓' : '×') + req.name; }).join('，')
          : '无需前置能力';
        lines.push('  ' + number + '  ' + entry.title);
        lines.push('      具体位置：' + (entry.sectorLabel || '未记录'));
        lines.push('      前置能力：' + abilityText);
        lines.push('      拿法：' + entry.hint);
        if (!entry.foundInLevel) lines.push('      注意：当前存档还没有这个点位的数据，可能需要继续推进剧情。');
      });
    });

    lines.push('');
    lines.push('二、已经收齐的地图');
    if (!groups.complete.length) lines.push('（暂时没有）');
    groups.complete.forEach(function (area) {
      lines.push('  ' + area.name + '（' + area.acquired + ' / ' + area.total + '）');
    });

    lines.push('');
    lines.push('三、未解锁区域');
    lines.push('  共 ' + groups.locked.length + ' 个，当前不计入上面的未收集数量；继续推进剧情后会出现在地图总览里。');

    lines.push('');
    lines.push('由《圆舞曲收集助手》在本机生成，只读分析，没有修改存档。');
    return lines.join('\r\n');
  }

  function exportList() {
    if (!currentAnalysis) return;
    var now = new Date();
    var stamp = now.getFullYear() + pad2(now.getMonth() + 1) + pad2(now.getDate()) + '_' + pad2(now.getHours()) + pad2(now.getMinutes());
    var slotPart = currentAnalysis.meta && currentAnalysis.meta.slotId != null ? currentAnalysis.meta.slotId : '存档';
    var category = selectedCollection(currentAnalysis);
    var filename = '圆舞曲' + (category ? category.name : '纸条') + '未收集清单_' + slotPart + '_' + stamp + '.txt';
    var text = '\uFEFF' + (category ? buildCollectionExport(category) : buildExportText(currentAnalysis));
    var blob = new Blob([text], { type: 'text/plain;charset=utf-8' });
    var url = URL.createObjectURL(blob);
    var link = document.createElement('a');
    link.href = url;
    link.download = filename;
    document.body.appendChild(link);
    link.click();
    link.remove();
    window.setTimeout(function () { URL.revokeObjectURL(url); }, 1500);
    showToast('未收集清单已保存到“下载”文件夹');
  }

  function bindEvents() {
    el.brandLink.addEventListener('click', function (event) {
      event.preventDefault();
      window.scrollTo({ top: 0, behavior: 'smooth' });
    });

    el.pickFolderButton.addEventListener('click', function () {
      if (state.busy) return;
      el.folderInput.click();
    });

    el.pickFilesButton.addEventListener('click', function () {
      if (state.busy) return;
      el.filesInput.click();
    });

    el.dropzone.addEventListener('click', function (event) {
      if (event.target.closest('button')) return;
      if (state.busy) return;
      el.folderInput.click();
    });

    el.folderInput.addEventListener('change', function () {
      handleEntries(filesFromInput(el.folderInput.files));
    });

    el.filesInput.addEventListener('change', function () {
      handleEntries(filesFromInput(el.filesInput.files));
    });

    el.helpButton.addEventListener('click', openHelp);
    el.closeHelpButton.addEventListener('click', closeHelp);

    el.helpDialog.addEventListener('click', function (event) {
      if (event.target === el.helpDialog) closeHelp();
    });

    el.closePhotoButton.addEventListener('click', closePhoto);
    el.prevPhotoButton.addEventListener('click', function () { stepPhoto(-1); });
    el.nextPhotoButton.addEventListener('click', function () { stepPhoto(1); });
    el.photoDialog.addEventListener('click', function (event) {
      if (event.target === el.photoDialog) closePhoto();
    });
    el.photoDialog.addEventListener('keydown', function (event) {
      if (!currentPhotoGallery) return;
      if (event.key === 'ArrowLeft') {
        event.preventDefault();
        stepPhoto(-1);
      } else if (event.key === 'ArrowRight') {
        event.preventDefault();
        stepPhoto(1);
      }
    });

    el.copyPathButton.addEventListener('click', function () {
      copySavePath('.path-card code');
    });

    el.copyTutorialPathButton.addEventListener('click', function () {
      copySavePath('.tutorial-path');
    });

    el.changeSaveButton.addEventListener('click', showLanding);

    el.slotSelect.addEventListener('change', function () {
      state.selectedId = el.slotSelect.value;
      state.view = 'overview';
      state.currentMapKey = null;
      state.overviewScrollY = 0;
      renderCurrentAnalysis();
      window.requestAnimationFrame(function () {
        el.results.scrollIntoView({ behavior: 'smooth', block: 'start' });
      });
    });

    el.exportButton.addEventListener('click', exportList);

    el.collectionNav.addEventListener('click', function (event) {
      var button = event.target.closest('[data-collection]');
      if (!button || state.collection === button.dataset.collection) return;
      state.collection = button.dataset.collection;
      try { history.replaceState({ waltzView: 'overview', collection: state.collection }, ''); } catch (error) { /* Local file history may be unavailable. */ }
      renderCurrentAnalysis();
      el.collectionNav.querySelector('[aria-pressed="true"]').focus();
    });

    el.mapGroups.addEventListener('click', function (event) {
      var card = event.target.closest('.map-card[data-area]');
      if (!card) return;
      openMapDetail(card.getAttribute('data-area'));
    });

    el.mapDetailMount.addEventListener('click', function (event) {
      var photo = event.target.closest('.note-photo[data-photo-gallery]');
      if (!photo) return;
      openPhotoGallery(photo.getAttribute('data-photo-gallery'));
    });

    el.backToMaps.addEventListener('click', closeMapDetail);

    window.addEventListener('dragenter', function (event) {
      if (!isFileDrag(event)) return;
      event.preventDefault();
      draggingFiles = true;
      dragDepth += 1;
      revealDrag();
    });

    window.addEventListener('dragover', function (event) {
      if (!isFileDrag(event)) return;
      event.preventDefault();
      if (event.dataTransfer) event.dataTransfer.dropEffect = 'copy';
    });

    window.addEventListener('dragleave', function (event) {
      if (!draggingFiles) return;
      dragDepth = Math.max(0, dragDepth - 1);
      if (dragDepth === 0) hideDrag();
    });

    window.addEventListener('drop', async function (event) {
      if (!isFileDrag(event) && !(event.dataTransfer && event.dataTransfer.files && event.dataTransfer.files.length)) return;
      event.preventDefault();
      hideDrag();
      if (state.busy) return;
      try {
        var entries = await filesFromDataTransfer(event.dataTransfer);
        await handleEntries(entries);
      } catch (error) {
        console.error(error);
        reportProblem('拖入的文件没有读取成功：' + getErrorMessage(error));
      }
    });

    window.addEventListener('popstate', handlePopState);
  }

  function init() {
    try {
      history.replaceState({ waltzView: 'landing' }, '');
    } catch (error) {
      // Ignore History API restrictions.
    }

    el.landingView = $('#landingView');
    el.results = $('#results');
    el.resultsTitle = $('#resultsTitle');
    el.resultsNote = $('#resultsNote');
    el.landingError = $('#landingError');
    el.dropzone = $('#dropzone');
    el.pickFolderButton = $('#pickFolderButton');
    el.pickFilesButton = $('#pickFilesButton');
    el.folderInput = $('#folderInput');
    el.filesInput = $('#filesInput');
    el.helpButton = $('#helpButton');
    el.helpDialog = $('#helpDialog');
    el.closeHelpButton = $('#closeHelpButton');
    el.copyPathButton = $('#copyPathButton');
    el.copyTutorialPathButton = $('#copyTutorialPathButton');
    el.changeSaveButton = $('#changeSaveButton');
    el.slotPickerWrap = $('#slotPickerWrap');
    el.slotSelect = $('#slotSelect');
    el.warnings = $('#warnings');
    el.mapOverviewView = $('#mapOverviewView');
    el.mapDetailView = $('#mapDetailView');
    el.overviewMount = $('#overviewMount');
    el.collectionNav = $('#collectionNav');
    el.collectionMount = $('#collectionMount');
    el.collectionEyebrow = $('#collectionEyebrow');
    el.mapLegend = $('#mapLegend');
    el.mapGroups = $('#mapGroups');
    el.mapDetailMount = $('#mapDetailMount');
    el.backToMaps = $('#backToMaps');
    el.exportButton = $('#exportButton');
    el.photoDialog = $('#photoDialog');
    el.photoDialogImage = $('#photoDialogImage');
    el.photoCaption = $('#photoCaption');
    el.photoDialogCount = $('#photoDialogCount');
    el.prevPhotoButton = $('#prevPhotoButton');
    el.nextPhotoButton = $('#nextPhotoButton');
    el.closePhotoButton = $('#closePhotoButton');
    el.dragOverlay = $('#dragOverlay');
    el.loadingOverlay = $('#loadingOverlay');
    el.toast = $('#toast');
    el.brandLink = $('#brandLink');

    bindEvents();

    if (!GUIDE || !Engine || !Collectibles) {
      showLandingError('页面文件不完整，请保留收集助手文件夹内的全部网页文件。');
      return;
    }

    if (!supportsBrowserFeatures()) {
      showLandingError('这个浏览器版本不能解压存档。请用 Microsoft Edge 或 Google Chrome 打开本工具。');
    }
  }

  init();
})();
