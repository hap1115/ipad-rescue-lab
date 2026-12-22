(() => {
  const cases = window.RESCUE_CASES;
  const sources = window.RESCUE_SOURCES;
  const list = document.getElementById("case-list");
  const search = document.getElementById("search");
  const progressCount = document.getElementById("progress-count");
  const empty = document.getElementById("empty");
  const storageKey = "ipad-rescue-lab-completed-v1";
  let completed = new Set();
  try { completed = new Set(JSON.parse(localStorage.getItem(storageKey) || "[]")); } catch {}
  let mode = "all";
  // Stable across rerenders so a search does not move the same case's choices.
  const choiceOrder = new Map(cases.map(item => {
    const offset = (Number(item.id.slice(1)) + (item.mode === "keyboard" ? 1 : 0)) % item.choices.length;
    return [item.id, item.choices.map((_, i) => (i + offset) % item.choices.length)];
  }));

  function save() {
    try { localStorage.setItem(storageKey, JSON.stringify([...completed])); } catch {}
  }
  function updateCount() {
    progressCount.textContent = `${cases.filter(item => completed.has(item.id)).length} / ${cases.length}`;
  }
  function render() {
    const term = search.value.trim().toLocaleLowerCase("ja");
    const filtered = cases.filter(item =>
      (mode === "all" || item.mode === mode) &&
      [item.title, item.scene, item.category, item.id, item.why].join(" ").toLocaleLowerCase("ja").includes(term)
    );
    list.replaceChildren();
    empty.hidden = filtered.length !== 0;
    filtered.forEach(item => {
      const article = document.createElement("article");
      article.className = "case-card";
      article.dataset.id = item.id;
      const source = sources[item.source];
      article.innerHTML = `
        <div class="case-meta"><span class="case-id">${item.id}</span><span>${item.category}</span><span class="case-mode">${item.mode === "keyboard" ? "iPad ＋ キーボード" : "iPad 単体"}</span></div>
        <h3>${item.title}</h3>
        <p class="case-scene">${item.scene}</p>
        <div class="observe"><span>まず見る</span><p>${item.observe}</p></div>
        <p class="case-question">${item.question}</p>
        <div class="choices"></div>
        <div class="feedback" hidden role="status" aria-live="polite"></div>
      `;
      const choices = article.querySelector(".choices");
      choiceOrder.get(item.id).forEach(index => {
        const choice = item.choices[index];
        const button = document.createElement("button");
        button.type = "button";
        button.className = "choice";
        button.textContent = choice;
        button.addEventListener("click", () => {
          const correct = index === item.answer;
          choices.querySelectorAll("button").forEach(b => {
            b.classList.toggle("is-answer", correct && b.dataset.index === String(item.answer));
            b.classList.toggle("is-wrong", !correct && b === button);
          });
          if (correct) { completed.add(item.id); save(); updateCount(); }
          const feedback = article.querySelector(".feedback");
          feedback.hidden = false;
          feedback.className = `feedback ${correct ? "correct" : "incorrect"}`;
          if (correct) {
            feedback.innerHTML = `<strong>正解。次の確認まで進めましょう。</strong><p>${item.why}</p><div class="say"><span>そのまま伝えるなら</span><blockquote>${item.say}</blockquote></div><a href="${source.url}" target="_blank" rel="noopener noreferrer">根拠：${source.label}</a>`;
            choices.querySelectorAll("button").forEach(b => { b.disabled = true; });
          } else {
            feedback.textContent = item.wrong?.[index] || "その操作で変わるのはどこでしょう？「まず見る」の手がかりを確認して、もう一度選んでください。";
          }
        });
        button.dataset.index = String(index);
        choices.append(button);
      });
      list.append(article);
    });
    updateCount();
  }
  document.querySelectorAll(".mode").forEach(button => button.addEventListener("click", () => {
    mode = button.dataset.mode;
    document.querySelectorAll(".mode").forEach(other => {
      const selected = other === button;
      other.classList.toggle("active", selected);
      other.setAttribute("aria-pressed", String(selected));
    });
    render();
  }));
  search.addEventListener("input", render);
  render();

})();
