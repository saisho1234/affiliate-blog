// EMEAO!の年末年始停止中（2027-01-04 0:00まで）だけ翻訳代行の広告を隠す。期限後は自動で再表示
(function () {
  if (Date.now() >= Date.parse('2027-01-04T00:00:00+09:00')) return;
  document.querySelectorAll('a[href*="4BGR93+4V1GMQ"]').forEach(function (a) {
    if (a.parentElement.tagName === 'DIV') a.parentElement.style.display = 'none';
  });
})();
/**
 * ai-navi.app 常時表示アフィリエイトバナー v2
 * スクロール30%後に表示（即表示よりCTR向上）
 * ×で24時間非表示。
 */
(function () {
  // 24時間非表示設定を確認
  const hiddenUntil = localStorage.getItem('af_banner_hidden');
  if (hiddenUntil && Date.now() < Number(hiddenUntil)) return;

  // プログラムリスト
  const programs = [
    {
      name: 'MiriCanvas',
      desc: 'スライド・チラシ・SNS画像を無料で作成',
      url: 'https://px.a8.net/svt/ejp?a8mat=4B7ROU+6NC9YQ+5EX8+5YRHE',
      px: 'https://www15.a8.net/0.gif?a8mat=4B7ROU+6NC9YQ+5EX8+5YRHE',
      color: '#7c3aed',
      label: '無料で始める →'
    },
    {
      name: 'Notta',
      desc: '録音→AI議事録｜月120分まで無料',
      url: 'https://px.a8.net/svt/ejp?a8mat=4B7QWV+7FX302+5988+5YJRM',
      px: 'https://www19.a8.net/0.gif?a8mat=4B7QWV+7FX302+5988+5YJRM',
      color: '#0ea5e9',
      label: '無料で試す →'
    },
    {
      name: 'Awarefy',
      desc: '精神科医監修AIメンタルケア｜7日間全機能無料',
      url: 'https://px.a8.net/svt/ejp?a8mat=4B7ROU+5OT4VM+5CBW+5YZ75',
      px: 'https://www12.a8.net/0.gif?a8mat=4B7ROU+5OT4VM+5CBW+5YZ75',
      color: '#16a34a',
      label: '7日間無料 →'
    },
    {
      name: 'イルシル',
      desc: 'AI資料自動生成｜月1,848円〜・無料は資料3個まで',
      url: 'https://px.a8.net/svt/ejp?a8mat=4B7QWV+73EZAQ+5UMS+5YZ75',
      px: 'https://www10.a8.net/0.gif?a8mat=4B7QWV+73EZAQ+5UMS+5YZ75',
      color: '#ea580c',
      label: '公式を見る →'
    },
    {
      name: 'PLAUD NOTE',
      desc: 'ボタン1つで議事録完成｜月300分無料',
      url: 'https://px.a8.net/svt/ejp?a8mat=4B7ROU+691VG2+5J4W+5YRHE',
      px: 'https://www13.a8.net/0.gif?a8mat=4B7ROU+691VG2+5J4W+5YRHE',
      color: '#b45309',
      label: '無料で試す →'
    },
    {
      name: 'MillenVPN',
      desc: 'AIツール利用時のプライバシー保護｜30日間返金保証',
      url: 'https://px.a8.net/svt/ejp?a8mat=4BAITO+6XGN8Y+3JTE+HVNAR',
      px: 'https://www19.a8.net/0.gif?a8mat=4BAITO+6XGN8Y+3JTE+HVNAR',
      color: '#2563eb',
      label: '月396円〜 →'
    },
    {
      name: 'スイカVPN',
      desc: '14年の信頼実績｜海外からでも日本のVODが見れる',
      url: 'https://px.a8.net/svt/ejp?a8mat=4BGH3H+EHJQPE+4R3G+61JSI',
      px: 'https://www16.a8.net/0.gif?a8mat=4BGH3H+EHJQPE+4R3G+61JSI',
      color: '#16a34a',
      label: '今すぐ試す →'
    },
    {
      name: 'Karigoバーチャルオフィス',
      desc: '月額990円〜｜法人登記・郵便受取OK・フリーランス独立に最適',
      url: 'https://px.a8.net/svt/ejp?a8mat=4BGH3H+G5OISY+1N1U+609HU',
      px: 'https://www11.a8.net/0.gif?a8mat=4BGH3H+G5OISY+1N1U+609HU',
      color: '#7c3aed',
      label: '詳細を見る →'
    },
    {
      name: 'クラウティ',
      desc: 'オンライン英会話｜無料体験レッスンあり・家族で分けあえる',
      url: 'https://px.a8.net/svt/ejp?a8mat=4BGUE3+YJ5V6+46SW+5YJRM',
      px: 'https://www15.a8.net/0.gif?a8mat=4BGUE3+YJ5V6+46SW+5YJRM',
      color: '#e11d48',
      label: '無料体験を見る →'
    },
    {
      name: 'ヤラク翻訳',
      desc: 'DeepLとは別枠で月5万字まで無料｜登録だけで使える翻訳ツール',
      url: 'https://px.a8.net/svt/ejp?a8mat=4BIINN+3ZHHKI+5O74+5YJRM',
      px: 'https://www19.a8.net/0.gif?a8mat=4BIINN+3ZHHKI+5O74+5YJRM',
      color: '#16a34a',
      label: '無料登録する →'
    },
    {
      name: 'DMM 生成AI CAMP',
      desc: 'ChatGPTを仕事に活かす｜60分の無料セミナーあり',
      url: 'https://px.a8.net/svt/ejp?a8mat=4BGUE3+13W2B6+5VEK+5YRHE',
      px: 'https://www19.a8.net/0.gif?a8mat=4BGUE3+13W2B6+5VEK+5YRHE',
      color: '#2563eb',
      label: '無料セミナーを見る →'
    },
    {
      name: 'キミスカ',
      desc: 'プロフィールを登録すると企業からスカウトが届く｜学生は無料',
      url: 'https://px.a8.net/svt/ejp?a8mat=4BGXIC+FTRUPE+24ZO+HV7V6',
      px: 'https://www19.a8.net/0.gif?a8mat=4BGXIC+FTRUPE+24ZO+HV7V6',
      color: '#ea580c',
      label: '無料で登録する →'
    },
    {
      name: 'ConoHa AI Canvas',
      desc: 'Colabなしで画像生成｜月1,100円〜・10時間分込み',
      url: 'https://px.a8.net/svt/ejp?a8mat=4B7QWV+8D9CVM+50+7RUDGZ',
      px: 'https://www18.a8.net/0.gif?a8mat=4B7QWV+8D9CVM+50+7RUDGZ',
      color: '#f97316',
      label: '料金を見る →'
    }
  ];

  // 現在の記事に合わせてプログラムを選択（URLベース）
  const path = location.pathname;
  // 就活カテゴリ: キミスカ（A8承認済み・無料登録700円）を表示（2026-12-10）
  let idx = 0;
  if (path.includes('shukatsu') || path.includes('kimisuka')) idx = 11;
  if (idx === 11) { /* 就活 */ }
  // Colab・Stable Diffusion系: GPUで詰まった読者向けにConoHa AI Canvas(2026-12-11)
  else if (/colab|stable-diffusion|lora-training|comfyui|conoha/.test(path)) idx = 12;
  else if (path.includes('plaud') || path.includes('ic-recorder')) idx = 4;
  else if (path.includes('notta') || path.includes('transcri') || path.includes('memo') || path.includes('voice') || path.includes('record') || path.includes('zenchord') || path.includes('meeting-minutes') || path.includes('english-meeting')) idx = 1;
  else if (path.includes('awarefy') || path.includes('mental')) idx = 2;
  else if (path.includes('irusiru')) idx = 3; // 資料系のほかの記事は下のdefault(MiriCanvas)へ(2026-12-24)
  // デザイン系(無料ツールを探す読者)は有料前提のイルシルではなく、成約実績のあるMiriCanvasへ(2026-11-24)
  else if (path.includes('design-tools')) idx = 0;
  else if (path.includes('stable-diffusion') || path.includes('image') || path.includes('conoha') || path.includes('midjourney') || path.includes('firefly') || path.includes('ai-image')) idx = 0;
  else if (path.includes('vpn-comparison')) idx = 6; // スイカVPN
  else if (path.includes('vpn') || path.includes('security') || path.includes('privacy') || path.includes('ablenet')) idx = 5;
  else if (path.includes('chatgpt-freelance') || path.includes('ai-side-job')) idx = 7; // Karigo
  // DeepL・翻訳系: DeepL無料枠の上限に当たった読者向けに、無料登録で報酬(250円)のヤラク翻訳へ(2026-12-04 提携承認)
  else if (path.includes('deepl') || path.includes('translate')) idx = 9;
  // 英会話系: 無料体験で報酬のクラウティ(2026-11-28)
  else if (path.includes('eikaiwa') || path.includes('speak') || path.includes('english')) idx = 8;
  else if (path.includes('design') || path.includes('canva') || path.includes('miri') || path.includes('gamma') || path.includes('free-ai')) idx = 0;
  // 学び直し系だけDMM。AIチャットのレビューは無料ツールを探す読者なので、12月に登録率11%のMiriCanvasへ(2026-12-27)
  else if (path.includes('generative-ai') || path.includes('genai') || path.includes('g-kentei')) idx = 10; // DMM 生成AI CAMP（無料セミナー予約2,257円）
  else if (path.includes('writing')) idx = 0;
  else idx = 0; // デフォルト: MiriCanvas

  // イルシルのA8案件は「PC専用」。スマホではMiriCanvasを出す(2026-11-26)
  if (idx === 3 && window.matchMedia && window.matchMedia('(max-width: 768px)').matches) idx = 0;

  const p = programs[idx];
  const isSp = window.matchMedia && window.matchMedia('(max-width: 768px)').matches;

  // バナー要素を作成（初期非表示）
  const bar = document.createElement('div');
  bar.id = 'af-sticky-bar';
  bar.setAttribute('role', 'complementary');
  bar.setAttribute('aria-label', 'PR広告');
  bar.style.cssText = [
    'position:fixed', 'bottom:-100%', 'box-sizing:border-box', 'left:0', 'right:0',
    'background:#0f172a',
    'color:#fff', isSp ? 'padding:8px 12px' : 'padding:12px 20px', 'z-index:99999',
    'display:flex', 'align-items:center', 'justify-content:center',
    'gap:12px', 'font-size:0.85em', 'font-family:sans-serif',
    'box-shadow:0 -3px 20px rgba(0,0,0,0.4)',
    'flex-wrap:wrap',
    'transition:bottom 0.5s ease-out'
  ].join(';');

  bar.innerHTML = `
    <span style="background:#fff2;padding:2px 7px;border-radius:4px;font-size:0.75em;opacity:0.8;flex-shrink:0;">PR</span>
    <span style="opacity:0.9;min-width:0;line-height:1.45;flex:${isSp ? '1 1 70%' : '0 1 auto'};">${p.name}｜${p.desc}</span>
    <a href="${p.url}" rel="nofollow noopener" target="_blank"
       style="background:${p.color};color:#fff;padding:8px 20px;border-radius:6px;font-weight:bold;text-decoration:none;white-space:nowrap;flex-shrink:0;font-size:0.95em;box-shadow:0 2px 8px rgba(0,0,0,0.3);">
      ${p.label}
    </a>
    <img src="${p.px}" width="1" height="1" border="0" alt="" style="border:0;">
    <button id="af-close-btn"
      style="background:none;border:1px solid rgba(255,255,255,0.3);color:#aaa;cursor:pointer;padding:4px 10px;border-radius:4px;font-size:1em;flex-shrink:0;"
      aria-label="閉じる">×</button>
  `;

  document.body.appendChild(bar);

  // 閉じるボタン：24時間非表示
  document.getElementById('af-close-btn').addEventListener('click', function () {
    bar.style.bottom = '-100%';
    document.body.style.paddingBottom = '';
    setTimeout(function() { bar.remove(); }, 500);
    localStorage.setItem('af_banner_hidden', String(Date.now() + 24 * 60 * 60 * 1000));
  });

  // 記事側の固定ボタンがある場合は、重なって隠れるので先に消す
  function hideOldCta() {
    document.querySelectorAll('#sticky-cta,.sticky-cta,.sticky-cta-mobile,.sticky-mobile-cta,.sp-only').forEach(function (e) {
      if (getComputedStyle(e).position === 'fixed') e.style.setProperty('display', 'none', 'important');
    });
  }

  // スクロール30%でスライドイン表示（即表示より離脱が少ない）
  let shown = false;
  function checkScroll() {
    if (shown) return;
    const scrolled = window.scrollY;
    const docHeight = document.documentElement.scrollHeight - window.innerHeight;
    if (docHeight > 0 && scrolled / docHeight > 0.3) {
      hideOldCta();
      bar.style.bottom = '0';
      document.body.style.paddingBottom = bar.offsetHeight + 'px';
      shown = true;
      window.removeEventListener('scroll', checkScroll);
    }
  }
  window.addEventListener('scroll', checkScroll, { passive: true });

  // 5秒後にもスクロールしていなければ表示（短い記事対策）
  setTimeout(function() {
    if (!shown) {
      hideOldCta();
      bar.style.bottom = '0';
      document.body.style.paddingBottom = bar.offsetHeight + 'px';
      shown = true;
      window.removeEventListener('scroll', checkScroll);
    }
  }, 5000);
})();

/* ===== 読書補助の動き（進捗バー・目次の現在地） ===== */
(function () {
  try {
    // 読んだ位置を示す細い線
    var bar = document.createElement('div');
    bar.className = 'read-progress';
    bar.setAttribute('aria-hidden', 'true');
    document.body.appendChild(bar);
    var ticking = false;
    function update() {
      var h = document.documentElement.scrollHeight - window.innerHeight;
      var r = h > 0 ? Math.min(1, Math.max(0, window.scrollY / h)) : 0;
      bar.style.transform = 'scaleX(' + r + ')';
      ticking = false;
    }
    window.addEventListener('scroll', function () {
      if (!ticking) { ticking = true; window.requestAnimationFrame(update); }
    }, { passive: true });
    update();

    // 目次の中で、いま読んでいる見出しに印をつける
    var links = document.querySelectorAll('.article-toc a[href^="#"], .toc a[href^="#"]');
    if (!links.length || !('IntersectionObserver' in window)) return;
    var map = {};
    var targets = [];
    links.forEach(function (a) {
      var id = decodeURIComponent(a.getAttribute('href').slice(1));
      var el = id && document.getElementById(id);
      if (el) { map[id] = a; targets.push(el); }
    });
    var current = null;
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (e) {
        if (e.isIntersecting) {
          if (current) current.classList.remove('toc-current');
          current = map[e.target.id];
          if (current) current.classList.add('toc-current');
        }
      });
    }, { rootMargin: '-10% 0px -75% 0px' });
    targets.forEach(function (t) { io.observe(t); });
  } catch (e) { /* 動きは補助なので、失敗しても本文には影響させない */ }
})();
