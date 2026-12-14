/* =========================================================
   Astra Console — GPT-6.3 Astra 资料与实验台  v1.1.0
   纯原生 JS，零依赖；数据见 assets/data.js
   ========================================================= */
(() => {
  'use strict';
  const D = window.ASTRA_DATA;
  const $ = (s, r = document) => r.querySelector(s);
  const $$ = (s, r = document) => [...r.querySelectorAll(s)];
  const fmt = (n) => (n == null ? '—' : n.toLocaleString('en-US'));

  /* ---------------- 语言 ---------------- */
  let lang = localStorage.getItem('astra-lang') || 'zh';
  const pick = (zh, en) => (lang === 'en' ? en : zh);
  const HTML = (zh, en) => (lang === 'en' ? en : zh);

  const I18N = {
    'nav.overview': ['概览', 'Overview'],
    'nav.bench': ['基准', 'Benchmarks'],
    'nav.lab': ['实验台', 'Playground'],
    'nav.recipes': ['配方', 'Recipes'],
    'nav.migrate': ['迁移', 'Migration'],
    'nav.compare': ['模型', 'Models'],
    'nav.sources': ['来源', 'Sources'],
    'bench.csv': ['导出 CSV', 'Export CSV'],
    'compare.title': ['模型对比', 'Model comparison'],
    'compare.lede': ['按基准数据聚合出的模型档案：胜场（各基准最高分次数）、平均得分、平均单任务成本。', 'Model profiles derived from benchmark data: wins (times a model tops a benchmark), average score, average per-task cost.'],
    'compare.note': ['统计口径：只统计官方公布过数据的基准；平均成本为单任务成本的算术平均；胜场 = 该模型在某基准得分最高（并列最高均计入）。', 'Method: only benchmarks with published data; average cost is the arithmetic mean of per-task costs; wins = model ties for the best score on a benchmark (ties count for all).'],
    'compare.wins': ['胜场', 'Wins'],
    'compare.avgScore': ['平均得分', 'Avg score'],
    'compare.avgCost': ['平均成本', 'Avg cost'],
    'compare.best': ['最佳基准', 'Best benchmark'],
    'calc.title': ['按月成本估算', 'Monthly cost estimate'],
    'calc.calls': ['每天调用次数', 'Calls / day'],
    'calc.in': ['平均输入 tokens', 'Avg input tokens'],
    'calc.out': ['平均输出 tokens', 'Avg output tokens'],
    'calc.result': ['每月成本估算', 'Estimated monthly cost'],
    'panel.highlights': ['能力亮点', 'Highlights'],
    'panel.meta': ['规格与可用性', 'Specs & availability'],
    'panel.notice': ['引用提醒', 'Disclaimer'],
    'notice.body': ['本站为个人整理的非官方资料站，数据来自 OpenAI 官方发布页、ChatGPT Learn 与 AWS Bedrock 模型卡。模型能力与价格可能调整，请以官方为准。', 'Unofficial reference site. Data from the official OpenAI announcement, ChatGPT Learn, and the AWS Bedrock model card. Specs and pricing may change; refer to the official docs.'],
    'bench.title': ['基准对比', 'Benchmarks'],
    'bench.lede': ['每个任务同时给出得分与单任务成本。Astra 在多数基准中得分最高，且成本显著低于同代前沿模型。', 'Each task shows both score and per-task cost. Astra leads most benchmarks while costing far less than peers.'],
    'bench.sortScore': ['按得分排序', 'Sort by score'],
    'bench.sortCost': ['按成本排序', 'Sort by cost'],
    'lab.title': ['提示词实验台', 'Prompt playground'],
    'lab.lede': ['编写 system / user 提示词，估算 Token 与成本，导出可直接调用的请求代码。流式输出默认为<strong>本地模拟</strong>；需要真实调用时可展开下方「真实 API」。', 'Compose system / user prompts, estimate tokens and cost, export requests. Streaming output is a <strong>local mock</strong> by default; expand “Live API” to call a real endpoint.'],
    'lab.prompts': ['提示词', 'Prompts'],
    'lab.params': ['参数', 'Parameters'],
    'lab.persistent': ['persistent mode（持续模式）', 'persistent mode'],
    'lab.copy': ['复制代码', 'Copy code'],
    'lab.mock': ['模拟流式输出', 'Mock streaming'],
    'lab.liveTitle': ['连接真实 API（实验性 · 需自备 Key）', 'Live API (experimental · bring your own key)'],
    'lab.apiKeyLabel': ['API KEY（仅存于当前标签页 sessionStorage）', 'API KEY (kept in sessionStorage only)'],
    'lab.liveSend': ['发送请求（流式）', 'Send request (stream)'],
    'lab.liveNote': ['浏览器直连 api.openai.com 通常会被 CORS 拦截；可填写你自己的兼容代理地址。请求内容与 Key 只会发送到你填写的 endpoint。', 'Direct browser calls to api.openai.com are usually blocked by CORS; use a compatible proxy. The key and payload are only sent to the endpoint you provide.'],
    'lab.output': ['输出', 'Output'],
    'lab.mockBadge': ['本地演示 · 未调用 API', 'Local mock · no API call'],
    'recipes.title': ['实战配方', 'Recipes'],
    'recipes.lede': ['针对 Astra 的原生音视频、持续模式与智能体编程能力整理。点「载入实验台」即可带着模板去调参。', 'Prompt templates for Astra\'s native audio/video, persistent mode, and agentic coding. Click “Load into playground” to tune them.'],
    'migrate.title': ['迁移指南', 'Migration guide'],
    'migrate.lede': ['API 价格与 6.2 保持一致，主要变化在模型 ID、音视频输入、持续模式与速度。', 'Pricing is unchanged from 6.2; the main changes are model ID, audio/video inputs, persistent mode, and speed.'],
    'migrate.from': ['从', 'From'],
    'migrate.to': ['到', 'To'],
    'migrate.note': ['说明', 'Notes'],
    'migrate.checklist': ['迁移检查清单', 'Migration checklist'],
    'sources.title': ['来源与说明', 'Sources & notes'],
    'sources.lede': ['所有规格与基准数据来自以下公开来源；页面为静态快照，不实时更新。', 'All specs and benchmark numbers come from the public sources below. This page is a static snapshot.'],
    'sources.note': ['方法说明：基准条目与成本数字取自 OpenAI 官方发布页中的对比表；上下文窗口与最大输出取自 AWS Bedrock 模型卡；发布信息参考官方与公开报道。若与官方最新数据不一致，以官方为准。', 'Method: benchmark entries and cost figures come from the comparison table on OpenAI\'s announcement page; context window and max output from the AWS Bedrock model card. If anything differs from the official docs, the docs win.'],
    'foot.mid': ['非官方资料站 · 纯前端 · 静态数据', 'Unofficial · vanilla front-end · static data'],
  };

  function applyLang() {
    document.documentElement.lang = lang === 'en' ? 'en' : 'zh-CN';
    $$('[data-i18n]').forEach((el) => {
      const v = I18N[el.dataset.i18n];
      if (v) el.innerHTML = pick(v[0], v[1]);
    });
    $('#langBtn').textContent = lang === 'en' ? '中' : 'EN';
    renderOverview();
    renderBench();
    renderRecipes();
    renderCompare();
    renderMigrate();
    renderSources();
    initLabTexts();
    updateMockPlaceholder();
    if (document.querySelector('#calcResult')) updateCalc();
  }

  /* ---------------- 星空 ---------------- */
  function initStars() {
    const cv = $('#stars'); const ctx = cv.getContext('2d');
    let stars = [];
    const resize = () => {
      const dpr = Math.min(2, window.devicePixelRatio || 1);
      cv.width = innerWidth * dpr; cv.height = innerHeight * dpr;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      stars = Array.from({ length: 150 }, () => ({ x: Math.random() * innerWidth, y: Math.random() * innerHeight, r: Math.random() * 1.2 + 0.2, a: Math.random() * 0.6 + 0.15, sp: Math.random() * 0.4 + 0.1 }));
    };
    let t = 0;
    const draw = () => {
      t += 0.008; ctx.clearRect(0, 0, innerWidth, innerHeight);
      for (const s of stars) {
        const tw = s.a + Math.sin(t * s.sp * 6 + s.x) * 0.18;
        ctx.beginPath(); ctx.arc(s.x, s.y, s.r, 0, Math.PI * 2);
        ctx.fillStyle = 'rgba(200,214,255,' + Math.max(0.03, tw) + ')'; ctx.fill();
      }
      requestAnimationFrame(draw);
    };
    resize();
    if (!matchMedia('(prefers-reduced-motion: reduce)').matches) draw();
    addEventListener('resize', resize);
  }

  /* ---------------- 标签页 ---------------- */
  function initTabs() {
    const show = (name) => {
      $$('.tab-btn').forEach((b) => b.classList.toggle('is-active', b.dataset.tab === name));
      $$('.tab').forEach((t) => t.classList.toggle('is-active', t.id === 'tab-' + name));
      if (location.hash !== '#' + name) history.replaceState(null, '', '#' + name);
      scrollTo({ top: 0, behavior: 'smooth' });
    };
    $$('.tab-btn').forEach((b) => b.addEventListener('click', () => show(b.dataset.tab)));
    const initial = (location.hash || '#overview').slice(1);
    if ($('#tab-' + initial)) show(initial);
  }

  /* ---------------- 概览 ---------------- */
  function renderOverview() {
    const m = D.model;
    $('#heroTagline').textContent = p_tagline();
    const specs = [
      ['CONTEXT WINDOW', (m.contextWindow / 1e6).toFixed(2) + 'M', pick('tokens', 'tokens'), true],
      ['MAX OUTPUT', fmt(m.maxOutput), 'tokens', false],
      ['INPUT PRICE', '$' + m.pricing.input.toFixed(2), pick('/1M tokens', '/1M tokens'), false],
      ['CACHED INPUT', '$' + m.pricing.cachedInput.toFixed(2), '/1M tokens', false],
      ['OUTPUT PRICE', '$' + m.pricing.output.toFixed(0), '/1M tokens', false],
      ['SPEED', '+' + (m.speedGain * 100).toFixed(0) + '%', pick('vs 6.2', 'vs 6.2'), true],
    ];
    $('#specStrip').innerHTML = specs.map(([k, v, small, accent]) =>
      '<div class="spec' + (accent ? ' accent' : '') + '"><span class="k">' + k + '</span><span class="v">' + v + '<small>' + small + '</small></span></div>').join('');
    $('#highlights').innerHTML = m.highlights.map((h, i) =>
      '<div class="highlight"><h3><i>0' + (i + 1) + '</i>' + pick(h.title, h.titleEn) + '</h3><p>' + pick(h.text, h.textEn) + '</p></div>').join('');
    const rows = [
      [pick('发布', 'Released'), m.release + ' <span class="sub">' + pick('（Amazon Bedrock 模型卡标注）', '(per AWS Bedrock model card)') + '</span>'],
      [pick('能力', 'Capabilities'), pick('编码 · 视觉设计 · 硬件/实体工程 · 金融/法律/税务/数据分析', 'Coding · visual design · hardware/physical engineering · finance/law/tax/data analysis')],
      [pick('模态', 'Modalities'), pick('输入：', 'Input: ') + m.modalities.input.join(' / ') + '<br><span class="sub">' + pick('输出：', 'Output: ') + m.modalities.output.join(' / ') + '</span>'],
      [pick('接口', 'APIs'), m.endpoints.join(' · ')],
      [pick('可用渠道', 'Availability'), m.availability.join(' · ')],
    ];
    $('#metaList').innerHTML = rows.map(([k, v]) => '<div class="meta-row"><dt>' + k + '</dt><dd>' + v + '</dd></div>').join('');
  }
  function p_tagline() {
    const m = D.model;
    return pick(m.tagline, m.taglineEn) + (lang === 'en' ? '. ' : '。') + m.vendor + (lang === 'en' ? ' released on ' : ' 于 ') + m.release + (lang === 'en' ? ', API model id ' : ' 发布，API 模型名为 ') + m.apiId + (lang === 'en' ? '.' : '。');
  }

  /* ---------------- 基准 ---------------- */
  let benchSort = 'score';
  let benchCat = 'all';

  function renderBench() {
    const models = D.models;
    const cats = ['all', ...D.categories];
    const catLabel = (c) => {
      if (c === 'all') return pick('全部', 'All');
      const b = D.benchmarks.find((x) => x.category === c);
      return pick(c, b ? b.categoryEn : c);
    };
    $('#catChips').innerHTML = cats.map((c) =>
      '<button class="chip-btn' + (benchCat === c ? ' is-active' : '') + '" data-cat="' + c + '">' + catLabel(c) + '</button>').join('');

    $('#benchHead').innerHTML = '<th>' + pick('基准 · 类别', 'Benchmark · Category') + '</th>' +
      models.map((m) => '<th class="' + (m.key === 'astra' ? 'cell-astra' : '') + '">' + m.label + '</th>').join('');

    let rows = D.benchmarks.filter((b) => benchCat === 'all' || b.category === benchCat);
    rows = [...rows].sort((a, b) => {
      if (benchSort === 'cost') {
        const ca = a.results.astra.cost, cb = b.results.astra.cost;
        return (ca == null ? 1e9 : ca) - (cb == null ? 1e9 : cb);
      }
      return (b.results.astra.score || 0) - (a.results.astra.score || 0);
    });

    $('#benchBody').innerHTML = rows.map((b) => {
      const scores = models.map((m) => (b.results[m.key] ? b.results[m.key].score : null));
      const maxScore = Math.max(...scores.filter((s) => s != null));
      const bestKey = models[scores.indexOf(maxScore)].key;
      const cells = models.map((m) => {
        const r = b.results[m.key];
        if (!r) return '<td><span class="cost">—</span></td>';
        const isBest = m.key === bestKey && r.score === maxScore;
        const width = Math.max(2, (r.score / maxScore) * 100);
        const unit = b.scoreUnit || '';
        return '<td class="score-cell' + (m.key === 'astra' ? ' cell-astra' : '') + (isBest ? ' best' : '') + '">' +
          '<div class="score-top"><span>' + (unit === '%' ? r.score.toFixed(1) + '%' : r.score.toFixed(1)) + '</span></div>' +
          '<div class="score-bar"><span style="width:' + width + '%"></span></div>' +
          '<div class="cost' + (r.cost != null && r.cost <= 6 ? ' low' : '') + '">' +
          (r.cost != null ? '$' + r.cost.toFixed(2) + pick('/任务', '/task') : pick('成本未公布', 'n/a')) + '</div></td>';
      }).join('');
      return '<tr><td><span class="bench-name">' + b.name + '</span><span class="bench-cat">' + pick(b.category, b.categoryEn) + '</span></td>' + cells + '</tr>';
    }).join('');

    $('#benchNote').textContent = pick(
      benchSort === 'score' ? '按 Astra 得分降序' : '按 Astra 单任务成本升序',
      benchSort === 'score' ? 'Sorted by Astra score (desc)' : 'Sorted by Astra per-task cost (asc)'
    ) + (benchCat !== 'all' ? ' · ' + pick('已筛选', 'filtered') : '');

    $('#benchLegend').textContent = pick(
      '★ = 该基准最高分；$ = 单任务成本；青色成本 = ≤ $6/任务。数据来自 OpenAI 官方发布页对比表。',
      '★ = best score on that benchmark; $ = per-task cost; cyan = ≤ $6/task. Source: OpenAI announcement comparison table.'
    );
    // 同步筛选/排序到 URL，便于分享
    try {
      const u = new URLSearchParams(location.search);
      if (benchCat === 'all') u.delete('cat'); else u.set('cat', benchCat);
      if (benchSort === 'score') u.delete('sort'); else u.set('sort', benchSort);
      if (u.get('lang')) { /* keep */ } else { u.delete('lang'); }
      const qs = u.toString();
      history.replaceState(null, '', location.pathname + (qs ? '?' + qs : '') + location.hash);
    } catch {}
    renderCharts(rows);
  }

  function renderCharts(rows) {
    const models = D.models;
    const astra = models.find((m) => m.key === 'astra');
    const maxScore = 100;
    const rowsData = rows.map((b) => {
      const astraScore = b.results.astra.score;
      const others = models.filter((m) => m.key !== 'astra')
        .map((m) => ({ label: m.label, score: b.results[m.key] ? b.results[m.key].score : 0 }))
        .sort((a, b2) => b2.score - a.score);
      return { name: b.name, astra: astraScore, other: others[0].score, otherLabel: others[0].label };
    });

    const rowH = 34, top = 26, left = 190, W = 600, H = top + Math.max(1, rowsData.length) * rowH + 26;
    let svg1 = '<svg viewBox="0 0 ' + W + ' ' + H + '" role="img" aria-label="Astra vs best competitor">';
    for (let g = 0; g <= 100; g += 25) {
      const x = left + (g / maxScore) * (W - left - 20);
      svg1 += '<line class="axis" x1="' + x + '" y1="' + top + '" x2="' + x + '" y2="' + (H - 20) + '"/>';
      svg1 += '<text class="axis-label" x="' + x + '" y="' + (H - 6) + '" text-anchor="middle">' + g + '</text>';
    }
    rowsData.forEach((r, i) => {
      const y = top + i * rowH;
      const barW = W - left - 20;
      const wA = Math.max(2, (r.astra / maxScore) * barW);
      const wO = Math.max(2, (r.other / maxScore) * barW);
      svg1 += '<text class="axis-label" x="' + (left - 10) + '" y="' + (y + 13) + '" text-anchor="end">' + r.name.slice(0, 22) + '</text>';
      svg1 += '<rect x="' + left + '" y="' + (y + 1) + '" width="' + wO + '" height="11" fill="rgba(95,216,255,.28)"/>';
      svg1 += '<rect x="' + left + '" y="' + (y + 14) + '" width="' + wA + '" height="11" fill="' + astra.color + '"/>';
      svg1 += '<text class="axis-label" x="' + (left + wA + 6) + '" y="' + (y + 23) + '">' + r.astra.toFixed(1) + '</text>';
    });
    svg1 += '</svg>';

    const pts = [];
    rows.forEach((b) => models.forEach((m) => {
      const r = b.results[m.key];
      if (r && r.cost != null) pts.push({ x: r.cost, y: r.score, key: m.key, color: m.color });
    }));
    const maxX = Math.max(10, Math.ceil(Math.max(...pts.map((p) => p.x), 1) / 10) * 10);
    const W2 = 600, H2 = 340, padL = 44, padR = 18, padT = 20, padB = 34;
    const px = (x) => padL + (x / maxX) * (W2 - padL - padR);
    const py = (y) => H2 - padB - (y / 100) * (H2 - padT - padB);
    let svg2 = '<svg viewBox="0 0 ' + W2 + ' ' + H2 + '" role="img" aria-label="cost vs score">';
    for (let g = 0; g <= 100; g += 25) {
      svg2 += '<line class="axis" x1="' + padL + '" y1="' + py(g) + '" x2="' + (W2 - padR) + '" y2="' + py(g) + '"/>';
      svg2 += '<text class="axis-label" x="' + (padL - 8) + '" y="' + (py(g) + 3) + '" text-anchor="end">' + g + '</text>';
    }
    for (let x = 0; x <= maxX; x += maxX / 4) {
      svg2 += '<line class="axis" x1="' + px(x) + '" y1="' + padT + '" x2="' + px(x) + '" y2="' + (H2 - padB) + '"/>';
      svg2 += '<text class="axis-label" x="' + px(x) + '" y="' + (H2 - padB + 16) + '" text-anchor="middle">$' + Math.round(x) + '</text>';
    }
    svg2 += '<text class="axis-label" x="' + (W2 / 2) + '" y="' + (H2 - 4) + '" text-anchor="middle">' + pick('单任务成本（美元）', 'Cost per task (USD)') + '</text>';
    pts.forEach((p) => {
      const r = p.key === 'astra' ? 4.6 : 3;
      svg2 += '<circle cx="' + px(p.x) + '" cy="' + py(p.y) + '" r="' + r + '" fill="' + p.color + '" opacity="' + (p.key === 'astra' ? 0.95 : 0.55) + '"/>';
      if (p.key === 'astra') svg2 += '<circle cx="' + px(p.x) + '" cy="' + py(p.y) + '" r="7" fill="none" stroke="' + p.color + '" opacity="0.35"/>';
    });
    svg2 += '</svg>';

    const legend1 = '<p class="chart-legend"><span style="color:' + astra.color + '">■</span> GPT-6.3 Astra　<span style="color:#5fd8ff">■</span> ' + pick('该基准最强竞品', 'Best competitor') + '</p>';
    const legend2 = '<p class="chart-legend">' + models.map((m) => '<span style="color:' + m.color + '">●</span> ' + m.label).join('　') + '</p>';
    $('#charts').innerHTML =
      '<div class="chart-box"><h3>' + pick('得分对比', 'Score comparison') + '</h3><p>' + pick('Astra vs 该基准最强竞品（满分 100）', 'Astra vs the best competitor per benchmark (max 100)') + '</p>' + svg1 + legend1 + '</div>' +
      '<div class="chart-box"><h3>' + pick('成本 × 得分', 'Cost × score') + '</h3><p>' + pick('越靠左上越"高性价比"：同一基准里 Astra 的点通常更靠左', 'Top-left is best value: Astra points usually sit further left') + '</p>' + svg2 + legend2 + '</div>';
  }

  /* ---------------- 模型对比（由基准聚合） ---------------- */
  function renderCompare() {
    const models = D.models;
    const stats = models.map((m) => {
      const rows = D.benchmarks
        .map((b) => ({ b, r: b.results[m.key] }))
        .filter((x) => x.r);
      const scores = rows.map((x) => x.r.score);
      const costs = rows.map((x) => x.r.cost).filter((c) => c != null);
      let wins = 0;
      D.benchmarks.forEach((b) => {
        const vals = models.map((mm) => (b.results[mm.key] ? b.results[mm.key].score : null)).filter((v) => v != null);
        const max = Math.max(...vals);
        if (b.results[m.key] && b.results[m.key].score === max) wins++;
      });
      const best = rows.slice().sort((a, b2) => b2.r.score - a.r.score)[0];
      return {
        model: m,
        wins,
        avgScore: scores.reduce((a, b2) => a + b2, 0) / (scores.length || 1),
        avgCost: costs.length ? costs.reduce((a, b2) => a + b2, 0) / costs.length : null,
        best: best ? best.b : null,
        n: rows.length,
      };
    }).sort((a, b2) => b2.wins - a.wins || b2.avgScore - a.avgScore);

    $('#compareGrid').innerHTML = stats.map((s) => {
      const m = s.model;
      return '<div class="panel compare-card" style="--mc:' + m.color + '" data-model="' + m.key + '">' +
        '<div class="cmp-head"><span class="cmp-dot"></span><h3>' + m.label + '</h3><span class="cmp-vendor">' + pick(m.note, m.noteEn) + '</span></div>' +
        '<div class="cmp-stats">' +
          '<div><b>' + s.wins + '</b><span>' + pick('胜场', 'Wins') + '</span></div>' +
          '<div><b>' + s.avgScore.toFixed(1) + '</b><span>' + pick('平均得分', 'Avg score') + '</span></div>' +
          '<div><b>' + (s.avgCost == null ? '—' : '$' + s.avgCost.toFixed(2)) + '</b><span>' + pick('平均成本', 'Avg cost') + '</span></div>' +
        '</div>' +
        '<div class="cmp-bar"><span style="width:' + Math.min(100, s.avgScore) + '%"></span></div>' +
        '<p class="cmp-note">' + pick('统计基准数：', 'Benchmarks counted: ') + s.n +
        (s.best ? ' · ' + pick('最佳：', 'Best: ') + s.best.name + '（' + s.best.results[m.key].score.toFixed(1) + '）' : '') + '</p>' +
        '</div>';
    }).join('');
  }

  /* ---------------- CSV 导出 ---------------- */
  function exportCSV() {
    let rows = D.benchmarks.filter((b) => benchCat === 'all' || b.category === benchCat);
    rows = [...rows].sort((a, b) => benchSort === 'cost'
      ? ((a.results.astra.cost ?? 1e9) - (b.results.astra.cost ?? 1e9))
      : (b.results.astra.score || 0) - (a.results.astra.score || 0));
    const lines = [['benchmark', 'category', 'model', 'score', 'cost_usd_per_task'].join(',')];
    rows.forEach((b) => D.models.forEach((m) => {
      const r = b.results[m.key];
      if (!r) return;
      lines.push([JSON.stringify(b.name), JSON.stringify(b.categoryEn), JSON.stringify(m.label), r.score, r.cost ?? ''].join(','));
    }));
    const blob = new Blob([lines.join('\n')], { type: 'text/csv;charset=utf-8' });
    const a = document.createElement('a');
    a.href = URL.createObjectURL(blob);
    a.download = 'astra-benchmarks-' + (benchCat === 'all' ? 'all' : benchCat) + '.csv';
    a.click();
    setTimeout(() => URL.revokeObjectURL(a.href), 3000);
  }

  /* ---------------- 按月成本估算 ---------------- */
  function updateCalc() {
    const m = D.model;
    const calls = parseInt($('#calcCalls').value, 10);
    const inTok = parseInt($('#calcIn').value, 10);
    const outTok = parseInt($('#calcOut').value, 10);
    $('#calcCallsOut').textContent = calls.toLocaleString('en-US');
    $('#calcInOut').textContent = inTok.toLocaleString('en-US');
    $('#calcOutOut').textContent = outTok.toLocaleString('en-US');
    const monthlyTokensIn = calls * 30 * inTok;
    const monthlyTokensOut = calls * 30 * outTok;
    const cost = (monthlyTokensIn / 1e6) * m.pricing.input + (monthlyTokensOut / 1e6) * m.pricing.output;
    $('#calcResult').textContent = pick(
      '约 ' + calls.toLocaleString() + ' 次/天 × 30 天：输入 ' + (monthlyTokensIn / 1e6).toFixed(2) + 'M tokens，输出 ' + (monthlyTokensOut / 1e6).toFixed(2) + 'M tokens → 每月约 $' + cost.toFixed(2),
      calls.toLocaleString() + ' calls/day × 30 days: ' + (monthlyTokensIn / 1e6).toFixed(2) + 'M input, ' + (monthlyTokensOut / 1e6).toFixed(2) + 'M output → about $' + cost.toFixed(2) + ' / month'
    );
  }

  /* ---------------- 实验台 ---------------- */
  const labState = { system: '', user: '', temperature: 1.0, maxTokens: 8000, effort: 'medium', persistent: false, format: 'json' };
  let typing = false;

  function estimateTokens(text) {
    if (!text) return 0;
    const cjk = (text.match(/[\u4e00-\u9fff\u3400-\u4dbf]/g) || []).length;
    const latin = (text.match(/[A-Za-z0-9]+/g) || []).length;
    const misc = (text.match(/[^\sA-Za-z0-9\u4e00-\u9fff]/g) || []).length;
    return Math.ceil(cjk * 1.0 + latin * 1.3 + misc * 0.4);
  }

  function labPayload(stream) {
    const m = D.model;
    const p = {
      model: m.apiId,
      input: [
        { role: 'system', content: [{ type: 'input_text', text: labState.system }] },
        { role: 'user', content: [{ type: 'input_text', text: labState.user }] },
      ],
      temperature: labState.temperature,
      max_output_tokens: labState.maxTokens,
      reasoning: { effort: labState.effort },
    };
    if (stream) p.stream = true;
    if (labState.persistent) { p.mode = 'persistent'; p._note = 'persistent parameter name per official docs'; }
    return p;
  }

  function labCode() {
    const m = D.model;
    if (labState.format === 'python') {
      return [
        'from openai import OpenAI', '', 'client = OpenAI()', '',
        'resp = client.responses.create(',
        '    model=' + JSON.stringify(m.apiId) + ',',
        '    input=[',
        '        {"role": "system", "content": ' + JSON.stringify(labState.system || '') + '},',
        '        {"role": "user", "content": ' + JSON.stringify(labState.user || '') + '},',
        '    ],',
        '    temperature=' + labState.temperature + ',',
        '    max_output_tokens=' + labState.maxTokens + ',',
        '    reasoning={"effort": ' + JSON.stringify(labState.effort) + '},',
        labState.persistent ? '    # persistent mode: enable per official docs (Codex / Responses API)' : '    # persistent mode not enabled',
        ')', 'print(resp.output_text)',
      ].join('\n');
    }
    if (labState.format === 'curl') {
      return ['curl https://api.openai.com/v1/responses \\',
        '  -H "Authorization: Bearer $OPENAI_API_KEY" \\',
        '  -H "Content-Type: application/json" \\',
        '  -d ' + JSON.stringify(JSON.stringify(labPayload(false), null, 2)) + ' | jq .'].join('\n');
    }
    return JSON.stringify(labPayload(false), null, 2);
  }

  function updateUsage() {
    const m = D.model;
    const sysTok = estimateTokens(labState.system), userTok = estimateTokens(labState.user);
    const inTok = sysTok + userTok;
    const inCost = (inTok / 1e6) * m.pricing.input;
    const outCost = (labState.maxTokens / 1e6) * m.pricing.output;
    const fmt$ = (v) => '$' + (v < 0.01 ? v.toFixed(4) : v.toFixed(3));
    $('#usage').innerHTML = pick(
      '输入 Token ≈ <b>' + fmt(inTok) + '</b>（system ' + fmt(sysTok) + ' + user ' + fmt(userTok) + '）　输出上限 <b>' + fmt(labState.maxTokens) + '</b><br>输入成本 ≈ <b>' + fmt$(inCost) + '</b>　输出成本上限 ≈ <b>' + fmt$(outCost) + '</b>　<span class="cost-line">合计上限 ≈ ' + fmt$(total()) + '</span>（按 $8 / $40 每百万 Token 估算）',
      'Input tokens ≈ <b>' + fmt(inTok) + '</b> (system ' + fmt(sysTok) + ' + user ' + fmt(userTok) + ')　Output cap <b>' + fmt(labState.maxTokens) + '</b><br>Input cost ≈ <b>' + fmt$(inCost) + '</b>　Output cost cap ≈ <b>' + fmt$(outCost) + '</b>　<span class="cost-line">Total cap ≈ ' + fmt$(total()) + '</span> (at $8 / $40 per 1M tokens)'
    );
    $('#codeOut').textContent = labCode();
    function total() { return inCost + outCost; }
  }

  function updateMockPlaceholder() {
    const out = $('#mockOut');
    if (!typing && (out.dataset.state !== 'live')) {
      out.textContent = pick('点击「模拟流式输出」查看交互演示。', 'Click “Mock streaming” for a local demo.');
    }
  }

  function initLabTexts() {
    const def = D.recipes[0];
    if (!labState.system && !labState.user) {
      labState.system = def.system; labState.user = def.user;
      $('#sysPrompt').value = def.system; $('#userPrompt').value = def.user;
    }
    $('#labRecipes').innerHTML = D.recipes.map((r) =>
      '<button class="tag-btn" data-recipe="' + r.id + '">' + pick(r.title, r.titleEn) + '</button>').join('');
    updateUsage();
  }

  function initLab() {
    const sysEl = $('#sysPrompt'), userEl = $('#userPrompt');
    sysEl.addEventListener('input', () => { labState.system = sysEl.value; updateUsage(); });
    userEl.addEventListener('input', () => { labState.user = userEl.value; updateUsage(); });
    $('#labRecipes').addEventListener('click', (e) => {
      const btn = e.target.closest('[data-recipe]');
      if (!btn) return;
      const r = D.recipes.find((x) => x.id === btn.dataset.recipe);
      if (!r) return;
      labState.system = r.system; labState.user = r.user;
      sysEl.value = r.system; userEl.value = r.user;
      updateUsage();
    });
    $('#temp').addEventListener('input', (e) => {
      labState.temperature = parseFloat(e.target.value);
      $('#tempOut').textContent = labState.temperature.toFixed(1);
      updateUsage();
    });
    $('#maxTok').addEventListener('input', (e) => {
      labState.maxTokens = parseInt(e.target.value, 10);
      $('#maxTokOut').textContent = labState.maxTokens.toLocaleString('en-US');
      updateUsage();
    });
    $('#effort').addEventListener('change', (e) => { labState.effort = e.target.value; updateUsage(); });
    $('#persistent').addEventListener('change', (e) => { labState.persistent = e.target.checked; updateUsage(); });
    $$('.seg-btn[data-format]').forEach((btn) => btn.addEventListener('click', () => {
      $$('.seg-btn[data-format]').forEach((b) => b.classList.remove('is-active'));
      btn.classList.add('is-active'); labState.format = btn.dataset.format; updateUsage();
    }));
    $('#copyBtn').addEventListener('click', async () => {
      try { await navigator.clipboard.writeText(labCode()); $('#copyBtn').textContent = pick('已复制 ✓', 'Copied ✓'); }
      catch { $('#copyBtn').textContent = pick('复制失败', 'Copy failed'); }
      setTimeout(() => { $('#copyBtn').textContent = pick('复制代码', 'Copy code'); }, 1500);
    });
    $('#mockBtn').addEventListener('click', () => {
      if (typing) return;
      typing = true;
      $('#mockBadge').textContent = pick('本地演示 · 未调用 API', 'Local mock · no API call');
      const out = $('#mockOut'); out.dataset.state = 'mock'; out.textContent = '';
      const text = pick(D.mockReply, D.mockReplyEn);
      let i = 0;
      const tick = () => {
        out.textContent = text.slice(0, i);
        i += Math.max(1, Math.round(2 + Math.random() * 3));
        if (i <= text.length) setTimeout(tick, 16);
        else { out.textContent = text; typing = false; }
      };
      tick();
    });
    initLive();
    initLabTexts();
    updateMockPlaceholder();
  }

  /* ---------------- 真实 API（实验） ---------------- */
  function initLive() {
    const endpointEl = $('#apiEndpoint'), keyEl = $('#apiKey'), btn = $('#liveBtn'), status = $('#liveStatus'), out = $('#mockOut');
    keyEl.value = sessionStorage.getItem('astra-key') || '';
    keyEl.addEventListener('change', () => sessionStorage.setItem('astra-key', keyEl.value));
    btn.addEventListener('click', async () => {
      const key = keyEl.value.trim();
      const endpoint = endpointEl.value.trim();
      status.textContent = '';
      if (!key) { status.textContent = pick('请填写 API Key', 'API key required'); return; }
      if (!/^https?:\/\//.test(endpoint)) { status.textContent = pick('Endpoint 需要 http(s) 地址', 'Endpoint must be http(s)'); return; }
      typing = false;
      out.dataset.state = 'live';
      out.textContent = '';
      $('#mockBadge').textContent = pick('真实调用 · LIVE', 'LIVE API');
      status.textContent = pick('请求中…', 'Requesting…');
      try {
        const res = await fetch(endpoint, {
          method: 'POST',
          headers: { 'Content-Type': 'application/json', 'Authorization': 'Bearer ' + key },
          body: JSON.stringify(labPayload(true)),
        });
        if (!res.ok) {
          out.textContent = 'HTTP ' + res.status + '\n' + (await res.text()).slice(0, 3000);
          status.textContent = pick('请求失败', 'Failed');
          return;
        }
        if (res.body && res.body.getReader) {
          const reader = res.body.getReader();
          const dec = new TextDecoder();
          let buf = '';
          for (;;) {
            const { done, value } = await reader.read();
            if (done) break;
            buf += dec.decode(value, { stream: true });
            const parts = buf.split('\n');
            buf = parts.pop();
            for (const line of parts) {
              const s = line.trim();
              if (!s.startsWith('data:')) continue;
              const data = s.slice(5).trim();
              if (data === '[DONE]') continue;
              try {
                const j = JSON.parse(data);
                const t = j.delta || (j.choices && j.choices[0] && j.choices[0].delta && j.choices[0].delta.content) || (j.output_text) || '';
                if (t) out.textContent += t;
              } catch {}
            }
          }
          status.textContent = pick('完成', 'Done');
        } else {
          const j = await res.json();
          out.textContent = j.output_text || JSON.stringify(j, null, 2).slice(0, 4000);
          status.textContent = pick('完成', 'Done');
        }
      } catch (err) {
        out.textContent = String(err) + '\n\n' + pick('提示：浏览器直连可能被 CORS 拦截，请改用兼容代理地址。', 'Hint: browser calls may be blocked by CORS; use a compatible proxy.');
        status.textContent = pick('失败', 'Failed');
      }
    });
  }

  /* ---------------- 配方 ---------------- */
  function renderRecipes() {
    $('#recipeGrid').innerHTML = D.recipes.map((r) =>
      '<div class="panel recipe">' +
        '<span class="recipe-tag">' + pick(r.tag, r.tagEn) + '</span>' +
        '<h3>' + pick(r.title, r.titleEn) + '</h3>' +
        '<p>' + pick(r.user.split('\\n')[0] || '', '(prompt body stays in Chinese)') + '</p>' +
        '<pre>' + r.user.replace(/\\n/g, '\n') + '</pre>' +
        '<button class="btn ghost" data-load="' + r.id + '">' + pick('载入实验台 →', 'Load into playground →') + '</button>' +
      '</div>').join('');
    $('#recipeGrid').onclick = (e) => {
      const btn = e.target.closest('[data-load]');
      if (!btn) return;
      const r = D.recipes.find((x) => x.id === btn.dataset.load);
      if (!r) return;
      $('#sysPrompt').value = r.system; $('#userPrompt').value = r.user;
      labState.system = r.system; labState.user = r.user;
      location.hash = '#lab';
      $$('.tab-btn').forEach((b) => b.classList.toggle('is-active', b.dataset.tab === 'lab'));
      $$('.tab').forEach((t) => t.classList.toggle('is-active', t.id === 'tab-lab'));
      updateUsage();
    };
  }

  /* ---------------- 迁移 ---------------- */
  function renderMigrate() {
    $('#migrateBody').innerHTML = D.migration.map((m) =>
      '<tr><td><code>' + m.from + '</code></td><td><code>' + m.to + '</code></td><td>' + pick(m.note, m.noteEn) + '</td></tr>').join('');
    const checklist = lang === 'en' ? [
      'Change the model id from gpt-6.2-astra to gpt-6.3-astra (pricing unchanged).',
      'Check whether you need audio / video inputs: supported in the Responses and Agents APIs.',
      'For long tasks, enable persistent mode in Codex or per the official API docs.',
      'Confirm usage limits: Plus / Pro / Business get 3× GPT-6.2 Astra.',
      'Regression-test coding and front-end generation (official: ~4/5 preferred over 6.2 on 855 website prompts).',
      'Watch per-task cost: official benchmarks show lower cost than peers on most tasks.',
    ] : [
      '把请求里的模型 ID 从 gpt-6.2-astra 改为 gpt-6.3-astra（价格保持不变）',
      '检查是否有音频 / 视频输入需求：Responses API 与 Agents API 已支持',
      '长任务可在 Codex 设置中开启 persistent mode，或按官方文档在 API 中启用',
      '确认用量配额：Plus / Pro / Business 用户额度提升到 6.2 的 3 倍',
      '回归测试：重点验证编程任务与前端生成质量（官方称 855 条网站提示词中约 4/5 更优）',
      '监控单任务成本：官方基准显示大部分任务成本低于同类前沿模型',
    ];
    $('#migrateChecklist').innerHTML = checklist.map((c) => '<li>' + c + '</li>').join('');
  }

  /* ---------------- 来源 ---------------- */
  function renderSources() {
    $('#sourceList').innerHTML = D.sources.map((s) =>
      '<li><a href="' + s.url + '" target="_blank" rel="noopener">' + s.label + '</a><span>' + s.url + '</span></li>').join('');
  }

  /* ---------------- 自检 ---------------- */
  function runTests() {
    const out = $('#test-output');
    try {
      const checks = {
        data: !!D && !!D.model && D.benchmarks.length === 8 && D.models.length === 4,
        benchRows: document.querySelectorAll('#benchBody tr').length === D.benchmarks.filter((b) => benchCat === 'all' || b.category === benchCat).length,
        charts: document.querySelectorAll('#charts svg').length === 2,
        catChips: document.querySelectorAll('#catChips .chip-btn').length === D.categories.length + 1,
        specStrip: document.querySelectorAll('#specStrip .spec').length === 6,
        highlights: document.querySelectorAll('#highlights .highlight').length === D.model.highlights.length,
        recipes: document.querySelectorAll('#recipeGrid .recipe').length === D.recipes.length,
        migrateRows: document.querySelectorAll('#migrateBody tr').length === D.migration.length,
        sources: document.querySelectorAll('#sourceList li').length === D.sources.length,
        tokenEstimate: estimateTokens('hello 世界') > 0 && estimateTokens('') === 0,
        code: (document.querySelector('#codeOut').textContent || '').includes('gpt-6.3-astra'),
        usage: (document.querySelector('#usage').textContent || '').toLowerCase().includes('token'),
        live: !!document.querySelector('#liveBox') && !!document.querySelector('#apiEndpoint'),
        langToggle: !!document.querySelector('#langBtn'),
        compareCards: document.querySelectorAll('#compareGrid .compare-card').length === 4,
        csvBtn: !!document.querySelector('#csvBtn'),
        calc: !!document.querySelector('#calcResult') && (document.querySelector('#calcResult').textContent || '').length > 0,
      };
      const ok = Object.values(checks).every(Boolean);
      out.hidden = false;
      out.textContent = JSON.stringify({ ok, checks, version: D.version, bench: D.benchmarks.length, cats: D.categories.length });
    } catch (e) {
      out.hidden = false;
      out.textContent = JSON.stringify({ ok: false, error: String(e) });
    }
  }

  /* ---------------- 启动 ---------------- */
  function init() {
    const params = new URLSearchParams(location.search);
    const qLang = params.get('lang');
    if (qLang === 'en' || qLang === 'zh') {
      lang = qLang;
      localStorage.setItem('astra-lang', lang);
    }
    const qCat = params.get('cat');
    if (qCat && D.categories.includes(qCat)) benchCat = qCat;
    if (params.get('sort') === 'cost') benchSort = 'cost';
    initStars();
    initTabs();
    initLab();
    $('#langBtn').addEventListener('click', () => {
      lang = lang === 'zh' ? 'en' : 'zh';
      localStorage.setItem('astra-lang', lang);
      applyLang();
    });
    $$('.seg-btn[data-sort]').forEach((btn) => btn.addEventListener('click', () => {
      $$('.seg-btn[data-sort]').forEach((b) => b.classList.remove('is-active'));
      btn.classList.add('is-active');
      benchSort = btn.dataset.sort;
      renderBench();
    }));
    $('#catChips').addEventListener('click', (e) => {
      const btn = e.target.closest('[data-cat]');
      if (!btn) return;
      benchCat = btn.dataset.cat;
      renderBench();
    });
    const csvBtn = $('#csvBtn');
    if (csvBtn) csvBtn.addEventListener('click', exportCSV);
    ['calcCalls', 'calcIn', 'calcOut'].forEach((id) => {
      const el = $('#' + id);
      if (el) el.addEventListener('input', updateCalc);
    });
    updateCalc();
    applyLang();
    if (/[?&]test=1/.test(location.search)) runTests();
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', init);
  else init();
})();
