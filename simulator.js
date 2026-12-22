(() => {
  const screen = document.getElementById('sim-screen');
  const location = document.getElementById('sim-location');
  const title = document.getElementById('practice-title');
  const message = document.getElementById('practice-message');
  const state = { page: 'home', project: '新しいプロジェクト', command: '', selected: 0, progress: 0, host: false, origin: 'play', view: 0, loading: null };
  const labels = { home:'タイトル画面', play:'プレイ', worlds:'作成したワールド', loading:'ワールドをロード中', game:'ゲーム画面', chat:'チャットとコマンド', codeHome:'MakeCode：マイプロジェクト', codeModal:'MakeCode：新しいプロジェクト', codeEditor:'MakeCode：ブロック編集', pause:'ポーズ画面', host:'ホスト', inventory:'所持品' };
  const safe = value => String(value).replace(/[&<>"']/g, char => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[char]));
  const btn = (action, label, classes='', extra='') => `<button type="button" data-action="${action}" class="${classes}" ${extra}>${label}</button>`;
  const sky = () => '<div class="sim-landscape" aria-hidden="true"><div class="sim-cloud c1"></div><div class="sim-cloud c2"></div><div class="sim-tree t1"></div><div class="sim-tree t2"></div><div class="sim-building"><span class="sim-door"></span><span class="sim-window"></span></div><div class="sim-grass"></div></div>';
  const bar = (text, action) => `<div class="sim-header">${btn(action,'〈','sim-back',`aria-label="${text}から戻る"`)}<span>${text}</span></div>`;
  const world = () => `${sky()}<div class="sim-game-hud"><div class="sim-hearts" aria-label="体力">♥♥♥♥♥♥♥♥♥♥</div><div class="sim-hunger" aria-label="満腹度">◖◖◖◖◖◖◖◖◖◖</div><div class="sim-coords">位置: 84, 27, 858<br>プレイ日数: 100</div><div class="sim-hud-top">${btn('chat','<svg class="sim-chat-icon" viewBox="0 0 24 24" aria-hidden="true" focusable="false"><path d="M3 4H21V16H10L6 20V16H3Z" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linejoin="miter"/><circle cx="8" cy="10" r="1.2" fill="currentColor"/><circle cx="12" cy="10" r="1.2" fill="currentColor"/><circle cx="16" cy="10" r="1.2" fill="currentColor"/></svg>','sim-hud-button','aria-label="チャットを開く"')}${btn('pause','☰','sim-hud-button','aria-label="ポーズメニューを開く"')}${btn('codeHome','♙','sim-hud-button','aria-label="Agent アイコンで Code Builder を開く"')}</div><div class="sim-crosshair">＋</div><div class="sim-touch-pad">${btn('move','↑','sim-touch-up','aria-label="前進"')}${btn('move','←','','aria-label="左移動"')}${btn('move','↓','','aria-label="後退"')}${btn('move','→','','aria-label="右移動"')}</div><div class="sim-actions">${btn('jump','⬆','','aria-label="ジャンプ"')}${btn('sprint','»','','aria-label="走る"')}${btn('crouch','⬇','','aria-label="しゃがむ"')}</div><div class="sim-hotbar">${['🍞','▣','▤','✦','◼','▧','⊘','▰','🪓'].map((item,i) => btn('slot',item,`sim-slot ${i===state.selected?'selected':''}`,`data-index="${i}" aria-label="ホットバー ${i+1} 番"`)).join('')}${btn('inventory','···','sim-slot','aria-label="所持品を開く"')}</div><button type="button" data-action="block" class="sim-target" aria-label="中央のブロックを短くタップして置く、長押しして壊す"></button></div>`;
  function content() {
    switch (state.page) {
      case 'home': return `${sky()}<div class="sim-shade home-shade"></div><div class="sim-logo"><small>MINECRAFT</small><strong>EDUCATION</strong></div><div class="sim-home-menu">${btn('play','プレイ','sim-green')}${btn('play','新作 &amp; 特集')}${btn('settings','設定')}</div><div class="sim-version">v26.33</div>`;
      case 'play': return `${sky()}<div class="sim-shade"></div>${bar('プレイ','home')}<div class="sim-play-grid"><div class="sim-feature" role="group" aria-label="プレイの選択肢">${btn('worlds','<span class="sim-feature-picture"></span><span>🌍 作成したワールド</span>','sim-feature-tile')}${btn('unmodeled','<span class="sim-feature-picture library"></span><span>📚 図書館</span>','sim-feature-tile')}</div><div class="sim-play-options">${btn('unmodeled','<b>＋</b><span>新しく作る</span>')}${btn('unmodeled','<b>▦</b><span>ワールドに参加</span>')}${btn('unmodeled','<b>▣</b><span>サーバー</span>')}${btn('unmodeled','<b>⇥</b><span>インポート</span>')}</div></div>`;
      case 'worlds': return `${sky()}<div class="sim-shade"></div>${bar('作成したワールド','play')}<div class="sim-worlds">${btn('loading','<span class="sim-world-thumbnail"></span><span>授業のワールド<br><small>クリエイティブ · この端末</small></span>','sim-world-card')}${btn('loading','<span class="sim-world-thumbnail second"></span><span>作品づくりワールド<br><small>クリエイティブ · この端末</small></span>','sim-world-card')}</div>`;
      case 'loading': return `${sky()}<div class="sim-logo mini"><small>MINECRAFT</small><strong>EDUCATION</strong></div><div class="sim-loading"><span>ロード中...</span><div>テキストエディターから、スレート、ポスター、ボード、またはチャットにコピーして貼り付けることができます。</div><i><em></em></i></div>`;
      case 'game': return world();
      case 'chat': return `${world()}<div class="sim-shade"></div>${bar('チャットとコマンド','game')}<form class="sim-chat-form" id="sim-chat-form"><div class="sim-chat-controls">${btn('keyboard','▦','','aria-label="画面キーボード"')}${btn('slash','/','','aria-label="半角スラッシュを入力"')}${btn('chatSettings','⚙','','aria-label="チャット設定"')}</div><label class="sim-sr" for="sim-command">チャット入力</label><input id="sim-command" type="text" autocomplete="off" value="${safe(state.command)}" placeholder="ここに入力"><button type="submit" aria-label="送信">➜</button></form>`;
      case 'codeHome': return `${world()}<div class="sim-code-shell"><div class="sim-code-head">${btn('game','×','sim-code-close','aria-label="MakeCode を閉じる"')}<strong><span class="sim-ms">■</span> Microsoft │ MakeCode</strong><span>⚙</span></div><div class="sim-code-hero"><span>まずはこれ！</span>${btn('codeEditor','チュートリアルを開始','sim-blue')}</div><div class="sim-project-heading">マイプロジェクト <small>すべて表示する</small></div><div class="sim-project-list">${btn('codeModal','<b>＋</b><span>新しいプロジェクト</span>','sim-new-project')}${btn('codeEditor','<b>🧩</b><span> '+safe(state.project)+'</span>','sim-project-card')}${btn('codeEditor','<b>🧩</b><span>Tutorial</span>','sim-project-card')}</div></div>`;
      case 'codeModal': return `${world()}<div class="sim-code-shell">${thisCodeHomeBackground()}</div><div class="sim-shade"></div><form class="sim-code-dialog" id="sim-project-form"><div>プロジェクトを作成する ${btn('codeHome','×','','aria-label="閉じる"')}</div><label for="sim-project-name">プロジェクトに名前をつけてください。</label><input id="sim-project-name" type="text" maxlength="40" value="${safe(state.project)}"><span>› コードのオプション</span><button type="submit" class="sim-green">作成 ✓</button></form>`;
      case 'codeEditor': return `${world()}<div class="sim-code-shell editor"><div class="sim-code-head">${btn('game','×','sim-code-close','aria-label="MakeCode を閉じる"')}${btn('codeHome','☰','sim-code-menu','aria-label="マイプロジェクトに戻る"')}<strong><span class="sim-ms">■</span> Microsoft │ MakeCode</strong><span>▣　JS　⌄　　　　 ⌂　♧　?　⚙</span></div><div class="sim-editor-body"><div class="sim-category-list"><div class="sim-category-search">検索...</div>${['★ 基本','♟ プレイヤー','◇ ブロック','♣ モブ','♙ エージェント','⚒ ゲームプレイ','✥ ポジション','⟳ ループ','⌘ 論理','▤ 変数','▦ 計算'].map((v,i)=>btn('category',v,`sim-category c${i}`,`data-index="${i}"`)).join('')}</div><div class="sim-workspace"><div class="sim-block green-block">最初だけ</div><div class="sim-block blue-block">チャットコマンド 「run」を入力した時 ＋</div><div class="sim-editor-tools">↶　↷　−　＋　${btn('run','▶','sim-run','aria-label="プログラムを実行"')}</div></div></div></div>`;
      case 'pause': return `${world()}${bar('ゲームを再開','game')}<div class="sim-pause-panel"><div class="sim-pause-tabs">${btn('pause','🌍','active','aria-label="ワールドタブ"')}${btn('host','👥','','aria-label="プレイヤータブ"')}</div><div class="sim-pause-menu">${btn('unmodeled','リソース リンク')}${btn('unmodeled','遊び方')}${btn('unmodeled','設定')}${btn('worlds','セーブして終了')}</div></div><div class="sim-avatar" aria-hidden="true">▣<small>grape</small></div>`;
      case 'host': return `${world()}${bar('ゲームを再開','game')}<div class="sim-pause-panel"><div class="sim-pause-tabs">${btn('pause','🌍','','aria-label="ワールドタブ"')}${btn('host','👥','active','aria-label="プレイヤータブ"')}</div><div class="sim-pause-menu">${btn('startHost',state.host?'ホスト中 · 参加コードを表示':'ホストを開始')}${btn('startHost','grape　👑')}</div>${state.host?'<p class="sim-host-code">練習用の表示：実際の参加コードは Minecraft Education で確認します。</p>':''}</div><div class="sim-avatar" aria-hidden="true">▣<small>grape</small></div>`;
      case 'inventory': return `${world()}<div class="sim-inventory"><div class="sim-inv-left"><div class="sim-inv-title">所持品 ${btn('inventoryTab','▣','','aria-label="所持品の分類"')}</div><div class="sim-inv-items">▰　▣　▤</div></div><div class="sim-inv-right"><div class="sim-inv-title">クラフト ${btn('game','×','','aria-label="所持品を閉じる"')}</div><div class="sim-craft-grid">□ □<br>□ □</div><div class="sim-craft-arrow">↓</div></div></div>`;
    }
  }
  function thisCodeHomeBackground() { return '<div class="sim-code-head"><strong>Microsoft │ MakeCode</strong></div><div class="sim-code-hero">まずはこれ！</div><div class="sim-project-heading">マイプロジェクト</div><div class="sim-project-list"><div class="sim-new-project">＋　新しいプロジェクト</div></div>'; }
  function render(heading, detail) {
    screen.className = `sim-screen sim-${state.page}`;
    screen.innerHTML = content();
    location.textContent = labels[state.page];
    if (heading) title.textContent = heading;
    if (detail) message.textContent = detail;
    if (state.page === 'chat') {
      const input = screen.querySelector('#sim-command');
      input?.focus();
      input?.addEventListener('input', () => { state.command = input.value; });
    }
  }
  function go(page, heading, detail) {
    if (state.loading) { clearTimeout(state.loading); state.loading = null; }
    state.page = page;
    render(heading, detail);
    if (page === 'loading') state.loading = setTimeout(() => { state.loading = null; state.page = 'game'; render('ワールドに入りました', '上中央の吹き出し・ポーズ・Agent、画面下のホットバーを試してください。'); }, 900);
  }
  let pressTimer, wasHeld = false, lastJump = 0;
  screen.addEventListener('pointerdown', event => {
    if (!event.target.closest('[data-action="block"]')) return;
    wasHeld = false;
    pressTimer = setTimeout(() => { wasHeld = true; state.progress++; render('長押し：ブロックを壊す', '対象を押し続けると破壊の操作です。'); }, 550);
  });
  for (const type of ['pointerup','pointercancel','pointerleave']) screen.addEventListener(type, () => clearTimeout(pressTimer));
  screen.addEventListener('click', event => {
    const button = event.target.closest('[data-action]');
    if (!button || !screen.contains(button)) return;
    const action = button.dataset.action;
    if (['home','play','worlds','game','chat','codeHome','codeModal','codeEditor','pause','host','inventory','loading'].includes(action)) {
      go(action, labels[action], action === 'chat' ? '画面下の入力欄に文字を入れ、右端の送信を押します。' : action === 'codeHome' ? '実画面と同じ流れで新しいプロジェクトを作れます。' : '画面のボタンを押して続きを試してください。');
      return;
    }
    if (action === 'block') { if (!wasHeld) { state.progress++; render('短くタップ：置く・使う', '長押しにすると壊す操作になります。'); } return; }
    if (action === 'move') { state.view++; render(`${button.getAttribute('aria-label')}しました`, '左側の半透明な操作パッドを使います。景色を動かす操作は画面中央を指でなぞります。'); return; }
    if (action === 'jump') { const now = Date.now(), flying = now-lastJump < 550; lastJump=now; render(flying?'二度押し：飛ぶ':'一度押し：ジャンプ', flying?'クリエイティブでは二度押しで飛行します。':'続けてもう一度押すと飛行を試せます。'); return; }
    if (action === 'slot') { state.selected = Number(button.dataset.index); render('ホットバーを選択', `${state.selected+1} 番の道具を選びました。長押しすると道具を落とす操作です。`); return; }
    if (action === 'slash') { state.command = '/'+state.command.replace(/^[／/]/,''); render('半角の / を入力', 'コマンドの先頭には半角の / を使います。'); return; }
    if (action === 'keyboard') { render('画面キーボードのボタン', '入力欄が選ばれていることを確認してください。外付けキーボード利用時は iPadOS の表示も確認します。'); return; }
    if (action === 'startHost') { state.host = true; render('ホストを開始', '練習用の画面です。実際の参加コードはゲーム内で確認してください。'); return; }
    if (action === 'run') { go('game','プログラムを実行', '実際の MakeCode では右下の緑の ▶ を押します。'); return; }
    if (action === 'unmodeled') { render(button.textContent.trim()+' を選択', 'この先の画面は今回の参考画像に含まれていません。画面にある入口までを確認できます。'); return; }
    render(button.textContent.trim()+' を選択', '画面の変化を確認しました。');
  });
  screen.addEventListener('submit', event => {
    if (event.target.id === 'sim-chat-form') {
      event.preventDefault();
      const value=state.command.trim();
      if (!value) { render('入力欄は空です', '文字を入れてから右端の送信を押してください。'); return; }
      if (value.startsWith('／')) { render('先頭が全角の「／」です', '左側の「/」ボタンを使い、半角の / に直してから送信してください。'); return; }
      go('game',value.startsWith('/')?'コマンドを送信しました':'チャットを送信しました','ゲーム画面に戻りました。実際のコマンドの成否はチャットの結果を確認します。');
    }
    if (event.target.id === 'sim-project-form') {
      event.preventDefault();
      state.project=event.target.querySelector('input').value.trim() || '新しいプロジェクト';
      go('codeEditor','「'+state.project+'」を作成','左のカテゴリ、中央のブロック、右下の実行ボタンを試してください。');
    }
  });
  document.getElementById('sim-reset').addEventListener('click', () => { state.host=false; state.command=''; state.selected=0; go('home','「プレイ」を押してください','タイトルから順番に画面を進めてみましょう。'); });
  render();
})();
