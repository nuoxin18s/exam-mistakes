/* ==========================================================================
   初三直升考试 · 错题与知识点档案 — 站点引擎
   纯静态：无框架、无构建、无外部依赖。三个页面共用本文件。
   数据入口：window.EXAM_DATA（data.js）优先，回退 fetch('data.json')。
   ========================================================================== */

(function () {
  'use strict';

  /* ------------------------------------------------------------- 常量表 */

  /* 单题原卷裁剪图：从原卷页图精确裁出本题区域，贴在题干下方 */
  function qFigure(q, small) {
    if (!q || !q.figurePage || !q.figureBox || !q.figureSize) return '';
    var b = q.figureBox, sz = q.figureSize;
    var w = b.x1 - b.x0, h = b.y1 - b.y0;
    if (!(w > 0) || !(h > 0)) return '';
    var sx = 100 / w, sy = 100 / h;
    var px = -b.x0 * sx / (100 - sx) * 100;
    var py = -b.y0 * sy / (100 - sy) * 100;
    var style = 'aspect-ratio:' + sz[0] + '/' + sz[1] +
      ';background-image:url(' + esc(q.figurePage) + ')' +
      ';background-size:' + sx.toFixed(2) + '% ' + sy.toFixed(2) + '%' +
      ';background-position:' + px.toFixed(2) + '% ' + py.toFixed(2) + '%';
    var cap = small ? '' : '<figcaption>' +
      (q.figureCol ? q.figureCol + '栏' : '') + '原卷扫描 · 点击看整页</figcaption>';
    return '<figure class="q-figure' + (small ? ' is-small' : '') + '">' +
      '<a class="q-crop" style="' + style + '" href="' + esc(q.figurePage) +
      '" target="_blank" rel="noopener" aria-label="第 ' + esc(q.no || '') + ' 题原卷扫描"></a>' +
      cap + '</figure>';
  }

  var STATUSES = ['未做', '原始正确', '原始错误', '改错正确', '改错仍错', '部分正确', '待确认'];

  var STATUS_WEIGHT = {
    '原始正确': 0,
    '部分正确': 1,
    '改错正确': 2,
    '改错仍错': 3,
    '原始错误': 4,
    '未做': 5,
    '待确认': 6
  };

  var MASTERY_BUCKETS = [
    { key: 'low', label: '0—1', test: function (v) { return v <= 1; } },
    { key: 'mid', label: '2—3', test: function (v) { return v >= 2 && v <= 3; } },
    { key: 'high', label: '4—5', test: function (v) { return v >= 4; } }
  ];

  /* --------------------------------------------------------------- 工具 */

  function $(sel, root) { return (root || document).querySelector(sel); }

  function esc(str) {
    if (str === null || str === undefined) return '';
    return String(str)
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;')
      .replace(/'/g, '&#39;');
  }

  function el(tag, cls, html) {
    var n = document.createElement(tag);
    if (cls) n.className = cls;
    if (html !== undefined) n.innerHTML = html;
    return n;
  }

  function uniq(arr) {
    var seen = {}, out = [];
    arr.forEach(function (x) { if (!seen[x]) { seen[x] = 1; out.push(x); } });
    return out;
  }

  function masteryBars(value, small) {
    var v = Math.max(0, Math.min(5, Number(value) || 0));
    var cls = 'mastery-bars' + (v <= 1 ? ' low' : (v <= 3 ? ' mid' : ''));
    var bars = '';
    for (var i = 1; i <= 5; i++) bars += '<i class="' + (i <= v ? 'on' : '') + '"></i>';
    return '<span class="' + cls + '" aria-hidden="true">' + bars + '</span>' +
      '<span class="mastery-num">' + v + '/5</span>';
  }

  function statusPill(status) {
    return '<span class="status-text" data-status="' + esc(status) + '">' + esc(status) + '</span>';
  }

  function errTag(name) {
    return '<span class="err-tag">' + esc(name) + '</span>';
  }

  function parseDate(s) {
    var m = /^(\d{4})-(\d{2})-(\d{2})$/.exec(String(s || ''));
    if (!m) return null;
    return { y: m[1], m: m[2], d: m[3], iso: s };
  }

  function questionSlug(q) {
    var parts = String(q.questionId).split('-');
    return parts[parts.length - 1];
  }

  /* ----------------------------------------------------------- 数据装载 */

  function loadData() {
    if (window.EXAM_DATA) return Promise.resolve(window.EXAM_DATA);
    return fetch('data.json', { cache: 'no-store' }).then(function (r) {
      if (!r.ok) throw new Error('HTTP ' + r.status);
      return r.json();
    });
  }

  var DB = {
    raw: null,
    subjects: [],
    papers: [],
    questions: [],
    kps: [],
    paperById: {},
    kpById: {},
    qById: {},
    errCauses: []
  };

  function indexData(raw) {
    DB.raw = raw;
    var subjects = (raw.subjects || []).slice().sort(function (a, b) {
      return (a.order || 0) - (b.order || 0);
    });

    subjects.forEach(function (s) {
      s.papers = (s.papers || []).slice().sort(function (a, b) {
        if (a.date === b.date) return String(a.seq || '').localeCompare(String(b.seq || ''));
        return String(b.date).localeCompare(String(a.date));
      });
      s.knowledgePoints = s.knowledgePoints || [];

      s.papers.forEach(function (p) {
        p._subject = s;
        p.questions = p.questions || [];
        p.sections = (p.sections || []).slice().sort(function (a, b) {
          return (a.order || 0) - (b.order || 0);
        });
        DB.paperById[p.paperId] = p;
        p.questions.forEach(function (q) {
          q._subject = s;
          q._paper = p;
          DB.qById[q.questionId] = q;
          DB.questions.push(q);
        });
      });

      s.knowledgePoints.forEach(function (k) {
        k._subject = s;
        DB.kpById[k.kpId] = k;
        DB.kps.push(k);
      });

      DB.subjects.push(s);
    });

    DB.errCauses = uniq(DB.questions.reduce(function (acc, q) {
      return acc.concat(q.errorCause || []);
    }, []));
  }

  /* --------------------------------------------------------- 派生统计 */

  function paperStats(p) {
    var qs = p.questions || [];
    var wrong = qs.filter(function (q) {
      return ['原始错误', '改错仍错', '部分正确', '未做'].indexOf(q.status) > -1;
    }).length;
    var hold = qs.filter(function (q) { return q.status === '待确认'; }).length;
    var right = qs.filter(function (q) { return q.status === '原始正确'; }).length;
    var mastery = qs.length
      ? qs.reduce(function (a, q) { return a + (Number(q.mastery) || 0); }, 0) / qs.length
      : 0;
    return {
      total: qs.length,
      wrong: wrong,
      hold: hold,
      right: right,
      mastery: Math.round(mastery * 10) / 10
    };
  }

  function subjectStats(s) {
    var qs = s.papers.reduce(function (acc, p) { return acc.concat(p.questions); }, []);
    var needReview = qs.filter(function (q) {
      return ['原始错误', '改错仍错', '部分正确', '未做', '待确认'].indexOf(q.status) > -1;
    }).length;
    var mastery = qs.length
      ? qs.reduce(function (a, q) { return a + (Number(q.mastery) || 0); }, 0) / qs.length
      : 0;
    return {
      papers: s.papers.length,
      questions: qs.length,
      kps: s.knowledgePoints.length,
      needReview: needReview,
      mastery: Math.round(mastery * 10) / 10
    };
  }

  function kpErrors(kp) {
    var counts = {};
    (kp.appearances || []).forEach(function (ap) {
      (ap.questionIds || []).forEach(function (qid) {
        var q = DB.qById[qid];
        if (!q) return;
        (q.errorCause || []).forEach(function (c) {
          counts[c] = (counts[c] || 0) + 1;
        });
      });
    });
    return counts;
  }

  function kpQuestions(kp) {
    var out = [];
    (kp.appearances || []).forEach(function (ap) {
      (ap.questionIds || []).forEach(function (qid) {
        var q = DB.qById[qid];
        if (q && out.indexOf(q) === -1) out.push(q);
      });
    });
    return out;
  }

  /* --------------------------------------------------------- 检索与筛选 */

  var FILTER = {
    keyword: '',
    statuses: [],
    causes: [],
    masteries: []
  };

  function isFiltering() {
    return !!(FILTER.keyword || FILTER.statuses.length || FILTER.causes.length || FILTER.masteries.length);
  }

  function matchKeyword(q, kw) {
    if (!kw) return true;
    var hay = [
      q.no,
      q.stem,
      q.standardAnswer,
      q.myAnswer,
      q.myCorrection,
      (q.options || []).join(' '),
      q._paper.name,
      q._subject.name,
      (q.knowledgePointIds || []).map(function (id) {
        var k = DB.kpById[id];
        return k ? k.name + ' ' + (k.summary || '') : '';
      }).join(' ')
    ].join(' ');
    return hay.toLowerCase().indexOf(kw) > -1;
  }

  function filterQuestions() {
    var kw = FILTER.keyword.trim().toLowerCase();
    return DB.questions.filter(function (q) {
      if (!matchKeyword(q, kw)) return false;
      if (FILTER.statuses.length && FILTER.statuses.indexOf(q.status) === -1) return false;
      if (FILTER.masteries.length) {
        var hit = FILTER.masteries.some(function (key) {
          var b = MASTERY_BUCKETS.filter(function (x) { return x.key === key; })[0];
          return b ? b.test(Number(q.mastery) || 0) : false;
        });
        if (!hit) return false;
      }
      if (FILTER.causes.length) {
        var causes = q.errorCause || [];
        if (!FILTER.causes.some(function (c) { return causes.indexOf(c) > -1; })) return false;
      }
      return true;
    });
  }

  function filterKps() {
    var kw = FILTER.keyword.trim().toLowerCase();
    if (!kw) return [];
    return DB.kps.filter(function (k) {
      var hay = [k.name, k.shortName, k.chapter, k.summary, (k.keyPoints || []).join(' ')].join(' ');
      return hay.toLowerCase().indexOf(kw) > -1;
    });
  }

  /* ------------------------------------------------------ 首页：学科面板 */

  function renderSubject(s, idx) {
    var st = subjectStats(s);
    var node = el('article', 'subject');
    node.id = 'subject-' + s.subjectId;
    node.setAttribute('data-open', 'true');

    var head = el('button', 'subject-head');
    head.type = 'button';
    head.setAttribute('aria-expanded', 'true');
    head.setAttribute('aria-controls', 'panel-' + s.subjectId);
    head.innerHTML =
      '<span class="subject-index">' + String(idx + 1).padStart(2, '0') + '</span>' +
      '<span class="subject-name">' + esc(s.name) + '</span>' +
      '<span class="subject-meta">' +
        '<span><b>' + st.papers + '</b> 份材料</span>' +
        '<span><b>' + st.questions + '</b> 道小题</span>' +
        '<span class="hide-sm"><b>' + st.kps + '</b> 个知识点</span>' +
        '<span class="hide-sm">均掌握 <b>' + st.mastery + '</b></span>' +
      '</span>' +
      '<span class="subject-toggle" aria-hidden="true">+</span>';

    var panel = el('div', 'subject-panel');
    panel.id = 'panel-' + s.subjectId;

    var tabs = el('div', 'tabs');
    tabs.setAttribute('role', 'tablist');
    tabs.innerHTML =
      '<button class="tab" role="tab" type="button" aria-selected="true" data-tab="papers">' +
        '作业 / 试卷 <span class="tab-num">' + st.papers + '</span></button>' +
      '<button class="tab" role="tab" type="button" aria-selected="false" data-tab="kps">' +
        '知识点库 <span class="tab-num">' + st.kps + '</span></button>';

    var paperPanel = el('div', 'tab-panel');
    paperPanel.setAttribute('role', 'tabpanel');
    paperPanel.innerHTML = s.papers.length ? s.papers.map(renderPaperRow).join('') :
      '<div class="empty"><b>暂无材料</b>把作业或试卷数据写入 data.json 的 papers 数组即可。</div>';

    var kpPanel = el('div', 'tab-panel');
    kpPanel.setAttribute('role', 'tabpanel');
    kpPanel.hidden = true;
    kpPanel.innerHTML = s.knowledgePoints.length ? renderKpList(s) :
      '<div class="empty"><b>暂无知识点</b>知识点按 subjectId 归属，题目只通过 kpId 关联，不重复定义。</div>';

    tabs.addEventListener('click', function (e) {
      var btn = e.target.closest('.tab');
      if (!btn) return;
      var which = btn.getAttribute('data-tab');
      [].forEach.call(tabs.querySelectorAll('.tab'), function (t) {
        t.setAttribute('aria-selected', String(t === btn));
      });
      paperPanel.hidden = which !== 'papers';
      kpPanel.hidden = which !== 'kps';
    });

    head.addEventListener('click', function () {
      node.setAttribute('data-open', String(node.getAttribute('data-open') !== 'true'));
      head.setAttribute('aria-expanded', String(node.getAttribute('data-open') === 'true'));
    });

    panel.appendChild(tabs);
    panel.appendChild(paperPanel);
    panel.appendChild(kpPanel);
    node.appendChild(head);
    node.appendChild(panel);
    return node;
  }

  function renderPaperRow(p) {
    var st = paperStats(p);
    var dt = parseDate(p.date);
    var dateBlock = dt
      ? '<b>' + dt.d + '</b>' + dt.y + '-' + dt.m
      : '<b>—</b>' + esc(p.date || '');

    var facts =
      '<span>' + esc(p.typeLabel || '材料') + '</span>' +
      '<span><b>' + st.total + '</b> 题</span>' +
      '<span>得分 <b>' + (p.myScore === undefined ? '—' : p.myScore) + '</b> / ' + (p.totalScore || '—') + '</span>' +
      '<span>错题 <b>' + st.wrong + '</b></span>' +
      (st.hold ? '<span>待确认 <b>' + st.hold + '</b></span>' : '') +
      '<span class="mini-bar" aria-label="平均掌握度 ' + st.mastery + '">' +
        masteryBarsInline(st.mastery) + '</span>';

    var groups = (p.sections || []).map(function (sec) {
      var groupHtml = (sec.groups || []).map(function (g) {
        var chips = (g.questionIds || []).map(function (qid) {
          var q = DB.qById[qid];
          if (!q) return '';
          return '<a class="q-chip" data-status="' + esc(q.status) + '" target="_blank" rel="noopener"' +
            ' href="paper.html?id=' + encodeURIComponent(p.paperId) +
            '&amp;questionId=' + encodeURIComponent(questionSlug(q)) +
            '#' + encodeURIComponent(questionSlug(q)) + '">' +
            '<span class="dot"></span>' +
            '<span class="q-no">' + esc(q.no) + '</span>' +
            '<span class="q-no">' + esc(q.typeLabel || '') + '</span>' +
            '</a>';
        }).join('');
        return '<div class="group-line">' +
          '<div class="group-label">' + esc(g.label) +
            '<small>' + (g.questionIds || []).length + ' 题</small></div>' +
          '<div class="q-chips">' + chips + '</div></div>';
      }).join('');

      return '<div class="paper-section">' +
        '<div class="paper-section-head">' + esc(sec.label) +
        '<span>' + (sec.groups || []).length + ' 个题型分组</span></div>' +
        groupHtml + '</div>';
    }).join('');

    return '<article class="paper">' +
      '<div class="paper-date">' + dateBlock + '</div>' +
      '<div class="paper-main">' +
        '<div class="paper-title-line">' +
          '<a class="paper-title" target="_blank" rel="noopener" href="paper.html?id=' +
            encodeURIComponent(p.paperId) + '">' + esc(p.name) + '</a>' +
          '<span class="tag ' + (p.type === 'exam' ? 'accent' : '') +
            '">' + esc(p.typeLabel || '材料') + '</span>' +
        '</div>' +
        '<div class="paper-facts">' + facts + '</div>' +
        '<div class="paper-groups">' + groups + '</div>' +
      '</div>' +
    '</article>';
  }

  function masteryBarsInline(v) {
    var val = Math.max(0, Math.min(5, Number(v) || 0));
    var out = '';
    for (var i = 1; i <= 5; i++) {
      out += '<i class="' + (i <= val ? (val <= 1 ? 'bad' : (val <= 3 ? 'warn' : 'on')) : '') + '"></i>';
    }
    return out;
  }

  function renderKpList(s) {
    var chapters = {};
    var order = [];
    s.knowledgePoints.forEach(function (k) {
      var c = k.chapter || '未归类';
      if (!chapters[c]) { chapters[c] = []; order.push(c); }
      chapters[c].push(k);
    });

    return order.map(function (c) {
      var rows = chapters[c].map(function (k) {
        var kq = kpQuestions(k);
        var errs = kpErrors(k);
        var errKeys = Object.keys(errs);
        var tags = errKeys.length
          ? errKeys.slice(0, 4).map(function (e) { return errTag(e + ' ×' + errs[e]); }).join('')
          : '<span class="err-tag plain">无错因记录</span>';

        return '<div class="kp-row" id="kp-' + esc(k.kpId) + '">' +
          '<div>' +
            '<a class="kp-name" target="_blank" rel="noopener" href="knowledge.html?subject=' +
              encodeURIComponent(s.subjectId) + '#' + encodeURIComponent(k.kpId) + '">' +
              esc(k.name) + '</a>' +
            '<p class="kp-summary">' + esc(k.summary || '') + '</p>' +
            '<div class="kp-tags">' + tags + '</div>' +
          '</div>' +
          '<div class="kp-side">' +
            '<span class="mastery">掌握度 ' + masteryBars(k.mastery) + '</span>' +
            '<span>' + kq.length + ' 道关联小题</span>' +
          '</div>' +
        '</div>';
      }).join('');

      return '<div class="kp-chapter">' +
        '<div class="chapter-head"><h3>' + esc(c) + '</h3>' +
        '<span>' + chapters[c].length + ' 个知识点</span></div>' + rows + '</div>';
    }).join('');
  }

  /* ------------------------------------------------------ 首页：搜索结果 */

  function renderResults() {
    var qs = filterQuestions();
    var kps = filterKps();

    qs.sort(function (a, b) {
      var d = String(b._paper.date).localeCompare(String(a._paper.date));
      if (d) return d;
      return (STATUS_WEIGHT[b.status] || 0) - (STATUS_WEIGHT[a.status] || 0);
    });

    var state = $('#searchState');
    if (!isFiltering()) {
      state.setAttribute('data-open', 'false');
      $('#subjectList').hidden = false;
      $('#resultList').hidden = true;
      $('#resultList').innerHTML = '';
      return;
    }

    state.setAttribute('data-open', 'true');
    state.innerHTML =
      '<span>命中 <strong>' + qs.length + '</strong> 道小题' +
      (FILTER.keyword ? ' · <strong>' + kps.length + '</strong> 个知识点' : '') +
      (isFiltering() ? '　·　条件：' + esc(filterSummary()) : '') + '</span>' +
      '<button class="chip" type="button" id="clearFromState">清除全部条件</button>';

    $('#clearFromState').addEventListener('click', resetFilters);

    $('#subjectList').hidden = true;
    var box = $('#resultList');
    box.hidden = false;

    if (!qs.length && !kps.length) {
      box.innerHTML = '<div class="empty"><b>没有匹配的记录</b>' +
        '换个关键词，或放宽状态 / 错因 / 掌握度筛选。</div>';
      return;
    }

    var html = '';

    if (kps.length) {
      html += '<div class="chapter-head" style="margin-top:8px"><h3>知识点命中</h3>' +
        '<span>' + kps.length + ' 个</span></div>' +
        kps.map(function (k) {
          return '<div class="kp-row">' +
            '<div><a class="kp-name" target="_blank" rel="noopener" href="knowledge.html?subject=' +
              encodeURIComponent(k._subject.subjectId) + '#' + encodeURIComponent(k.kpId) + '">' +
              esc(k.name) + '</a>' +
              '<p class="kp-summary">' + esc(k.summary || '') + '</p>' +
              '<div class="kp-tags"><span class="err-tag plain">' + esc(k.chapter) + '</span></div>' +
            '</div>' +
            '<div class="kp-side"><span class="mastery">掌握度 ' + masteryBars(k.mastery) + '</span>' +
              '<span>' + kpQuestions(k).length + ' 道关联小题</span></div>' +
          '</div>';
        }).join('');
    }

    if (qs.length) {
      html += '<div class="chapter-head" style="margin-top:26px"><h3>小题命中</h3>' +
        '<span>' + qs.length + ' 道</span></div>' +
        qs.map(renderHit).join('');
    }

    box.innerHTML = html;
  }

  function renderHit(q) {
    var slug = questionSlug(q);
    var kpNames = (q.knowledgePointIds || []).map(function (id) {
      var k = DB.kpById[id];
      return k ? '<a class="kp-link" target="_blank" rel="noopener" href="knowledge.html?subject=' +
        encodeURIComponent(k._subject.subjectId) + '#' + encodeURIComponent(id) + '">' +
        esc(k.name) + '</a>' : '';
    }).join('');

    var causes = (q.errorCause || []).length
      ? (q.errorCause || []).map(errTag).join('')
      : '<span class="err-tag plain">无错因</span>';

    var stem = String(q.stem || '');
    if (stem.length > 120) stem = stem.slice(0, 120) + '…';

    return '<article class="q-card" data-status="' + esc(q.status) + '">' +
      '<div class="q-head">' +
        '<span class="q-title">第 ' + esc(q.no) + ' 题</span>' +
        '<span class="q-id">' + esc(q._subject.name) + ' · ' + esc(q._paper.name) + '</span>' +
        '<span class="spacer"></span>' +
        statusPill(q.status) +
        '<span class="q-score">' + esc(q.typeLabel || '') + '</span>' +
      '</div>' +
      '<div class="q-body">' +
        '<p class="q-stem">' + esc(stem) + '</p>' +
        qFigure(q, true) +
        '<div class="err-tags">' + causes + '</div>' +
        '<div class="q-foot" style="padding:12px 0 0;border-top:0">' +
          '<span>掌握度 ' + masteryBars(q.mastery) + '</span>' +
          '<div class="kp-links">' + kpNames + '</div>' +
          '<span class="spacer" style="flex:1"></span>' +
          '<a class="kp-link" target="_blank" rel="noopener" href="paper.html?id=' +
            encodeURIComponent(q.paperId) + '&amp;questionId=' + encodeURIComponent(slug) +
            '#' + encodeURIComponent(slug) + '">在试卷中打开 →</a>' +
        '</div>' +
      '</div>' +
    '</article>';
  }

  function filterSummary() {
    var bits = [];
    if (FILTER.keyword) bits.push('“' + FILTER.keyword + '”');
    if (FILTER.statuses.length) bits.push(FILTER.statuses.join('/'));
    if (FILTER.causes.length) bits.push(FILTER.causes.join('/'));
    if (FILTER.masteries.length) bits.push('掌握度 ' + FILTER.masteries.join('/'));
    return bits.join('　');
  }

  function resetFilters() {
    FILTER.keyword = '';
    FILTER.statuses = [];
    FILTER.causes = [];
    FILTER.masteries = [];
    var input = $('#searchInput');
    if (input) input.value = '';
    [].forEach.call(document.querySelectorAll('.chip[aria-pressed]'), function (c) {
      c.setAttribute('aria-pressed', 'false');
    });
    renderResults();
  }

  /* -------------------------------------------------------- 首页：装配 */

  function buildFilterChips() {
    var statusCounts = {};
    DB.questions.forEach(function (q) { statusCounts[q.status] = (statusCounts[q.status] || 0) + 1; });

    var statusHost = $('#filterStatus');
    statusHost.innerHTML = STATUSES.filter(function (s) { return statusCounts[s]; }).map(function (s) {
      return '<button class="chip" type="button" aria-pressed="false" data-kind="status" data-value="' +
        esc(s) + '">' + esc(s) + '<span class="count">' + statusCounts[s] + '</span></button>';
    }).join('');

    var causeCounts = {};
    DB.questions.forEach(function (q) {
      (q.errorCause || []).forEach(function (c) { causeCounts[c] = (causeCounts[c] || 0) + 1; });
    });
    var causeHost = $('#filterCause');
    causeHost.innerHTML = Object.keys(causeCounts)
      .sort(function (a, b) { return causeCounts[b] - causeCounts[a]; })
      .map(function (c) {
        return '<button class="chip" type="button" aria-pressed="false" data-kind="cause" data-value="' +
          esc(c) + '">' + esc(c) + '<span class="count">' + causeCounts[c] + '</span></button>';
      }).join('') || '<span class="err-tag plain">暂无错因数据</span>';

    var masteryHost = $('#filterMastery');
    masteryHost.innerHTML = MASTERY_BUCKETS.map(function (b) {
      var n = DB.questions.filter(function (q) { return b.test(Number(q.mastery) || 0); }).length;
      return '<button class="chip" type="button" aria-pressed="false" data-kind="mastery" data-value="' +
        b.key + '">' + b.label + '<span class="count">' + n + '</span></button>';
    }).join('');
  }

  function bindConsole() {
    var input = $('#searchInput');
    var timer = null;

    input.addEventListener('input', function () {
      clearTimeout(timer);
      timer = setTimeout(function () {
        FILTER.keyword = input.value.trim();
        renderResults();
      }, 120);
    });

    document.addEventListener('keydown', function (e) {
      if (e.key === '/' && document.activeElement !== input) {
        e.preventDefault();
        input.focus();
      }
      if (e.key === 'Escape' && document.activeElement === input) {
        input.value = '';
        FILTER.keyword = '';
        renderResults();
        input.blur();
      }
    });

    $('.console').addEventListener('click', function (e) {
      var chip = e.target.closest('.chip[data-kind]');
      if (!chip) return;
      var kind = chip.getAttribute('data-kind');
      var value = chip.getAttribute('data-value');
      var bucket = kind === 'status' ? FILTER.statuses : (kind === 'cause' ? FILTER.causes : FILTER.masteries);
      var i = bucket.indexOf(value);
      if (i > -1) bucket.splice(i, 1); else bucket.push(value);
      chip.setAttribute('aria-pressed', String(i === -1));
      renderResults();
    });

    $('#resetBtn').addEventListener('click', resetFilters);
  }

  function renderHome() {
    var list = $('#subjectList');
    list.innerHTML = '';
    DB.subjects.forEach(function (s, i) { list.appendChild(renderSubject(s, i)); });

    var totalQ = DB.questions.length;
    var totalPaper = DB.papers.length;
    var review = DB.questions.filter(function (q) {
      return ['原始错误', '改错仍错', '部分正确', '未做', '待确认'].indexOf(q.status) > -1;
    }).length;
    var avg = totalQ
      ? Math.round(DB.questions.reduce(function (a, q) { return a + (Number(q.mastery) || 0); }, 0) / totalQ * 10) / 10
      : 0;

    var statRow = $('#statRow');
    if (statRow) {
      statRow.innerHTML =
        statCell(DB.subjects.length, '学科') +
        statCell(totalPaper, '作业与试卷') +
        statCell(totalQ, '小题记录') +
        statCell(review, '待复习', avg ? '平均掌握度 ' + avg : '');
    }

    buildFilterChips();
    bindConsole();
  }

  function statCell(v, label, extra) {
    return '<div class="stat">' +
      '<div class="stat-value">' + v + (extra ? ' <small>' + esc(extra) + '</small>' : '') + '</div>' +
      '<span class="stat-label">' + esc(label) + '</span></div>';
  }

  /* ---------------------------------------------------------- 试卷详情页 */

  function renderPaperPage() {
    var params = new URLSearchParams(location.search);
    var paperId = params.get('id');
    var qParam = params.get('questionId') || params.get('q');
    var host = $('#doc');
    var p = DB.paperById[paperId];

    if (!p) {
      host.innerHTML = '<div class="empty"><b>没有找到这份材料</b>' +
        'URL 需要形如 <code>paper.html?id=math-2026-12-12-homework01</code>，' +
        '请从首页的作业 / 试卷列表进入，或核对 data.json 中的 paperId。</div>';
      return;
    }

    var s = p._subject;
    var st = paperStats(p);
    var sum = p.summary || {};
    var dt = parseDate(p.date);

    document.title = p.name + ' · 错题档案';

    var summaryHtml = '';
    if (sum.overall) {
      var weak = (sum.weakPoints || []).map(function (w) {
        var k = DB.kpById[w.kpId];
        return k ? '<li><a href="knowledge.html?subject=' + encodeURIComponent(s.subjectId) +
          '#' + encodeURIComponent(k.kpId) + '" target="_blank" rel="noopener">' + esc(k.name) +
          '</a>：' + esc(w.reason) + '</li>' : '';
      }).join('');
      var priority = (sum.priority || []).map(function (x) {
        var k = DB.kpById[x.kpId];
        return k ? '<li>' + esc(k.name) + '　<b>' + esc(x.level) + '</b></li>' : '';
      }).join('');
      var training = (sum.nextTraining || []).map(function (t) { return '<li>' + esc(t) + '</li>'; }).join('');
      var perf = (sum.kpPerformance || []).map(function (x) {
        var k = DB.kpById[x.kpId];
        return k ? '<li>' + esc(k.name) + '：' + esc(x.performance) + '</li>' : '';
      }).join('');

      summaryHtml =
        '<section class="panel">' +
          '<div class="panel-title">本卷总结 <span>PAPER SUMMARY</span></div>' +
          '<p>' + esc(sum.overall) + '</p>' +
          '<div class="summary-grid">' +
            (weak ? '<div class="summary-cell"><h4>薄弱知识点</h4><ul>' + weak + '</ul></div>' : '') +
            (priority ? '<div class="summary-cell"><h4>复习优先级</h4><ul>' + priority + '</ul></div>' : '') +
            (training ? '<div class="summary-cell"><h4>下一步训练</h4><ul>' + training + '</ul></div>' : '') +
            (perf ? '<div class="summary-cell"><h4>知识点表现</h4><ul>' + perf + '</ul></div>' : '') +
          '</div>' +
        '</section>';
    }

    var body = (p.sections || []).map(function (sec) {
      var groups = (sec.groups || []).map(function (g) {
        var cards = (g.questionIds || []).map(function (qid) {
          var q = DB.qById[qid];
          return q ? renderQuestionCard(q, qParam) : '';
        }).join('');
        return '<div class="group-block">' +
          '<div class="group-head"><b>' + esc(g.label) + '</b>' +
          '<em>' + (g.questionIds || []).length + ' 题</em></div>' +
          cards + '</div>';
      }).join('');

      return '<section class="section-block" id="' + esc(sec.sectionId) + '">' +
        '<div class="section-head"><h2>' + esc(sec.label) + '</h2>' +
        '<span>' + (sec.groups || []).length + ' 组 / ' +
          (sec.groups || []).reduce(function (a, g) { return a + (g.questionIds || []).length; }, 0) +
        ' 题</span></div>' + groups + '</section>';
    }).join('');

    host.innerHTML =
      '<div class="crumbs">' +
        '<a href="index.html">首页</a><span class="sep">/</span>' +
        '<a href="index.html#subject-' + esc(s.subjectId) + '">' + esc(s.name) + '</a>' +
        '<span class="sep">/</span><span>' + esc(p.name) + '</span>' +
      '</div>' +
      '<header class="doc-head">' +
        '<div class="doc-kicker">' +
          '<span class="tag ' + (p.type === 'exam' ? 'accent' : '') + '">' + esc(p.typeLabel || '材料') + '</span>' +
          '<span class="tag">' + esc(s.name) + '</span>' +
          (p.source ? '<span class="tag">' + esc(p.source) + '</span>' : '') +
        '</div>' +
        '<h1>' + esc(p.name) + '</h1>' +
        '<div class="doc-facts">' +
          '<span>' + esc(p.date) + (dt ? '' : '') + '</span>' +
          '<span>共 <b><span id="docQTotal">' + st.total + '</span></b> 题</span>' +
          '<span>得分 <b>' + (p.myScore === undefined ? '—' : p.myScore) + '</b> / ' + (p.totalScore || '—') + '</span>' +
          '<span>错题 <b>' + st.wrong + '</b></span>' +
          (st.hold ? '<span>待确认 <b>' + st.hold + '</b></span>' : '') +
          '<span>平均掌握度 <b>' + st.mastery + '</b></span>' +
        '</div>' +
      '</header>' +
      summaryHtml +
      body +
      '<footer class="site-footer" style="border:0;padding-top:34px">' +
        '<div class="footer-inner"><span>paperId：<code>' + esc(p.paperId) + '</code></span>' +
        '<span class="sep"></span>' +
        '<a class="kp-link" href="knowledge.html?subject=' + encodeURIComponent(s.subjectId) +
          '" target="_blank" rel="noopener">查看本学科知识点库 →</a></div>' +
      '</footer>';

    focusQuestion(qParam);
  }

  function renderQuestionCard(q, qParam) {
    var slug = questionSlug(q);
    var isTarget = qParam && (qParam === slug || qParam === q.questionId || qParam === String(q.no));

    var options = (q.options || []).length
      ? '<ul class="q-options">' + q.options.map(function (o) { return '<li>' + esc(o) + '</li>'; }).join('') + '</ul>'
      : '';

    var answerCell = function (title, val, emptyText) {
      var empty = !val || !String(val).trim();
      return '<div class="answer-cell"><h4>' + esc(title) + '</h4>' +
        '<div class="val' + (empty ? ' empty' : '') + '">' +
        (empty ? esc(emptyText || '未填写') : esc(val)) + '</div></div>';
    };

    var steps = (q.steps || []).length
      ? '<span class="block-label">解析步骤</span><ol class="steps">' +
        q.steps.map(function (t) { return '<li>' + esc(t) + '</li>'; }).join('') + '</ol>'
      : '';

    var pitfalls = (q.pitfalls || []).length
      ? '<span class="block-label">易错点</span><ul class="pitfall-list">' +
        q.pitfalls.map(function (t) { return '<li>' + esc(t) + '</li>'; }).join('') + '</ul>'
      : '';

    var kpLinks = (q.knowledgePointIds || []).map(function (id) {
      var k = DB.kpById[id];
      if (!k) return '<span class="err-tag plain">未收录：' + esc(id) + '</span>';
      return '<a class="kp-link" target="_blank" rel="noopener" href="knowledge.html?subject=' +
        encodeURIComponent(k._subject.subjectId) + '#' + encodeURIComponent(id) + '">' +
        esc(k.name) + '</a>';
    }).join('');

    var causes = (q.errorCause || []).length
      ? (q.errorCause || []).map(errTag).join('')
      : '<span class="err-tag plain">无错因</span>';

    return '<article class="q-card' + (isTarget ? ' is-target' : '') + '" id="' +
      esc(slug) + '" data-qid="' + esc(q.questionId) + '" data-status="' + esc(q.status) + '">' +
      '<div class="q-head">' +
        '<span class="q-title">第 ' + esc(q.no) + ' 题</span>' +
        '<span class="q-id">' + esc(q.typeLabel || '') + '</span>' +
        '<span class="spacer"></span>' +
        statusPill(q.status) +
        (q.score && q.score.full !== undefined
          ? '<span class="q-score">' + esc(q.score.got) + '/' + esc(q.score.full) + ' 分</span>' : '') +
      '</div>' +
      '<div class="q-body">' +
        '<p class="q-stem">' + esc(q.stem) + '</p>' +
        qFigure(q) +
        options +
        '<div class="answer-grid">' +
          answerCell('我的原答', q.myAnswer, '未作答') +
          answerCell('我的改错', q.myCorrection, '未改错') +
          answerCell('标准答案', q.standardAnswer, '—') +
        '</div>' +
        steps +
        pitfalls +
        ((q.errorCause || []).length
          ? '<span class="block-label">错因</span><div class="err-tags">' + causes + '</div>' : '') +
        (q.reviewAdvice ? '<div class="advice"><b>复习建议</b>　' + esc(q.reviewAdvice) + '</div>' : '') +
      '</div>' +
      '<div class="q-foot">' +
        '<span>掌握度 ' + masteryBars(q.mastery) + '</span>' +
        '<div class="kp-links">' + kpLinks + '</div>' +
      '</div>' +
      (q.needsConfirm
        ? '<div class="confirm-note">待确认：' + esc(q.confirmNote || '原始材料不清晰，未编造判定。') + '</div>'
        : '') +
    '</article>';
  }

  function focusQuestion(qParam) {
    if (!qParam) return;
    var slug = String(qParam);
    var target = document.getElementById(slug);
    if (!target) {
      var found = null;
      [].forEach.call(document.querySelectorAll('.q-card[data-qid]'), function (card) {
        var qid = card.getAttribute('data-qid');
        if (qid === slug || qid.slice(-slug.length - 1) === '-' + slug) found = card;
      });
      target = found;
    }
    if (!target) return;
    target.classList.add('is-target');
    setTimeout(function () {
      target.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }, 60);
    var head = target.querySelector('.q-head');
    if (head) head.setAttribute('tabindex', '-1');
  }

  /* -------------------------------------------------------- 知识点详情页 */

  function renderKnowledgePage() {
    var params = new URLSearchParams(location.search);
    var subjectId = params.get('subject');
    var subject = DB.subjects.filter(function (s) { return s.subjectId === subjectId; })[0] || DB.subjects[0];
    var host = $('#doc');

    if (!subject) {
      host.innerHTML = '<div class="empty"><b>暂无学科数据</b>请检查 data.json。</div>';
      return;
    }

    document.title = subject.name + ' 知识点库 · 错题档案';
    var st = subjectStats(subject);

    var chapters = {};
    var order = [];
    subject.knowledgePoints.forEach(function (k) {
      var c = k.chapter || '未归类';
      if (!chapters[c]) { chapters[c] = []; order.push(c); }
      chapters[c].push(k);
    });

    var nav = DB.subjects.map(function (s) {
      return '<a class="chip" href="knowledge.html?subject=' + encodeURIComponent(s.subjectId) + '"' +
        (s.subjectId === subject.subjectId ? ' aria-pressed="true"' : '') + '>' + esc(s.name) + '</a>';
    }).join('');

    var body = order.map(function (c) {
      var cards = chapters[c].map(function (k) {
        var kq = kpQuestions(k);
        var errs = kpErrors(k);
        var errKeys = Object.keys(errs);

        var keys = (k.keyPoints || []).map(function (t) { return '<li>' + esc(t) + '</li>'; }).join('');
        var diffs = (k.difficultyPoints || []).map(function (t) { return '<li>' + esc(t) + '</li>'; }).join('');

        var related = kq.length ? kq.map(function (q) {
          return '<div class="related-q">' +
            '<a target="_blank" rel="noopener" href="paper.html?id=' + encodeURIComponent(q.paperId) +
              '&amp;questionId=' + encodeURIComponent(questionSlug(q)) + '#' + encodeURIComponent(questionSlug(q)) + '">' +
              esc(q._paper.name) + ' · 第 ' + esc(q.no) + ' 题</a>' +
            '<span class="meta">' + esc(q._paper.date) + '</span>' +
            statusPill(q.status) +
            '<span class="meta">掌握 ' + (Number(q.mastery) || 0) + '/5</span>' +
          '</div>';
        }).join('') : '<p style="color:var(--muted);font-size:13px;margin:0">暂无关联小题。</p>';

        var perf = (k.appearances || []).map(function (ap) {
          var p = DB.paperById[ap.paperId];
          return '<li>' + esc(p ? p.name : ap.paperId) + '：' + esc(ap.performance || '') + '</li>';
        }).join('');

        return '<article class="kp-card" id="' + esc(k.kpId) + '">' +
          '<div class="kp-card-head">' +
            '<h3>' + esc(k.name) + '</h3>' +
            '<span class="tag">' + esc(c) + '</span>' +
            '<span class="tag">层级 ' + esc(k.level || 1) + '</span>' +
            '<span class="kp-id">' + esc(k.kpId) + '</span>' +
          '</div>' +
          '<p class="kp-summary" style="font-size:14.5px;color:var(--ink)">' + esc(k.summary || '') + '</p>' +
          '<div class="err-tags" style="margin-top:12px">' +
            '<span class="mastery">掌握度 ' + masteryBars(k.mastery) + '</span>' +
            (errKeys.length
              ? errKeys.map(function (e) { return errTag(e + ' ×' + errs[e]); }).join('')
              : '<span class="err-tag plain">无错因记录</span>') +
          '</div>' +
          '<div class="kp-cols">' +
            '<div class="kp-col">' +
              (keys ? '<h4>关键点</h4><ul class="list-clean">' + keys + '</ul>' : '') +
              (diffs ? '<h4 style="margin-top:16px">易错 / 难点</h4><ul class="list-clean">' + diffs + '</ul>' : '') +
              (perf ? '<h4 style="margin-top:16px">各次表现</h4><ul class="list-clean">' + perf + '</ul>' : '') +
            '</div>' +
            '<div class="kp-col">' +
              '<h4>关联小题（' + kq.length + '）</h4>' + related +
            '</div>' +
          '</div>' +
        '</article>';
      }).join('');

      return '<section class="section-block" style="margin-top:34px">' +
        '<div class="section-head"><h2>' + esc(c) + '</h2>' +
        '<span>' + chapters[c].length + ' 个知识点</span></div>' + cards + '</section>';
    }).join('');

    host.innerHTML =
      '<div class="crumbs">' +
        '<a href="index.html">首页</a><span class="sep">/</span>' +
        '<a href="index.html#subject-' + esc(subject.subjectId) + '">' + esc(subject.name) + '</a>' +
        '<span class="sep">/</span><span>知识点库</span>' +
      '</div>' +
      '<header class="doc-head">' +
        '<div class="doc-kicker"><span class="tag accent">知识点库</span>' +
          '<span class="tag">全局去重</span><span class="tag">按 kpId 关联</span></div>' +
        '<h1>' + esc(subject.name) + ' · 知识点库</h1>' +
        '<div class="doc-facts">' +
          '<span>知识点 <b>' + st.kps + '</b> 个</span>' +
          '<span>关联小题 <b>' + st.questions + '</b> 道</span>' +
          '<span>材料 <b>' + st.papers + '</b> 份</span>' +
          '<span>待复习 <b>' + st.needReview + '</b> 道</span>' +
          '<span>平均掌握度 <b>' + st.mastery + '</b></span>' +
        '</div>' +
        '<div class="chip-set" style="margin-top:20px">' + nav + '</div>' +
      '</header>' +
      body +
      '<footer class="site-footer" style="border:0;padding-top:34px">' +
        '<div class="footer-inner"><span>同一知识点在此只出现一次，题目通过 kpId 引用它。</span></div>' +
      '</footer>';

    var hash = location.hash.replace('#', '');
    if (hash) {
      var card = document.getElementById(hash);
      if (card) {
        card.classList.add('is-target');
        setTimeout(function () { card.scrollIntoView({ behavior: 'smooth', block: 'start' }); }, 80);
      }
    }
  }

  /* --------------------------------------------------------------- 启动 */

  function boot() {
    loadData().then(function (raw) {
      indexData(raw);
      var page = document.body.getAttribute('data-page');
      try {
        if (page === 'home') renderHome();
        else if (page === 'paper') renderPaperPage();
        else if (page === 'knowledge') renderKnowledgePage();
        document.body.setAttribute('data-ready', 'true');
      } catch (e) {
        var host = document.getElementById('doc') || document.getElementById('subjectList');
        if (host) {
          host.innerHTML = '<div class="empty"><b>渲染出错</b>' +
            esc((e && e.message) || e) + '</div>';
        }
      }
    }).catch(function (err) {
      var host = document.getElementById('doc') || document.getElementById('subjectList');
      var msg = '<div class="empty"><b>数据未能加载</b>' +
        '浏览器以 <code>file://</code> 打开时不允许 fetch 本地 JSON。请确认同目录下存在 ' +
        '<code>data.js</code>（本页已引用），或在本目录执行 <code>python3 -m http.server 8000</code> ' +
        '后访问 <code>http://localhost:8000</code>。<br>错误：' + esc(err && err.message) + '</div>';
      if (host) host.innerHTML = msg;
    });
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', boot);
  } else {
    boot();
  }
})();

/* ===== 原卷页图增强：把含图的题目对照到试卷原图 ===== */
(function () {
  function esc(s) {
    return String(s == null ? '' : s).replace(/[&<>"']/g, function (c) {
      return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c];
    });
  }
  function currentPaper() {
    var d = window.EXAM_DATA;
    if (!d || !d.subjects) return null;
    var pid = '';
    try { pid = new URLSearchParams(location.search).get('id') || ''; } catch (e) { pid = ''; }
    if (!pid) return null;
    for (var i = 0; i < d.subjects.length; i++) {
      var ps = d.subjects[i].papers || [];
      for (var j = 0; j < ps.length; j++) { if (ps[j].paperId === pid) return ps[j]; }
    }
    return null;
  }
  function deckHtml(p) {
    if (!p || !p.pages || !p.pages.length) return '';
    var thumbs = p.pages.map(function (pg) {
      return '<figure class="scan-item">' +
        '<a class="scan-link" href="' + pg.img + '" target="_blank" rel="noopener">' +
        '<img loading="lazy" src="' + pg.img + '" alt="' + esc((p.name || '') + ' ' + pg.label + ' 原卷扫描') + '"></a>' +
        '<figcaption>' + esc(pg.label) + ' · ' + esc(pg.file) + '<span>点击放大</span></figcaption>' +
        '</figure>';
    }).join('');
    return '<section class="scan-deck" id="paper-pages">' +
      '<div class="scan-head"><h2>原卷页图 <span>SCAN</span></h2>' +
      '<p>题干里“如图所示”的电路图、I-U 图像、表格都在这几张原卷照片中；点开可放大核对，带图题的判定以原卷红笔批改与老师讲评为准。</p></div>' +
      '<div class="scan-grid">' + thumbs + '</div></section>';
  }
  var inserted = false;
  function patchCards(host) {
    var cards = host.querySelectorAll('.q-card');
    for (var i = 0; i < cards.length; i++) {
      var c = cards[i];
      if (c.querySelector('.q-scan-btn')) continue;
      var a = document.createElement('a');
      a.className = 'q-scan-btn';
      a.href = '#paper-pages';
      a.textContent = '查看原卷页图 · 核对本题图像';
      var target = c.querySelector('.q-foot') || c;
      target.appendChild(a);
    }
  }
  function enhance() {
    var host = document.getElementById('doc');
    if (!host) return;
    if (!inserted) {
      var p = currentPaper();
      if (p) {
        var html = deckHtml(p);
        if (html) {
          var wrap = document.createElement('div');
          wrap.innerHTML = html;
          var deck = wrap.firstElementChild;
          if (deck) { host.insertBefore(deck, host.firstChild); inserted = true; }
        }
      }
    }
    patchCards(host);
  }
  function start() {
    enhance();
    var host = document.getElementById('doc');
    if (host && window.MutationObserver) {
      new MutationObserver(function () { enhance(); }).observe(host, { childList: true, subtree: true });
    }
    var n = 0;
    var t = setInterval(function () { enhance(); if (++n > 30) clearInterval(t); }, 200);
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', start);
  else start();
})();
