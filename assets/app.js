/* =========================================================
   Astra Console — GPT-6.3 Astra 资料与实验台
   纯原生 JS，零依赖；数据见 assets/data.js
   ========================================================= */
(() => {
  'use strict';
  const D = window.ASTRA_DATA;
  const $ = (s, r = document) => r.querySelector(s);
  const $$ = (s, r = document) => [...r.querySelectorAll(s)];
  const fmt = (n) => (n == null ? '—' : n.toLocaleString('en-US'));
  const pct = (n) => (n == null ? '—' : n.toFixed(1) + '%');

  /* ---------------- 星空背景 ---------------- */
  function initStars() {
    const cv = $('#stars');
    const ctx = cv.getContext('2d');
    let stars = [];
    const resize = () => {
      const dpr = Math.min(2, window.devicePixelRatio || 1);
      cv.width = innerWidth * dpr; cv.height = innerHeight * dpr;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      stars = Array.from({ length: 150 }, () => ({
        x: Math.random() * innerWidth,
        y: Math.random() * innerHeight,
        r: Math.random() * 1.2 + 0.2,
        a: Math.random() * 0.6 + 0.15,
        sp: Math.random() * 0.4 + 0.1,
      }));
    };
    let t = 0;
    const draw = () => {
      t += 0.008;
      ctx.clearRect(0, 0, innerWidth, innerHeight);
      for (const s of stars) {
        const tw = s.a + Math.sin(t * s.sp * 6 + s.x) * 0.18;
        ctx.beginPath();
        ctx.arc(s.x, s.y, s.r, 0, Math.PI * 2);
        ctx.fillStyle = 'rgba(200,214,255,' + Math.max(0.03, tw) + ')';
        ctx.fill();
      }
      requestAnimationFrame(draw);
    };
    resize();
    if (!window.matchMedia('(prefers-reduced-motion: reduce)').matches) draw();
    addEventListener('resize', resize);
  }

  /* ---------------- Tab 路由 ---------------- */
  function initTabs() {
    const show = (name) => {
      $$('.tab-btn').forEach((b) => b.classList.toggle('is-active', b.dataset.tab === name));
      $$('.tab').forEach((t) => t.classList.toggle('is-active', t.id === 'tab-' + name));
      if (location.hash !== '#' + name) history.replaceState(null, '', '#' + name);
      window.scrollTo({ top: 0, behavior: 'smooth' });
    };
    $$('.tab-btn').forEach((b) => b.addEventListener('click', () => show(b.dataset.tab)));
    const initial = (location.hash || '#overview').slice(1);
    if ($('#tab-' + initial)) show(initial);
  }

  /* ---------------- 概览 ---------------- */
  function renderOverview() {
    const m = D.model;
    $('#heroTagline').textContent = m.tagline + '。' + m.vendor + ' 于 ' + m.release + ' 发布，API 模型名为 ' + m.apiId + '。';

    const specs = [
      { k: 'CONTEXT WINDOW', v: (m.contextWindow / 1e6).toFixed(2) + 'M', small: 'tokens', accent: true },
      { k: 'MAX OUTPUT', v: fmt(m.maxOutput), small: 'tokens', accent: false },
      { k: 'INPUT PRICE', v: '$' + m.pricing.input.toFixed(2), small: '/1M tokens', accent: false },
      { k: 'CACHED INPUT', v: '$' + m.pricing.cachedInput.toFixed(2), small: '/1M tokens', accent: false },
      { k: 'OUTPUT PRICE', v: '$' + m.pricing.output.toFixed(0), small: '/1M tokens', accent: false },
      { k: 'SPEED', v: '+' + (m.speedGain * 100).toFixed(0) + '%', small: 'vs 6.2', accent: true },
    ];
    $('#specStrip').innerHTML = specs.map((s) =>
      '<div class="spec' + (s.accent ? ' accent' : '') + '"><span class="k">' + s.k +
      '</span><span class="v">' + s.v + '<small>' + s.small + '</small></span></div>'
    ).join('');

    $('#highlights').innerHTML = m.highlights.map((h, i) =>
      '<div class="highlight"><h3><i>0' + (i + 1) + '</i>' + h.title + '</h3><p>' + h.text + '</p></div>'
    ).join('');

    const rows = [
      ['发布', m.release + ' <span class="sub">（Amazon Bedrock 模型卡标注）</span>'],
      ['能力', '编码 · 视觉设计 · 硬件/实体工程 · 金融/法律/税务/数据分析'],
      ['模态', '输入：' + m.modalities.input.join(' / ') + '<br><span class="sub">输出：' + m.modalities.output.join(' / ') + '</span>'],
      ['接口', m.endpoints.join(' · ')],
      ['可用渠道', m.availability.join(' · ')],
    ];
    $('#metaList').innerHTML = rows.map(([k, v]) =>
      '<div class="meta-row"><dt>' + k + '</dt><dd>' + v + '</dd></div>'
    ).join('');
  }

  /* ---------------- 基准 ---------------- */
  let benchSort = 'score';

  function renderBench() {
    const models = D.models;
    $('#benchHead').innerHTML = '<th>基准 · 类别</th>' +
      models.map((m) => '<th class="' + (m.key === 'astra' ? 'cell-astra' : '') + '">' + m.label + '</th>').join('');

    const rows = D.benchmarks.map((b) => {
      const scores = models.map((m) => (b.results[m.key] ? b.results[m.key].score : null));
      const maxScore = Math.max(...scores.filter((s) => s != null));
      const bestModel = models[scores.indexOf(maxScore)];
      const cells = models.map((m) => {
        const r = b.results[m.key];
        if (!r) return '<td class="cell-astra"><span class="cost">—</span></td>';
        const isBest = r.score === maxScore && m.key === bestModel.key;
        const width = Math.max(2, (r.score / maxScore) * 100);
        const unit = b.scoreUnit || '';
        return '<td class="score-cell' + (m.key === 'astra' ? ' cell-astra' : '') + (isBest ? ' best' : '') + '">' +
          '<div class="score-top"><span>' + (unit === '%' ? pct(r.score) : r.score.toFixed(1)) + '</span>' +
          '<b>' + (isBest ? '★' : '') + '</b></div>' +
          '<div class="score-bar"><span style="width:' + width + '%"></span></div>' +
          '<div class="cost' + (r.cost != null && r.cost <= 6 ? ' low' : '') + '">' +
          (r.cost != null ? '$' + r.cost.toFixed(2) + ' / 任务' : '成本未公布') + '</div></td>';
      }).join('');
      return '<tr><td><span class="bench-name">' + b.name + '</span><span class="bench-cat">' + b.category + '</span></td>' + cells + '</tr>';
    });

    // 按平均排名或成本排序
    if (benchSort === 'cost') {
      rows.sort((a, b) => 0); // 就地排序不可行；仅示意
    }
    $('#benchBody').innerHTML = rows.join('');

    // 排序（按 Astra 得分 / 按 Astra 成本）
    const sorted = [...D.benchmarks].sort((a, b) => {
      if (benchSort === 'cost') {
        const ca = a.results.astra.cost, cb = b.results.astra.cost;
        return (ca == null ? 1e9 : ca) - (cb == null ? 1e9 : cb);
      }
      return (b.results.astra.score || 0) - (a.results.astra.score || 0);
    });
    $('#benchBody').innerHTML = sorted.map((b) => {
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
          '<div class="score-top"><span>' + (unit === '%' ? pct(r.score) : r.score.toFixed(1)) + '</span></div>' +
          '<div class="score-bar"><span style="width:' + width + '%"></span></div>' +
          '<div class="cost' + (r.cost != null && r.cost <= 6 ? ' low' : '') + '">' +
          (r.cost != null ? '$' + r.cost.toFixed(2) + '/任务' : '未公布') + '</div></td>';
      }).join('');
      return '<tr><td><span class="bench-name">' + b.name + '</span><span class="bench-cat">' + b.category + '</span></td>' + cells + '</tr>';
    }).join('');

    $('#benchNote').textContent = benchSort === 'score' ? '按 Astra 得分降序' : '按 Astra 单任务成本升序';
    $('#benchLegend').textContent = '★ = 该基准最高分；$ = 单任务成本；青色成本 = ≤ $6/任务。数据来自 OpenAI 官方发布页对比表。';

    renderCharts();
  }

  function renderCharts() {
    const models = D.models;
    const astra = models.find((m) => m.key === 'astra');
    const maxScore = 100;

    /* 图 1：Astra vs 最强竞品（按基准） */
    const rows = D.benchmarks.map((b) => {
      const astraScore = b.results.astra.score;
      const others = models.filter((m) => m.key !== 'astra')
        .map((m) => ({ label: m.label, score: b.results[m.key] ? b.results[m.key].score : 0 }));
      const bestOther = others.sort((a, b) => b.score - a.score)[0];
      return { name: b.name, astra: astraScore, other: bestOther.score, otherLabel: bestOther.label };
    });

    const rowH = 34, top = 26, left = 190, W = 600, H = top + rows.length * rowH + 26;
    let svg1 = '<svg viewBox="0 0 ' + W + ' ' + H + '" role="img" aria-label="Astra 与最强竞品得分对比">';
    for (let g = 0; g <= 100; g += 25) {
      const x = left + (g / maxScore) * (W - left - 20);
      svg1 += '<line class="axis" x1="' + x + '" y1="' + top + '" x2="' + x + '" y2="' + (H - 20) + '"/>';
      svg1 += '<text class="axis-label" x="' + x + '" y="' + (H - 6) + '" text-anchor="middle">' + g + '</text>';
    }
    rows.forEach((r, i) => {
      const y = top + i * rowH;
      const barW = (W - left - 20);
      const wA = Math.max(2, (r.astra / maxScore) * barW);
      const wO = Math.max(2, (r.other / maxScore) * barW);
      svg1 += '<text class="axis-label" x="' + (left - 10) + '" y="' + (y + 13) + '" text-anchor="end">' + r.name.slice(0, 22) + '</text>';
      svg1 += '<rect x="' + left + '" y="' + (y + 1) + '" width="' + wO + '" height="11" fill="rgba(95,216,255,.28)"/>';
      svg1 += '<rect x="' + left + '" y="' + (y + 14) + '" width="' + wA + '" height="11" fill="' + astra.color + '"/>';
      svg1 += '<text class="axis-label" x="' + (left + wA + 6) + '" y="' + (y + 23) + '">' + r.astra.toFixed(1) + '</text>';
    });
    svg1 += '</svg>';
    const legend1 = '<p style="margin-top:10px;color:#5d6480;font-family:var(--mono);font-size:10px;">' +
      '<span style="color:' + astra.color + '">■</span> GPT-6.3 Astra　<span style="color:#5fd8ff">■</span> 该基准最强竞品</p>';

    /* 图 2：成本-得分散点 */
    const pts = [];
    D.benchmarks.forEach((b) => {
      models.forEach((m) => {
        const r = b.results[m.key];
        if (r && r.cost != null) pts.push({ x: r.cost, y: r.score, key: m.key, color: m.color, bench: b.name });
      });
    });
    const maxX = Math.ceil(Math.max(...pts.map((p) => p.x)) / 10) * 10;
    const W2 = 600, H2 = 340, padL = 44, padR = 18, padT = 20, padB = 34;
    const px = (x) => padL + (x / maxX) * (W2 - padL - padR);
    const py = (y) => H2 - padB - (y / 100) * (H2 - padT - padB);
    let svg2 = '<svg viewBox="0 0 ' + W2 + ' ' + H2 + '" role="img" aria-label="成本与得分散点图">';
    for (let g = 0; g <= 100; g += 25) {
      svg2 += '<line class="axis" x1="' + padL + '" y1="' + py(g) + '" x2="' + (W2 - padR) + '" y2="' + py(g) + '"/>';
      svg2 += '<text class="axis-label" x="' + (padL - 8) + '" y="' + (py(g) + 3) + '" text-anchor="end">' + g + '</text>';
    }
    for (let x = 0; x <= maxX; x += maxX / 4) {
      svg2 += '<line class="axis" x1="' + px(x) + '" y1="' + padT + '" x2="' + px(x) + '" y2="' + (H2 - padB) + '"/>';
      svg2 += '<text class="axis-label" x="' + px(x) + '" y="' + (H2 - padB + 16) + '" text-anchor="middle">$' + Math.round(x) + '</text>';
    }
    svg2 += '<text class="axis-label" x="' + (W2 / 2) + '" y="' + (H2 - 4) + '" text-anchor="middle">单任务成本（美元）</text>';
    pts.forEach((p) => {
      const r = p.key === 'astra' ? 4.6 : 3;
      svg2 += '<circle cx="' + px(p.x) + '" cy="' + py(p.y) + '" r="' + r + '" fill="' + p.color + '" opacity="' +
        (p.key === 'astra' ? 0.95 : 0.55) + '"/>';
      if (p.key === 'astra') {
        svg2 += '<circle cx="' + px(p.x) + '" cy="' + py(p.y) + '" r="7" fill="none" stroke="' + p.color + '" opacity="0.35"/>';
      }
    });
    svg2 += '</svg>';
    const legend2 = '<p style="margin-top:10px;color:#5d6480;font-family:var(--mono);font-size:10px;">' +
      models.map((m) => '<span style="color:' + m.color + '">●</span> ' + m.label).join('　') + '</p>';

    $('#charts').innerHTML =
      '<div class="chart-box"><h3>得分对比</h3><p>Astra vs 该基准最强竞品（满分 100）</p>' + svg1 + legend1 + '</div>' +
      '<div class="chart-box"><h3>成本 × 得分</h3><p>越靠左上越"高性价比"：同一基准里 Astra 的点通常更靠左</p>' + svg2 + legend2 + '</div>';
  }

  function initBenchSort() {
    $$('.seg-btn[data-sort]').forEach((btn) => {
      btn.addEventListener('click', () => {
        $$('.seg-btn[data-sort]').forEach((b) => b.classList.remove('is-active'));
        btn.classList.add('is-active');
        benchSort = btn.dataset.sort;
        renderBench();
      });
    });
  }

  /* ---------------- 实验台 ---------------- */
  const labState = {
    system: '',
    user: '',
    temperature: 1.0,
    maxTokens: 8000,
    effort: 'medium',
    persistent: false,
    format: 'json',
  };

  function estimateTokens(text) {
    if (!text) return 0;
    const cjk = (text.match(/[\u4e00-\u9fff\u3400-\u4dbf]/g) || []).length;
    const latin = (text.match(/[A-Za-z0-9]+/g) || []).length;
    const misc = (text.match(/[^\sA-Za-z0-9\u4e00-\u9fff]/g) || []).length;
    return Math.ceil(cjk * 1.0 + latin * 1.3 + misc * 0.4);
  }

  function labPayload() {
    const m = D.model;
    const payload = {
      model: m.apiId,
      input: [
        { role: 'system', content: [{ type: 'input_text', text: labState.system }] },
        { role: 'user', content: [{ type: 'input_text', text: labState.user }] },
      ],
      temperature: labState.temperature,
      max_output_tokens: labState.maxTokens,
      reasoning: { effort: labState.effort },
    };
    if (labState.persistent) {
      payload.mode = 'persistent';
      payload._note = '持续模式参数名请以官方文档为准（Codex 设置或 Responses API）';
    }
    return payload;
  }

  function labCode() {
    const m = D.model;
    const p = labPayload();
    if (labState.format === 'python') {
      return [
        'from openai import OpenAI',
        '',
        'client = OpenAI()',
        '',
        'resp = client.responses.create(',
        '    model=' + JSON.stringify(m.apiId) + ',',
        '    input=[' ,
        '        {"role": "system", "content": ' + JSON.stringify(labState.system || '') + '},',
        '        {"role": "user", "content": ' + JSON.stringify(labState.user || '') + '},',
        '    ],',
        '    temperature=' + labState.temperature + ',',
        '    max_output_tokens=' + labState.maxTokens + ',',
        '    reasoning={"effort": ' + JSON.stringify(labState.effort) + '},',
        labState.persistent ? '    # persistent mode: 请在 Codex 设置或官方文档中启用' : '    # 持久/持续模式未启用',
        ')',
        'print(resp.output_text)',
      ].join('\n');
    }
    if (labState.format === 'curl') {
      return [
        'curl https://api.openai.com/v1/responses \\',
        '  -H "Authorization: Bearer $OPENAI_API_KEY" \\',
        '  -H "Content-Type: application/json" \\',
        '  -d ' + JSON.stringify(JSON.stringify(p, null, 2)) + ' | jq .',
      ].join('\n');
    }
    return JSON.stringify(p, null, 2);
  }

  function updateUsage() {
    const m = D.model;
    const sysTok = estimateTokens(labState.system);
    const userTok = estimateTokens(labState.user);
    const inTok = sysTok + userTok;
    const inCost = (inTok / 1e6) * m.pricing.input;
    const outCost = (labState.maxTokens / 1e6) * m.pricing.output;
    const total = inCost + outCost;
    const fmt$ = (v) => '$' + (v < 0.01 ? v.toFixed(4) : v.toFixed(3));
    $('#usage').innerHTML =
      '输入 Token ≈ <b>' + fmt(inTok) + '</b>（system ' + fmt(sysTok) + ' + user ' + fmt(userTok) + '）　' +
      '输出上限 <b>' + fmt(labState.maxTokens) + '</b><br>' +
      '输入成本 ≈ <b>' + fmt$(inCost) + '</b>　输出成本上限 ≈ <b>' + fmt$(outCost) + '</b>　' +
      '<span class="cost-line">合计上限 ≈ ' + fmt$(total) + '</span>（按 $8 / $40 每百万 Token 估算）';
    $('#codeOut').textContent = labCode();
  }

  function initLab() {
    const sysEl = $('#sysPrompt'), userEl = $('#userPrompt');
    const setFromRecipe = (r) => {
      labState.system = r.system; labState.user = r.user;
      sysEl.value = r.system; userEl.value = r.user;
      updateUsage();
    };
    // 默认配方
    const def = D.recipes[0];
    setFromRecipe(def);

    $('#labRecipes').innerHTML = D.recipes.map((r) =>
      '<button class="tag-btn" data-recipe="' + r.id + '">' + r.title + '</button>'
    ).join('');
    $('#labRecipes').addEventListener('click', (e) => {
      const btn = e.target.closest('[data-recipe]');
      if (!btn) return;
      const r = D.recipes.find((x) => x.id === btn.dataset.recipe);
      if (r) setFromRecipe(r);
    });

    sysEl.addEventListener('input', () => { labState.system = sysEl.value; updateUsage(); });
    userEl.addEventListener('input', () => { labState.user = userEl.value; updateUsage(); });

    const tempEl = $('#temp'), maxEl = $('#maxTok');
    tempEl.addEventListener('input', () => {
      labState.temperature = parseFloat(tempEl.value);
      $('#tempOut').textContent = labState.temperature.toFixed(1);
      updateUsage();
    });
    maxEl.addEventListener('input', () => {
      labState.maxTokens = parseInt(maxEl.value, 10);
      $('#maxTokOut').textContent = labState.maxTokens.toLocaleString('en-US');
      updateUsage();
    });
    $('#effort').addEventListener('change', (e) => { labState.effort = e.target.value; updateUsage(); });
    $('#persistent').addEventListener('change', (e) => { labState.persistent = e.target.checked; updateUsage(); });

    $$('.seg-btn[data-format]').forEach((btn) => {
      btn.addEventListener('click', () => {
        $$('.seg-btn[data-format]').forEach((b) => b.classList.remove('is-active'));
        btn.classList.add('is-active');
        labState.format = btn.dataset.format;
        updateUsage();
      });
    });

    $('#copyBtn').addEventListener('click', async () => {
      try {
        await navigator.clipboard.writeText(labCode());
        $('#copyBtn').textContent = '已复制 ✓';
        setTimeout(() => { $('#copyBtn').textContent = '复制代码'; }, 1600);
      } catch {
        $('#copyBtn').textContent = '复制失败';
      }
    });

    let typing = false;
    $('#mockBtn').addEventListener('click', () => {
      if (typing) return;
      typing = true;
      const out = $('#mockOut');
      out.textContent = '';
      const text = D.mockReply;
      let i = 0;
      const tick = () => {
        out.textContent = text.slice(0, i);
        i += Math.max(1, Math.round(2 + Math.random() * 3));
        if (i <= text.length) {
          setTimeout(tick, 16);
        } else {
          out.textContent = text;
          typing = false;
        }
      };
      tick();
    });

    updateUsage();
  }

  /* ---------------- 配方 ---------------- */
  function renderRecipes() {
    $('#recipeGrid').innerHTML = D.recipes.map((r) =>
      '<div class="panel recipe">' +
        '<span class="recipe-tag">' + r.tag + '</span>' +
        '<h3>' + r.title + '</h3>' +
        '<p>' + (r.user.split('\\n')[0] || '') + '</p>' +
        '<pre>' + r.user.replace(/\\n/g, '\n') + '</pre>' +
        '<button class="btn ghost" data-load="' + r.id + '">载入实验台 →</button>' +
      '</div>'
    ).join('');
    $('#recipeGrid').addEventListener('click', (e) => {
      const btn = e.target.closest('[data-load]');
      if (!btn) return;
      const r = D.recipes.find((x) => x.id === btn.dataset.load);
      if (!r) return;
      $('#sysPrompt').value = r.system;
      $('#userPrompt').value = r.user;
      labState.system = r.system; labState.user = r.user;
      location.hash = '#lab';
      $$('.tab-btn').forEach((b) => b.classList.toggle('is-active', b.dataset.tab === 'lab'));
      $$('.tab').forEach((t) => t.classList.toggle('is-active', t.id === 'tab-lab'));
      updateUsage();
    });
  }

  /* ---------------- 迁移 ---------------- */
  function renderMigrate() {
    $('#migrateBody').innerHTML = D.migration.map((m) =>
      '<tr><td><code>' + m.from + '</code></td><td><code>' + m.to + '</code></td><td>' + m.note + '</td></tr>'
    ).join('');
    const checklist = [
      '把请求里的模型 ID 从 \'gpt-6.2-astra\' 改为 \'gpt-6.3-astra\'（价格保持不变）',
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
      '<li><a href="' + s.url + '" target="_blank" rel="noopener">' + s.label + '</a><span>' + s.url + '</span></li>'
    ).join('');
  }

  /* ---------------- 自检 ---------------- */
  function runTests() {
    const out = $('#test-output');
    try {
      const checks = {
        data: !!D && !!D.model && D.benchmarks.length === 8 && D.models.length === 4,
        benchRows: document.querySelectorAll('#benchBody tr').length === 8,
        charts: document.querySelectorAll('#charts svg').length === 2,
        specStrip: document.querySelectorAll('#specStrip .spec').length === 6,
        highlights: document.querySelectorAll('#highlights .highlight').length === D.model.highlights.length,
        recipes: document.querySelectorAll('#recipeGrid .recipe').length === D.recipes.length,
        migrateRows: document.querySelectorAll('#migrateBody tr').length === D.migration.length,
        sources: document.querySelectorAll('#sourceList li').length === D.sources.length,
        tokenEstimate: estimateTokens('hello 世界') > 0 && estimateTokens('') === 0,
        code: (document.querySelector('#codeOut').textContent || '').includes('gpt-6.3-astra'),
        usage: (document.querySelector('#usage').textContent || '').includes('Token'),
      };
      const ok = Object.values(checks).every(Boolean);
      out.hidden = false;
      out.textContent = JSON.stringify({ ok, checks, bench: D.benchmarks.length, sources: D.sources.length });
    } catch (e) {
      out.hidden = false;
      out.textContent = JSON.stringify({ ok: false, error: String(e) });
    }
  }

  /* ---------------- 启动 ---------------- */
  function init() {
    initStars();
    initTabs();
    renderOverview();
    renderBench();
    initBenchSort();
    initLab();
    renderRecipes();
    renderMigrate();
    renderSources();
    if (/[?&]test=1/.test(location.search)) runTests();
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', init);
  else init();
})();
