/**
 * ai-navi.app サイドバー広告 v1
 * PC（min-width:1200px）のみ表示
 * A8アフィリエイト + Amazonリンク をページに応じて切り替え
 */
(function () {
  if (window.innerWidth < 1200) return;

  const path = window.location.pathname;

  // ─── A8プログラム定義 ───────────────────────────────
  const A8 = {
    miricanvas: { name: 'MiriCanvas', desc: 'スライド・チラシ・SNS画像を作成｜無料テンプレ5万点以上', cta: '無料プランあり', color: '#7c3aed', label: '無料で始める →', url: 'https://px.a8.net/svt/ejp?a8mat=4B7ROU+6NC9YQ+5EX8+5YRHE', px: 'https://www15.a8.net/0.gif?a8mat=4B7ROU+6NC9YQ+5EX8+5YRHE' },
    slide:      { name: 'MiriCanvas AIプレゼン', desc: 'テーマを入れるとAIがスライドを作成｜PPTX保存可', cta: '無料会員で使える', color: '#7c3aed', label: '無料で試す →', url: 'https://px.a8.net/svt/ejp?a8mat=4B7ROQ+F75DPU+5EX8+BWVTE', px: 'https://www11.a8.net/0.gif?a8mat=4B7ROQ+F75DPU+5EX8+BWVTE' },
    notta:      { name: 'Notta', desc: '録音→AI議事録｜月120分まで無料', cta: '月120分無料', color: '#0ea5e9', label: '無料で試す →', url: 'https://px.a8.net/svt/ejp?a8mat=4B7QWV+7FX302+5988+5YJRM', px: 'https://www19.a8.net/0.gif?a8mat=4B7QWV+7FX302+5988+5YJRM' },
    awarefy:    { name: 'Awarefy', desc: '精神科医監修AIメンタルケア', cta: '7日間全機能無料', color: '#16a34a', label: '7日間無料 →', url: 'https://px.a8.net/svt/ejp?a8mat=4B7ROU+5OT4VM+5CBW+5YZ75', px: 'https://www12.a8.net/0.gif?a8mat=4B7ROU+5OT4VM+5CBW+5YZ75' },
    irusiru:    { name: 'イルシル', desc: 'AI資料自動生成｜月1,848円〜', cta: '無料は資料3個まで', color: '#ea580c', label: '公式を見る →', url: 'https://px.a8.net/svt/ejp?a8mat=4B7QWV+73EZAQ+5UMS+5YZ75', px: 'https://www10.a8.net/0.gif?a8mat=4B7QWV+73EZAQ+5UMS+5YZ75' },
    plaud:      { name: 'PLAUD NOTE', desc: 'ボタン1つで議事録完成', cta: '月300分無料', color: '#b45309', label: '無料で試す →', url: 'https://px.a8.net/svt/ejp?a8mat=4B7ROU+691VG2+5J4W+5YRHE', px: 'https://www13.a8.net/0.gif?a8mat=4B7ROU+691VG2+5J4W+5YRHE' },
    millen:     { name: 'MillenVPN', desc: 'AIツール用セキュアVPN', cta: '30日保証', color: '#2563eb', label: '月396円〜 →', url: 'https://px.a8.net/svt/ejp?a8mat=4BAITO+6XGN8Y+3JTE+HVNAR', px: 'https://www19.a8.net/0.gif?a8mat=4BAITO+6XGN8Y+3JTE+HVNAR' },
    conoha:     { name: 'ConoHa AI Canvas', desc: 'Colabなしで画像生成｜月1,100円〜', cta: '10時間分込み', color: '#c2410c', label: '料金を見る →', url: 'https://px.a8.net/svt/ejp?a8mat=4B7QWV+8D9CVM+50+7RUDGZ', px: 'https://www19.a8.net/0.gif?a8mat=4B7QWV+8D9CVM+50+7RUDGZ' },
    bunken:     { name: '文賢', desc: '日本語の文章校正・推敲', cta: '日本語特化', color: '#059669', label: '公式サイトを見る →', url: 'https://px.a8.net/svt/ejp?a8mat=4B7ROU+6JROC2+3Q2O+HVFKY', px: 'https://www12.a8.net/0.gif?a8mat=4B7ROU+6JROC2+3Q2O+HVFKY' },
    kimisuka:   { name: 'キミスカ', desc: 'スカウト型就活サービス｜学生無料', cta: '無料登録', color: '#0f766e', label: 'キミスカに無料登録する →', url: 'https://px.a8.net/svt/ejp?a8mat=4BGXIC+FTRUPE+24ZO+HV7V6', px: 'https://www19.a8.net/0.gif?a8mat=4BGXIC+FTRUPE+24ZO+HV7V6' },
    dmm:        { name: 'DMM 生成AI CAMP', desc: '生成AIを仕事に活かす講座', cta: '無料セミナー', color: '#1d4ed8', label: '無料セミナーの日程を見る →', url: 'https://px.a8.net/svt/ejp?a8mat=4BGUE3+13W2B6+5VEK+5YRHE', px: 'https://www19.a8.net/0.gif?a8mat=4BGUE3+13W2B6+5VEK+5YRHE' },
    yaraku:     { name: 'ヤラク翻訳', desc: 'DeepLとは別枠で月5万字まで無料', cta: '無料登録', color: '#15803d', label: '無料登録する →', url: 'https://px.a8.net/svt/ejp?a8mat=4BIINN+3ZHHKI+5O74+5YJRM', px: 'https://www19.a8.net/0.gif?a8mat=4BIINN+3ZHHKI+5O74+5YJRM' },
    valueai:    { name: 'Value AI Writer', desc: 'SEO記事の下書き作成｜月840円〜', cta: '毎月1記事無料', color: '#7c3aed', label: '無料で試す →', url: 'https://px.a8.net/svt/ejp?a8mat=4B7QWY+6KYJJM+1JUK+1HM30X', px: 'https://www12.a8.net/0.gif?a8mat=4B7QWY+6KYJJM+1JUK+1HM30X' },
  };

  // ─── Amazonリンク定義 ─────────────────────────────
  const AMZ = {
    ic:      { name: 'ICレコーダー おすすめ', kw: 'Amazon で探す →', url: '//af.moshimo.com/af/c/click?a_id=5791508&p_id=170&pc_id=185&pl_id=4062&url=https%3A%2F%2Fwww.amazon.co.jp%2Fs%3Fk%3DIC%25E3%2583%25AC%25E3%2582%25B3%25E3%2583%25BC%25E3%2583%2580%25E3%2583%25BC' },
    mic:     { name: 'コンデンサーマイク おすすめ', kw: 'Amazon で探す →', url: '//af.moshimo.com/af/c/click?a_id=5791508&p_id=170&pc_id=185&pl_id=4062&url=https%3A%2F%2Fwww.amazon.co.jp%2Fs%3Fk%3D%25E3%2582%25B3%25E3%2583%25B3%25E3%2583%2587%25E3%2583%25B3%25E3%2582%25B5%25E3%2583%25BC%25E3%2583%259E%25E3%2582%25A4%25E3%2582%25AF' },
    monitor: { name: 'PCモニター おすすめ', kw: 'Amazon で探す →', url: '//af.moshimo.com/af/c/click?a_id=5791508&p_id=170&pc_id=185&pl_id=4062&url=https%3A%2F%2Fwww.amazon.co.jp%2Fs%3Fk%3DPC%25E3%2583%25A2%25E3%2583%258B%25E3%2582%25BF%25E3%2583%25BC' },
    earbuds: { name: 'ワイヤレスイヤホン おすすめ', kw: 'Amazon で探す →', url: '//af.moshimo.com/af/c/click?a_id=5791508&p_id=170&pc_id=185&pl_id=4062&url=https%3A%2F%2Fwww.amazon.co.jp%2Fs%3Fk%3D%25E3%2583%25AF%25E3%2582%25A4%25E3%2583%25A4%25E3%2583%25AC%25E3%2582%25B9%25E3%2582%25A4%25E3%2583%25A4%25E3%2583%259B%25E3%2583%25B3' },
    headset: { name: 'ヘッドセット おすすめ', kw: 'Amazon で探す →', url: '//af.moshimo.com/af/c/click?a_id=5791508&p_id=170&pc_id=185&pl_id=4062&url=https%3A%2F%2Fwww.amazon.co.jp%2Fs%3Fk%3D%25E3%2583%2598%25E3%2583%2583%25E3%2583%2589%25E3%2582%25BB%25E3%2583%2583%25E3%2583%2588%2BPC' },
    webcam:  { name: 'ウェブカメラ おすすめ', kw: 'Amazon で探す →', url: '//af.moshimo.com/af/c/click?a_id=5791508&p_id=170&pc_id=185&pl_id=4062&url=https%3A%2F%2Fwww.amazon.co.jp%2Fs%3Fk%3D%25E3%2582%25A6%25E3%2582%25A7%25E3%2583%2596%25E3%2582%25AB%25E3%2583%25A1%25E3%2583%25A9' },
    pentab:  { name: 'ペンタブレット おすすめ', kw: 'Amazon で探す →', url: '//af.moshimo.com/af/c/click?a_id=5791508&p_id=170&pc_id=185&pl_id=4062&url=https%3A%2F%2Fwww.amazon.co.jp%2Fs%3Fk%3D%25E3%2583%259A%25E3%2583%25B3%25E3%2582%25BF%25E3%2583%2596%25E3%2583%25AC%25E3%2583%2583%25E3%2583%2588' },
    plaud:   { name: 'PLAUD NOTE', kw: 'Amazon で価格を見る →', url: '//af.moshimo.com/af/c/click?a_id=5791508&p_id=170&pc_id=185&pl_id=4062&url=https%3A%2F%2Fwww.amazon.co.jp%2Fs%3Fk%3DPLAUD%2BNOTE' },
    desk:    { name: 'デスク・リモートワーク用品', kw: 'Amazon で探す →', url: '//af.moshimo.com/af/c/click?a_id=5791508&p_id=170&pc_id=185&pl_id=4062&url=https%3A%2F%2Fwww.amazon.co.jp%2Fs%3Fk%3D%25E3%2583%25AA%25E3%2583%25A2%25E3%2583%25BC%25E3%2583%2588%25E3%2583%25AF%25E3%2583%25BC%25E3%2582%25AF%2B%25E3%2583%2587%25E3%2582%25B9%25E3%2582%25AF' },
    book:    { name: 'AI活用 おすすめ本', kw: 'Amazon で探す →', url: '//af.moshimo.com/af/c/click?a_id=5791508&p_id=170&pc_id=185&pl_id=4062&url=https%3A%2F%2Fwww.amazon.co.jp%2Fs%3Fk%3DAI%2B%25E6%25B4%25BB%25E7%2594%25A8%2B%25E6%259C%25AC' },
    speaker: { name: 'スマートスピーカー おすすめ', kw: 'Amazon で探す →', url: '//af.moshimo.com/af/c/click?a_id=5791508&p_id=170&pc_id=185&pl_id=4062&url=https%3A%2F%2Fwww.amazon.co.jp%2Fs%3Fk%3D%25E3%2582%25B9%25E3%2583%259E%25E3%2583%25BC%25E3%2583%2588%25E3%2582%25B9%25E3%2583%2594%25E3%2583%25BC%25E3%2582%25AB%25E3%2583%25BC' },
    honyaku: { name: '翻訳機 ポケトーク', kw: 'Amazon で探す →', url: '//af.moshimo.com/af/c/click?a_id=5791508&p_id=170&pc_id=185&pl_id=4062&url=https%3A%2F%2Fwww.amazon.co.jp%2Fs%3Fk%3D%25E3%2583%259D%25E3%2582%25B1%25E3%2583%2588%25E3%2583%25BC%25E3%2582%25AF%2BS2' },
    epad:    { name: '電子メモパッド', kw: 'Amazon で探す →', url: '//af.moshimo.com/af/c/click?a_id=5791508&p_id=170&pc_id=185&pl_id=4062&url=https%3A%2F%2Fwww.amazon.co.jp%2Fs%3Fk%3D%25E9%259B%25BB%25E5%25AD%2590%25E3%2583%25A1%25E3%2583%25A2%25E3%2583%2591%25E3%2583%2583%25E3%2583%2589' },
    shojo:   { name: '賞状用紙', kw: 'Amazon で探す →', url: '//af.moshimo.com/af/c/click?a_id=5791508&p_id=170&pc_id=185&pl_id=4062&url=https%3A%2F%2Fwww.amazon.co.jp%2Fs%3Fk%3D%25E8%25B3%259E%25E7%258A%25B6%25E7%2594%25A8%25E7%25B4%2599%2BA4' },
    tepra:   { name: 'テプラ PRO', kw: 'Amazon で探す →', url: '//af.moshimo.com/af/c/click?a_id=5791508&p_id=170&pc_id=185&pl_id=4062&url=https%3A%2F%2Fwww.amazon.co.jp%2Fs%3Fk%3D%25E3%2583%2586%25E3%2583%2597%25E3%2583%25A9%2BPRO%2B%25E6%259C%25AC%25E4%25BD%2593' },
    scan:    { name: 'ScanSnap', kw: 'Amazon で探す →', url: '//af.moshimo.com/af/c/click?a_id=5791508&p_id=170&pc_id=185&pl_id=4062&url=https%3A%2F%2Fwww.amazon.co.jp%2Fs%3Fk%3DScanSnap' },
    shred:   { name: '家庭用シュレッダー', kw: 'Amazon で探す →', url: '//af.moshimo.com/af/c/click?a_id=5791508&p_id=170&pc_id=185&pl_id=4062&url=https%3A%2F%2Fwww.amazon.co.jp%2Fs%3Fk%3D%25E3%2582%25B7%25E3%2583%25A5%25E3%2583%25AC%25E3%2583%2583%25E3%2583%2580%25E3%2583%25BC%2B%25E5%25AE%25B6%25E5%25BA%25AD%25E7%2594%25A8' },
  };

  // ─── ページ別プログラム選択 ──────────────────────────
  let main_a8 = A8.miricanvas;
  let sub_a8  = A8.notta;
  let amz     = AMZ.book;

  if (path.includes('tepra-')) {
    main_a8 = A8.miricanvas; sub_a8 = A8.notta; amz = AMZ.tepra;
  } else if (path.includes('scansnap')) {
    main_a8 = A8.miricanvas; sub_a8 = A8.notta; amz = AMZ.scan;
  } else if (path.includes('shredder')) {
    main_a8 = A8.miricanvas; sub_a8 = A8.notta; amz = AMZ.shred;
  } else if (path.includes('honyakuki')) {
    main_a8 = A8.yaraku; sub_a8 = A8.miricanvas; amz = AMZ.honyaku;
  } else if (path.includes('writing-tablet')) {
    main_a8 = A8.miricanvas; sub_a8 = A8.notta; amz = AMZ.epad;
  } else if (path.includes('shojo-paper')) {
    main_a8 = A8.miricanvas; sub_a8 = A8.irusiru; amz = AMZ.shojo;
  } else if (path.includes('shukatsu') || path.includes('kimisuka')) {
    // 2026-12-21: 就活記事はキミスカ(無料登録700円・EPC442円)を先頭に
    main_a8 = A8.kimisuka; sub_a8 = A8.dmm; amz = null;
  } else if (/presentation|gamma-howto/.test(path)) {
    // 2026-12-27: スライド作成の読者には、同じ無料登録300円でAIプレゼンのページへ直接進むリンク
    main_a8 = A8.slide; sub_a8 = A8.irusiru; amz = null;
  } else if (/^\/articles\/(chatgpt-miricanvas|ai-flyer-free)/.test(path)) {
    main_a8 = A8.miricanvas; sub_a8 = A8.dmm; amz = null;
  } else if (path.includes('deepl') || path.includes('translate')) {
    // 2026-12-24: Nottaは12月64クリックで成果0。翻訳の読者向けに無料登録で報酬のヤラク翻訳へ
    main_a8 = A8.yaraku; sub_a8 = A8.miricanvas; amz = AMZ.book;
  } else if (/colab|stable-diffusion|lora-training|comfyui|conoha/.test(path)) {
    // 2026-12-24: バナーと同じくGPUで詰まった読者向けのConoHa AI Canvas
    main_a8 = A8.conoha; sub_a8 = A8.miricanvas; amz = null;
  } else if (path.includes('notta') || path.includes('gijiroku') || path.includes('meeting-minutes') || path.includes('english-meeting') || path.includes('transcri') || path.includes('zenchord') || path.includes('twomi')) {
    main_a8 = A8.notta; sub_a8 = A8.plaud; amz = AMZ.ic;
  } else if (path.includes('plaud')) {
    main_a8 = A8.plaud; sub_a8 = A8.notta; amz = AMZ.plaud;
  } else if (path.includes('ic-recorder')) {
    main_a8 = A8.notta; sub_a8 = A8.miricanvas; amz = AMZ.ic;
  } else if (path.includes('microphone')) {
    main_a8 = A8.miricanvas; sub_a8 = A8.notta; amz = AMZ.mic;
  } else if (path.includes('monitor')) {
    main_a8 = A8.miricanvas; sub_a8 = A8.notta; amz = AMZ.monitor;
  } else if (path.includes('earbuds') || path.includes('wireless')) {
    main_a8 = A8.miricanvas; sub_a8 = A8.notta; amz = AMZ.earbuds;
  } else if (path.includes('headset')) {
    main_a8 = A8.miricanvas; sub_a8 = A8.notta; amz = AMZ.headset;
  } else if (path.includes('webcam')) {
    main_a8 = A8.miricanvas; sub_a8 = A8.notta; amz = AMZ.webcam;
  } else if (path.includes('pentab')) {
    main_a8 = A8.miricanvas; sub_a8 = A8.irusiru; amz = AMZ.pentab;
  } else if (path.includes('desk') || path.includes('remote-work')) {
    main_a8 = A8.notta; sub_a8 = A8.miricanvas; amz = AMZ.desk;
  } else if (path.includes('smart-speaker')) {
    main_a8 = A8.miricanvas; sub_a8 = A8.notta; amz = AMZ.speaker;
  } else if (path.includes('irusiru')) {
    main_a8 = A8.irusiru; sub_a8 = A8.miricanvas; amz = null;
  } else if (path.includes('presentation') || path.includes('slide') || path.includes('design') || path.includes('canva') || path.includes('miricanvas')) {
    // 2026-12-24: 資料・デザイン系は成果の出ているMiriCanvasを先頭に(12月 MiriCanvas 52クリック5件 / イルシル 41クリック0件)
    main_a8 = A8.miricanvas; sub_a8 = A8.irusiru; amz = null;
  } else if (path.includes('conoha')) {
    main_a8 = A8.conoha; sub_a8 = A8.irusiru; amz = null;
  } else if (path.includes('bunken') || path.includes('proofreading') || path.includes('writing-check')) {
    main_a8 = A8.bunken; sub_a8 = A8.miricanvas; amz = null;
  } else if (path.includes('value-ai-writer') || path.includes('sakubun')) {
    main_a8 = A8.valueai; sub_a8 = A8.miricanvas; amz = null;
  } else if (path.includes('awarefy')) {
    main_a8 = A8.awarefy; sub_a8 = A8.miricanvas; amz = null;
  } else if (path.includes('vpn') || path.includes('ablenet')) {
    main_a8 = A8.millen; sub_a8 = A8.notta; amz = null;
  } else if (path.includes('chatgpt') || path.includes('claude') || path.includes('gemini') || path.includes('copilot') || path.includes('perplexity') || path.includes('notebooklm') || path.includes('ai-writing') || path.includes('ai-tools') || path.includes('free-ai') || path.includes('ai-free') || path.includes('ai-side') || path.includes('ai-business') || path.includes('genai') || path.includes('generative-ai') || path.includes('dmm')) {
    // 2026-12-21: 無料セミナー予約2,257円のDMM 生成AI CAMPを先頭に（MiriCanvasは無料登録300円）
    main_a8 = A8.dmm; sub_a8 = A8.miricanvas; amz = AMZ.book;
  } else if (path.includes('image') || path.includes('midjourney') || path.includes('stable-diffusion') || path.includes('aiarty') || path.includes('firefly')) {
    main_a8 = A8.miricanvas; sub_a8 = A8.irusiru; amz = AMZ.book;
  } else if (path.includes('ai-books')) {
    main_a8 = A8.miricanvas; sub_a8 = A8.notta; amz = AMZ.book;
  }

  // ─── A8カードHTML生成 ────────────────────────────
  function a8Card(p) {
    return `
      <div style="border:1px solid #e2e8f0;border-radius:12px;overflow:hidden;margin-bottom:14px;box-shadow:0 2px 8px rgba(0,0,0,0.07);">
        <div style="background:${p.color};padding:12px 14px;color:#fff;">
          <div style="font-weight:800;font-size:0.95em;">${p.name}</div>
          <div style="font-size:0.78em;opacity:0.9;margin-top:2px;">${p.desc}</div>
        </div>
        <div style="background:#fff;padding:12px 14px;">
          <div style="display:inline-block;background:#fef3c7;color:#92400e;border-radius:4px;padding:2px 8px;font-size:0.72em;font-weight:700;margin-bottom:8px;">${p.cta}</div><br>
          <a href="${p.url}" rel="nofollow noopener" target="_blank"
             style="display:block;background:${p.color};color:#fff;text-align:center;padding:9px 10px;border-radius:8px;font-weight:700;text-decoration:none;font-size:0.88em;">
            ${p.label}
          </a>
          <img src="${p.px}" width="1" height="1" style="border:0;" alt="">
        </div>
      </div>`;
  }

  // ─── Amazonカード HTML生成 ───────────────────────
  function amzCard(a) {
    if (!a) return '';
    return `
      <div style="border:1px solid #e2e8f0;border-radius:12px;overflow:hidden;margin-bottom:14px;box-shadow:0 2px 8px rgba(0,0,0,0.07);">
        <div style="background:#FF9900;padding:12px 14px;color:#fff;">
          <div style="font-weight:800;font-size:0.95em;">Amazon</div>
          <div style="font-size:0.78em;opacity:0.9;margin-top:2px;">${a.name}</div>
        </div>
        <div style="background:#fff;padding:12px 14px;">
          <a href="${a.url}" rel="nofollow noopener" target="_blank" referrerpolicy="no-referrer-when-downgrade"
             style="display:block;background:#FF9900;color:#fff;text-align:center;padding:9px 10px;border-radius:8px;font-weight:700;text-decoration:none;font-size:0.88em;">
            ${a.kw}
          </a>
        </div>
      </div>`;
  }

  // ─── サイドバーHTML ──────────────────────────────
  const sidebarHtml = `
    <div style="text-align:center;margin-bottom:6px;font-size:0.68em;color:#94a3b8;letter-spacing:.08em;font-weight:600;">PR・広告</div>
    ${a8Card(main_a8)}
    ${amzCard(amz)}
    ${a8Card(sub_a8)}
  `;

  // ─── DOM構造を組み替えてサイドバーを注入 ─────────────
  // 2026-12-20: <main><article>型(18記事)に加え、body直下の .article-wrap 型(106記事)にも対応
  let mainEl = document.querySelector('main');
  let article = mainEl ? mainEl.querySelector(':scope > article') : null;
  if (!article) {
    // 2026-12-26: main内に.article-wrapがある型(ai-business-tools / ai-presentation-tools)にも対応
    article = document.querySelector('body > .article-wrap, main.container > .article-wrap, main.main-content > .container > .article-wrap');
    if (!article) return;
    mainEl = article.parentElement;
  }

  // ラッパー作成
  const wrapper = document.createElement('div');
  wrapper.id = 'sidebar-layout';
  wrapper.style.cssText = 'display:flex;gap:28px;align-items:flex-start;max-width:1180px;margin:0 auto;padding:0 20px;';

  // コンテンツ列
  const contentCol = document.createElement('div');
  contentCol.style.cssText = 'flex:1;min-width:0;';

  // サイドバー列
  const sidebarEl = document.createElement('aside');
  sidebarEl.id = 'page-sidebar';
  sidebarEl.setAttribute('aria-label', 'PR広告');
  sidebarEl.style.cssText = 'width:260px;flex-shrink:0;position:sticky;top:80px;align-self:flex-start;';
  sidebarEl.innerHTML = sidebarHtml;

  // article をラッパーに移動
  mainEl.insertBefore(wrapper, article);
  contentCol.appendChild(article);
  wrapper.appendChild(contentCol);
  wrapper.appendChild(sidebarEl);

  // main の余分なpaddingをリセット
  if (mainEl.tagName === 'MAIN') {
    mainEl.style.padding = '0';
    mainEl.style.maxWidth = 'none';
  }
})();

// ─── コードのコピーボタン（全端末・2026-12-20: Clarityでコード部分のクリックが多かったため） ───
(function () {
  var blocks = document.querySelectorAll('pre, .code-block, code[style*="display:block"]');
  blocks.forEach(function (el) {
    if (el.closest('.code-copy-wrap') || (el.closest('.prompt-box') && el.closest('.prompt-box').querySelector('.pb-copy')) || (el.tagName === 'CODE' && el.closest('pre'))) return;
    var wrap = document.createElement('div');
    wrap.className = 'code-copy-wrap';
    el.parentNode.insertBefore(wrap, el);
    wrap.appendChild(el);
    var btn = document.createElement('button');
    btn.type = 'button';
    btn.className = 'code-copy-btn';
    btn.textContent = 'コピー';
    btn.addEventListener('click', function () {
      var text = el.innerText;
      var done = function () { btn.textContent = 'コピーしました'; setTimeout(function () { btn.textContent = 'コピー'; }, 1500); };
      if (navigator.clipboard) { navigator.clipboard.writeText(text).then(done, function () {}); }
      else { var t = document.createElement('textarea'); t.value = text; document.body.appendChild(t); t.select(); try { document.execCommand('copy'); done(); } catch (e) {} t.remove(); }
    });
    wrap.appendChild(btn);
  });
})();

// ─── 目次などのページ内リンク: 後から計算されるブロックの高さで着地点がずれないよう、位置が落ち着くまで合わせ直す(2026-12-30) ───
(function () {
  function jump(el) {
    var n = 0, last = null;
    (function step() {
      el.scrollIntoView({ behavior: 'instant', block: 'start' });
      var y = Math.round(el.getBoundingClientRect().top);
      if (++n < 12 && (n < 4 || y !== last)) { last = y; requestAnimationFrame(step); }
    })();
  }
  function target(hash) {
    if (!hash || hash.length < 2) return null;
    try { return document.getElementById(decodeURIComponent(hash.slice(1))); } catch (e) { return null; }
  }
  document.addEventListener('click', function (e) {
    if (e.defaultPrevented || e.button || e.ctrlKey || e.metaKey || e.shiftKey || e.altKey) return;
    var a = e.target.closest && e.target.closest('a[href^="#"]');
    var el = a && target(a.getAttribute('href'));
    if (!el) return;
    e.preventDefault();
    history.pushState(null, '', a.getAttribute('href'));
    jump(el);
  });
  var first = target(location.hash);
  if (first) jump(first);
})();
