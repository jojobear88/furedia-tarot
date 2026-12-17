(() => {
  "use strict";

  const CARDS = window.TAROT_CARDS;
  const SPREADS = window.TAROT_SPREADS;
  const app = document.getElementById("app");
  const sheet = document.getElementById("sheet");
  const sheetContent = sheet.querySelector(".sheet-content");
  const btnBack = document.getElementById("btnBack");
  const BACK_IMG = "cards/back.jpg";
  const REDUCED = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  const img = (id) => `cards/${String(id).padStart(2, "0")}.jpg`;
  const $ = (s, el = document) => el.querySelector(s);
  const $$ = (s, el = document) => [...el.querySelectorAll(s)];
  const esc = (s) => String(s).replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
  const wait = (ms) => new Promise((r) => setTimeout(r, REDUCED ? Math.min(ms, 30) : ms));

  // Ngẫu nhiên an toàn
  function rand() {
    const a = new Uint32Array(1);
    crypto.getRandomValues(a);
    return a[0] / 4294967296;
  }
  function shuffleArr(arr) {
    for (let i = arr.length - 1; i > 0; i--) {
      const j = Math.floor(rand() * (i + 1));
      [arr[i], arr[j]] = [arr[j], arr[i]];
    }
    return arr;
  }

  // Ngày
  const today = () => new Date();
  const dateKey = (d = today()) => `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, "0")}-${String(d.getDate()).padStart(2, "0")}`;
  const dateText = (d = today()) => {
    const s = d.toLocaleDateString("vi-VN", { weekday: "long", day: "2-digit", month: "2-digit", year: "numeric" });
    return s.charAt(0).toUpperCase() + s.slice(1);
  };

  // Lưu trữ
  const store = {
    get(k) { try { return JSON.parse(localStorage.getItem(k)); } catch { return null; } },
    set(k, v) { try { localStorage.setItem(k, JSON.stringify(v)); } catch { /* bỏ qua */ } }
  };
  const DAILY_KEY = () => "tarot-daily-" + dateKey();

  // Tải trước ảnh
  let preloaded = false;
  function preloadAll() {
    if (preloaded) return;
    preloaded = true;
    [BACK_IMG, ...CARDS.map((c) => img(c.id))].forEach((src) => { const i = new Image(); i.src = src; });
  }

  // ========== Router ==========
  let R = null; // trạng thái quẻ đang gieo

  function route() {
    closeSheet();
    const [view, arg] = (location.hash.slice(1) || "home").split("/");
    btnBack.hidden = view === "home";
    $$(".topnav a").forEach((a) => a.classList.toggle("active", a.getAttribute("href") === "#" + view));
    window.scrollTo(0, 0);
    switch (view) {
      case "daily": renderSetup("daily"); break;
      case "question": renderSetup("question"); break;
      case "library": renderLibrary(arg); break;
      case "reading":
        if (!R) { location.replace("#home"); return; }
        renderReading();
        break;
      default: renderHome();
    }
    app.focus({ preventScroll: true });
  }
  window.addEventListener("hashchange", route);

  btnBack.addEventListener("click", () => {
    const view = location.hash.slice(1).split("/")[0];
    if (view === "reading" && R && R.stage !== "reveal") {
      if (!confirm("Bạn đang gieo quẻ dở. Thoát ra sẽ huỷ quẻ này?")) return;
    }
    if (view === "reading") location.hash = R ? R.mode : "home";
    else location.hash = "home";
  });

  // ========== Trang chủ ==========
  function renderHome() {
    app.innerHTML = `
      <section class="hero">
        <div class="hero-cards" aria-hidden="true">
          <img src="${img(17)}" alt=""><img src="${img(0)}" alt=""><img src="${img(19)}" alt="">
        </div>
        <h1>Tarot Ẩn Chính</h1>
        <p class="lead">Lắng nghe thông điệp từ 22 lá Major Arcana. Tĩnh tâm, đặt câu hỏi và để các lá bài soi sáng con đường của bạn.</p>
        <span class="today">${esc(dateText())}</span>
      </section>
      <nav class="menu">
        <a class="menu-item" href="#daily">
          <span class="mi-icon">☀</span>
          <div class="mi-body"><h3>Quẻ theo ngày</h3><p>Rút bài để xem năng lượng, thử thách và lời khuyên cho ngày hôm nay.</p></div>
          <span class="go">Bắt đầu →</span>
        </a>
        <a class="menu-item" href="#question">
          <span class="mi-icon">✧</span>
          <div class="mi-body"><h3>Quẻ theo câu hỏi</h3><p>Đặt một câu hỏi về tình cảm, công việc hay cuộc sống và nhận lời giải đáp.</p></div>
          <span class="go">Đặt câu hỏi →</span>
        </a>
        <a class="menu-item" href="#library">
          <span class="mi-icon">❖</span>
          <div class="mi-body"><h3>Tìm hiểu lá bài</h3><p>Khám phá biểu tượng và ý nghĩa xuôi – ngược của 22 lá Ẩn Chính.</p></div>
          <span class="go">Xem các lá →</span>
        </a>
      </nav>
      <p class="foot">Tarot là công cụ để chiêm nghiệm và tự soi xét – hãy xem như lời gợi ý, quyết định cuối cùng luôn thuộc về bạn.</p>`;
  }

  // ========== Thiết lập quẻ ==========
  const EXAMPLES = [
    "Mối quan hệ hiện tại của tôi sẽ đi về đâu?",
    "Tôi có nên chuyển việc trong thời gian tới?",
    "Điều gì đang cản trở tôi đạt được mục tiêu?",
    "Tôi cần làm gì để cân bằng cuộc sống?"
  ];

  function renderSetup(mode) {
    const isDaily = mode === "daily";
    const saved = isDaily ? store.get(DAILY_KEY()) : null;
    const savedDone = saved && saved.picks && saved.picks.length === SPREADS[saved.spreadKey].positions.length;
    app.innerHTML = `
      <div class="page-head">
        <h2>${isDaily ? "Gieo quẻ theo ngày" : "Gieo quẻ theo câu hỏi"}</h2>
        <p>${isDaily ? esc(dateText()) : "Tập trung vào điều bạn thật sự muốn biết"}</p>
      </div>
      ${savedDone ? `
        <div class="panel saved-banner">
          <div class="thumbs">${saved.picks.slice(0, 5).map((p) => `<img src="${BACK_IMG}" alt="">`).join("")}</div>
          <div class="txt"><b>Bạn đã gieo quẻ hôm nay</b><p>${saved.picks.length} lá · ${esc(SPREADS[saved.spreadKey].name)}</p></div>
          <button class="btn" id="btnResume">Xem lại quẻ hôm nay</button>
        </div>` : ""}
      ${!isDaily ? `
        <div class="panel">
          <h3>Câu hỏi của bạn</h3>
          <textarea class="question" id="q" maxlength="300" placeholder="Ví dụ: Tôi nên làm gì để công việc thuận lợi hơn?"></textarea>
          <div class="field-error" id="qErr"></div>
          <p class="field-hint">Gợi ý: câu hỏi mở (“điều gì…”, “làm thế nào…”) thường cho lời giải sâu sắc hơn câu hỏi có/không.</p>
          <div class="examples">${EXAMPLES.map((e) => `<button type="button" class="chip-btn">${esc(e)}</button>`).join("")}</div>
        </div>` : ""}
      <div class="panel">
        <h3>Chọn cách trải bài</h3>
        <div class="spread-opts">
          <label class="opt">
            <input type="radio" name="spread" value="3" checked>
            <div class="box">
              <div class="mini-spread"><i></i><i></i><i></i></div>
              <b>Rút 3 lá</b>
              <span>${isDaily ? "Năng lượng hôm nay · Thử thách · Lời khuyên" : "Quá khứ · Hiện tại · Tương lai"}. Nhanh gọn, dễ hiểu.</span>
            </div>
          </label>
          <label class="opt">
            <input type="radio" name="spread" value="10">
            <div class="box">
              <div class="mini-spread celtic"><i></i><i></i><i></i><i></i><i></i><i></i><i></i><i></i><i></i><i></i></div>
              <b>Rút 10 lá</b>
              <span>Trải bài Celtic Cross – phân tích sâu nhiều khía cạnh: nguyên nhân, môi trường, hy vọng và kết quả.</span>
            </div>
          </label>
        </div>
        <label class="toggle"><input type="checkbox" id="allowRev" checked> Bao gồm lá ngược (cho ý nghĩa đa chiều hơn)</label>
      </div>
      <div class="start-row"><button class="btn primary big" id="btnStart">${savedDone ? "Gieo quẻ mới" : "Bắt đầu gieo quẻ"} ✦</button></div>`;

    preloadAll();
    const q = $("#q");
    $$(".chip-btn").forEach((b) => b.addEventListener("click", () => { q.value = b.textContent; q.focus(); $("#qErr").textContent = ""; }));
    if (savedDone) {
      $("#btnResume").addEventListener("click", () => {
        R = Object.assign({}, saved, { flipped: new Set(saved.flipped || []), stage: "reveal" });
        location.hash = "reading";
      });
    }
    $("#btnStart").addEventListener("click", () => {
      let question = "";
      if (!isDaily) {
        question = q.value.trim();
        if (question.length < 3) {
          $("#qErr").textContent = "Hãy nhập câu hỏi của bạn trước khi gieo quẻ.";
          q.focus();
          return;
        }
      }
      const n = $("input[name=spread]:checked").value;
      const spreadKey = n === "10" ? "celtic" : isDaily ? "daily3" : "question3";
      R = {
        mode, spreadKey, question,
        allowRev: $("#allowRev").checked,
        date: dateKey(),
        deck: shuffleArr(CARDS.map((c) => c.id)),
        picks: [], flipped: new Set(),
        shuffles: 0, stage: "shuffle"
      };
      location.hash = "reading";
    });
  }

  // ========== Gieo quẻ ==========
  const STEPS = [["shuffle", "Xào bài"], ["cut", "Tráo bài"], ["draw", "Rút bài"], ["reveal", "Giải nghĩa"]];

  function renderReading() {
    const sp = SPREADS[R.spreadKey];
    const sub = R.mode === "question" ? `“${esc(R.question)}”` : esc(dateText(new Date(R.date + "T12:00:00")));
    app.innerHTML = `
      <div class="reading-head">
        <h2>${esc(sp.name)}</h2>
        <p class="q">${sub}</p>
      </div>
      <ol class="stepper" id="stepper">
        ${STEPS.map(([k, l], i) => `<li data-k="${k}"><span class="dot">${i + 1}</span><span class="lbl">${l}</span></li>`).join("")}
      </ol>
      <div id="stageHost"></div>`;
    goStage(R.stage);
  }

  function goStage(stage) {
    R.stage = stage;
    const idx = STEPS.findIndex(([k]) => k === stage);
    $$("#stepper li").forEach((li, i) => {
      li.classList.toggle("done", i < idx);
      li.classList.toggle("current", i === idx);
      $(".dot", li).textContent = i < idx ? "✓" : i + 1;
    });
    const host = $("#stageHost");
    host.innerHTML = "";
    const st = document.createElement("div");
    st.className = "stage";
    host.appendChild(st);
    ({ shuffle: stageShuffle, cut: stageCut, draw: stageDraw, reveal: stageReveal })[stage](st);
  }

  // ---- Bước 1: Xào bài ----
  function stageShuffle(st) {
    const N = 14;
    st.innerHTML = `
      <p class="instr">Hít thở thật sâu và ${R.mode === "question" ? "tập trung vào câu hỏi của bạn" : "nghĩ về ngày hôm nay của bạn"}. Nhấn <b>Xào bài</b> để trộn bộ bài – nên xào ít nhất 3 lần.</p>
      <div class="deck-area"><div class="deck" id="deck" role="button" aria-label="Xào bài">
        ${Array.from({ length: N }, (_, i) => `<div class="deck-card" style="transform:translate(${-i * 0.6}px,${-i * 0.9}px)"><img src="${BACK_IMG}" alt=""></div>`).join("")}
      </div></div>
      <p class="counter" id="shCount">Chưa xào lần nào</p>
      <div class="actions">
        <button class="btn" id="btnShuffle">⟲ Xào bài</button>
        <button class="btn primary" id="btnNext" ${R.shuffles ? "" : "disabled"}>Tiếp tục: Tráo bài →</button>
      </div>`;
    let busy = false;
    const doShuffle = async () => {
      if (busy) return;
      busy = true;
      $("#btnShuffle").disabled = true;
      const cards = $$(".deck-card", st);
      const anims = cards.map((c, i) => {
        const side = i % 2 ? 1 : -1;
        const base = `translate(${-i * 0.6}px,${-i * 0.9}px)`;
        return c.animate([
          { transform: base },
          { transform: `translate(${side * (70 + rand() * 25)}%, ${-i * 2 - 10}px) rotate(${side * (8 + rand() * 8)}deg)`, offset: 0.35 },
          { transform: `translate(${side * 20}%, ${-i * 1.5}px) rotate(${side * 3}deg)`, offset: 0.7 },
          { transform: base }
        ], { duration: REDUCED ? 1 : 1000, delay: REDUCED ? 0 : (cards.length - i) * 22, easing: "cubic-bezier(.4,0,.2,1)" }).finished.catch(() => {});
      });
      shuffleArr(R.deck);
      await Promise.race([Promise.all(anims), wait(1600)]);
      R.shuffles++;
      $("#shCount").textContent = `Đã xào ${R.shuffles} lần` + (R.shuffles >= 3 ? " – bộ bài đã sẵn sàng ✦" : "");
      $("#btnShuffle").disabled = false;
      $("#btnNext").disabled = false;
      busy = false;
    };
    $("#btnShuffle").addEventListener("click", doShuffle);
    $("#deck").addEventListener("click", doShuffle);
    $("#btnNext").addEventListener("click", () => goStage("cut"));
  }

  // ---- Bước 2: Tráo bài (chia & chọn xấp) ----
  function stageCut(st) {
    const a = 6 + Math.floor(rand() * 4), b = 6 + Math.floor(rand() * 4);
    const piles = [R.deck.slice(0, a), R.deck.slice(a, a + b), R.deck.slice(a + b)];
    st.innerHTML = `
      <p class="instr">Bộ bài được chia thành 3 xấp. Hãy làm theo trực giác – <b>chạm vào xấp</b> bạn cảm thấy được thu hút để đặt nó lên trên cùng.</p>
      <div class="cut-area">
        ${piles.map((p, i) => `
          <button class="pile" data-i="${i}" aria-label="Xấp ${i + 1}">
            ${Array.from({ length: Math.min(6, p.length) }, (_, k) => `<div class="pile-card" style="transform:translate(${-k * 0.8}px,${-k * 1.2}px)"><img src="${BACK_IMG}" alt=""></div>`).join("")}
            <span class="pile-label">Xấp ${i + 1} · ${p.length} lá</span>
          </button>`).join("")}
      </div>`;
    const els = $$(".pile", st);
    els.forEach((el, i) => {
      el.animate([{ transform: `translateX(${(1 - i) * 110}%)`, opacity: 0.6 }, { transform: "none", opacity: 1 }],
        { duration: REDUCED ? 1 : 650, easing: "cubic-bezier(.2,.8,.2,1)" });
      el.addEventListener("click", async () => {
        els.forEach((e) => (e.disabled = true));
        el.classList.add("chosen");
        R.deck = [...piles[i], ...piles.filter((_, k) => k !== i).flat()];
        $(".instr", st).innerHTML = `Bạn đã chọn <b>Xấp ${i + 1}</b>. Đang gom bài lại…`;
        await wait(700);
        const gather = els.map((e, k) => e.animate(
          [{ transform: getComputedStyle(e).transform }, { transform: `translateX(${(1 - k) * 105}%) scale(.95)`, opacity: k === i ? 1 : 0.2 }],
          { duration: REDUCED ? 1 : 600, easing: "ease-in", fill: "forwards" }).finished.catch(() => {}));
        await Promise.race([Promise.all(gather), wait(900)]);
        goStage("draw");
      });
    });
  }

  // ---- Bố cục trải bài ----
  // toạ độ theo đơn vị chiều rộng lá bài (cw), lá bài cao 1.52cw
  const CH = 1.52;
  const LAYOUTS = {
    three: { w: 3 + 2 * 0.22, h: CH, pos: [[0, 0], [1.22, 0], [2.44, 0]] },
    celtic: {
      w: 5.3, h: 6.38,
      pos: [[1.35, 2.43], [1.35, 2.43, true], [1.35, 4.15], [0, 2.43], [1.35, 0.71], [2.7, 2.43],
            [4.3, 4.86], [4.3, 3.24], [4.3, 1.62], [4.3, 0]]
    }
  };
  const layoutOf = () => (R.spreadKey === "celtic" ? LAYOUTS.celtic : LAYOUTS.three);

  function buildBoard(board) {
    const L = layoutOf(), sp = SPREADS[R.spreadKey];
    board.innerHTML = L.pos.map((p, i) => `
      <div class="slot${p[2] ? " cross" : ""}" data-i="${i}">
        <span class="num">${i + 1}</span><span class="badge-num">${i + 1}</span>
        ${R.spreadKey !== "celtic" ? `<span class="slot-label">${esc(sp.positions[i].title)}</span>` : ""}
      </div>`).join("");
  }

  function layoutBoard(board, maxH) {
    const L = layoutOf();
    const W = board.parentElement.clientWidth - 20;
    const isThree = L === LAYOUTS.three;
    const labelSpace = isThree ? 44 : 0;
    let cw = Math.min(W / L.w, (maxH - labelSpace) / L.h, isThree ? 190 : 118);
    cw = Math.max(cw, isThree ? 60 : 30);
    board.style.width = L.w * cw + "px";
    board.style.height = L.h * cw + labelSpace + "px";
    board.style.setProperty("--cw", cw + "px");
    board.style.setProperty("--ch", cw * CH + "px");
    board.classList.toggle("compact", cw < 80);
    $$(".slot", board).forEach((s, i) => {
      s.style.left = L.pos[i][0] * cw + "px";
      s.style.top = L.pos[i][1] * cw + "px";
    });
  }

  function cardFaceHTML(pick, flipped) {
    return `<div class="card3d${flipped ? " flipped" : ""}">
      <div class="inner">
        <div class="face back"><img src="${BACK_IMG}" alt="Mặt sau lá bài"></div>
        <div class="face front"><img src="${img(pick.id)}" class="${pick.rev ? "rev" : ""}" alt="${esc(CARDS[pick.id].vi)}"></div>
      </div></div>`;
  }

  // ---- Bước 3: Rút bài ----
  function stageDraw(st) {
    const total = SPREADS[R.spreadKey].positions.length;
    st.innerHTML = `
      <p class="instr">Hãy rút <b>${total} lá</b> theo trực giác bằng cách chạm vào các lá trong quạt bài. Lá được chọn sẽ tự động xếp úp vào vị trí trải bài.</p>
      <p class="counter" id="drCount">Đã rút 0/${total}</p>
      <div class="board-wrap"><div class="board" id="board"></div></div>
      <div class="fan" id="fan">
        ${R.deck.map((_, i) => `<button class="fan-card" data-i="${i}" aria-label="Lá bài úp ${i + 1}"><img src="${BACK_IMG}" alt=""></button>`).join("")}
      </div>`;
    const board = $("#board", st), fan = $("#fan", st);
    buildBoard(board);
    const relayout = () => {
      const fanH = layoutFan(fan);
      const avail = window.innerHeight - fanH - 250;
      layoutBoard(board, Math.max(avail, 200));
    };
    relayout();
    onResize(relayout);

    let flying = 0;
    $$(".fan-card", fan).forEach((btn) => btn.addEventListener("click", () => {
      if (R.picks.length >= total || btn.classList.contains("taken")) return;
      const slotIdx = R.picks.length;
      const id = R.deck[+btn.dataset.i];
      R.picks.push({ id, rev: R.allowRev && rand() < 0.35 });
      $("#drCount").textContent = `Đã rút ${R.picks.length}/${total}`;
      const slot = $$(".slot", board)[slotIdx];
      flying++;
      flyCard(btn, slot).then(() => {
        slot.classList.add("filled");
        slot.insertAdjacentHTML("beforeend", cardFaceHTML(R.picks[slotIdx], false));
        flying--;
        if (R.picks.length === total && flying === 0) finishDraw();
      });
    }));

    async function finishDraw() {
      fan.classList.add("done");
      $("#drCount").textContent = `Đã rút đủ ${total} lá ✦`;
      if (R.mode === "daily") saveDaily();
      await wait(900);
      goStage("reveal");
      window.scrollTo({ top: 0, behavior: REDUCED ? "auto" : "smooth" });
    }
  }

  function layoutFan(fan) {
    const W = fan.clientWidth;
    const rows = W < 440 ? 3 : W < 780 ? 2 : 1;
    const per = Math.ceil(22 / rows);
    const fw = Math.min(rows === 1 ? W / 8.5 : rows === 2 ? W / 6 : W / 4.8, 104);
    const fh = fw * CH;
    const spread = rows === 1 ? 46 : 30;
    const rowH = fh + fw * (rows === 1 ? 0.45 : 0.3);
    $$(".fan-card", fan).forEach((b, i) => {
      const r = Math.floor(i / per), k = i % per;
      const n = Math.min(per, 22 - r * per);
      const t = n === 1 ? 0 : k / (n - 1) - 0.5;
      const x = W / 2 + t * (W - fw * 1.7) - fw / 2;
      const y = r * rowH + t * t * fw * 1.1 + 14;
      Object.assign(b.style, { width: fw + "px", height: fh + "px", left: x + "px", top: y + "px", transform: `rotate(${t * spread}deg)`, zIndex: i + 1 });
      b.dataset.ang = t * spread;
    });
    const h = rows * rowH + 24;
    fan.style.height = h + "px";
    return h;
  }

  function flyCard(btn, slot) {
    const sr = btn.getBoundingClientRect();
    const fw = btn.offsetWidth, fh = btn.offsetHeight;
    const tr = slot.getBoundingClientRect();
    const tw = slot.offsetWidth, th = slot.offsetHeight;
    const cross = slot.classList.contains("cross");
    const fly = document.createElement("div");
    fly.className = "fly";
    fly.innerHTML = `<img src="${BACK_IMG}" alt="">`;
    document.body.appendChild(fly);
    btn.classList.add("taken");
    const from = { left: sr.left + sr.width / 2 - fw / 2 + "px", top: sr.top + sr.height / 2 - fh / 2 + "px", width: fw + "px", height: fh + "px", transform: `rotate(${btn.dataset.ang}deg)` };
    const mid = { left: (sr.left + tr.left) / 2 + "px", top: Math.min(sr.top, tr.top) - 30 + "px", width: (fw + tw) / 2 * 1.15 + "px", height: (fh + th) / 2 * 1.15 + "px", transform: `rotate(${cross ? 45 : 0}deg)`, offset: 0.5 };
    const to = { left: tr.left + tr.width / 2 - tw / 2 + "px", top: tr.top + tr.height / 2 - th / 2 + "px", width: tw + "px", height: th + "px", transform: `rotate(${cross ? 90 : 0}deg)` };
    const anim = fly.animate([from, mid, to], { duration: REDUCED ? 1 : 700, easing: "cubic-bezier(.45,.05,.25,1)", fill: "forwards" });
    return Promise.race([anim.finished.catch(() => {}), wait(900)]).then(() => fly.remove());
  }

  // ---- Bước 4: Lật bài & giải nghĩa ----
  function stageReveal(st) {
    const total = R.picks.length;
    st.innerHTML = `
      <p class="instr" id="rvInstr"></p>
      <div class="board-wrap"><div class="board" id="board"></div></div>
      <div class="sticky-actions"><button class="btn primary" id="btnFlip"></button></div>
      <div id="summaryHost"></div>`;
    const board = $("#board", st);
    buildBoard(board);
    $$(".slot", board).forEach((s, i) => {
      s.classList.add("filled");
      s.insertAdjacentHTML("beforeend", cardFaceHTML(R.picks[i], R.flipped.has(i)));
      s.querySelector(".card3d").addEventListener("click", () => flipCard(i));
    });
    const relayout = () => layoutBoard(board, Math.max(window.innerHeight * 0.72, 320));
    relayout();
    onResize(relayout);
    updateReveal();
    if (R.flipped.size === total) renderSummary();

    $("#btnFlip").addEventListener("click", () => {
      const next = nextUnflipped();
      if (next === -1) {
        $("#summaryHost").scrollIntoView({ behavior: REDUCED ? "auto" : "smooth" });
      } else flipCard(next);
    });
  }

  const nextUnflipped = () => R.picks.findIndex((_, i) => !R.flipped.has(i));

  function updateReveal() {
    const total = R.picks.length, done = R.flipped.size;
    const btn = $("#btnFlip");
    if (!btn) return;
    $$(".slot .card3d").forEach((c, i) => c.classList.toggle("awaiting", i === nextUnflipped()));
    if (done < total) {
      $("#rvInstr").innerHTML = done === 0
        ? `Tất cả lá bài đã nằm úp trên bàn. Hãy <b>lật từng lá</b> để xem giải nghĩa – chạm vào lá bài hoặc nhấn nút bên dưới.`
        : `Đã lật <b>${done}/${total}</b> lá. Tiếp tục lật để hoàn thành quẻ bói.`;
      btn.textContent = `Lật lá tiếp theo (${done + 1}/${total})`;
    } else {
      $("#rvInstr").innerHTML = `Quẻ bói đã hoàn tất. Chạm vào bất kỳ lá nào để xem lại giải nghĩa chi tiết.`;
      btn.textContent = "Xem tổng kết quẻ ↓";
    }
  }

  async function flipCard(i) {
    const slot = $$(".slot")[i];
    if (!slot) return;
    if (R.flipped.has(i)) { openReadingDetail(i); return; }
    R.flipped.add(i);
    slot.querySelector(".card3d").classList.add("flipped");
    if (R.mode === "daily") saveDaily();
    updateReveal();
    await wait(850);
    if (R.flipped.size === R.picks.length) renderSummary();
    openReadingDetail(i);
  }

  function saveDaily() {
    store.set(DAILY_KEY(), {
      mode: R.mode, spreadKey: R.spreadKey, question: "", allowRev: R.allowRev, date: R.date,
      picks: R.picks, flipped: [...R.flipped]
    });
  }

  function interpretation(i) {
    const p = R.picks[i], c = CARDS[p.id], pos = SPREADS[R.spreadKey].positions[i];
    return {
      c, p, pos,
      keywords: p.rev ? c.rev : c.up,
      meaning: p.rev ? c.meaningRev : c.meaningUp
    };
  }

  function openReadingDetail(i) {
    const { c, p, pos, keywords, meaning } = interpretation(i);
    const total = R.picks.length;
    const nextIdx = nextUnflipped();
    const hasPrev = i > 0 && R.flipped.has(i - 1);
    let nextBtn;
    if (nextIdx !== -1) nextBtn = `<button class="btn primary" data-act="flipnext">Lật lá tiếp theo →</button>`;
    else if (i < total - 1) nextBtn = `<button class="btn primary" data-act="next">Lá kế tiếp →</button>`;
    else nextBtn = `<button class="btn primary" data-act="summary">Xem tổng kết ✦</button>`;
    const extra = R.mode === "daily"
      ? `<div class="blk"><h4>Lời khuyên cho hôm nay</h4><p>${esc(c.advice)}</p></div>`
      : `<div class="grid2">
           <div class="blk"><h4>Tình cảm</h4><p>${esc(c.love)}</p></div>
           <div class="blk"><h4>Công việc</h4><p>${esc(c.career)}</p></div>
         </div>
         <div class="blk"><h4>Lời khuyên</h4><p>${esc(c.advice)}</p></div>`;
    openSheet(`
      <div class="detail">
        <div class="detail-img"><img src="${img(c.id)}" class="${p.rev ? "rev" : ""}" alt="${esc(c.vi)}"></div>
        <div class="detail-text">
          <div class="pos-box"><span class="kicker">Vị trí ${i + 1}/${total}</span><br><b>${esc(pos.title)}</b><p>${esc(pos.hint)}</p></div>
          <h3>${esc(c.vi)} <span class="ori ${p.rev ? "rev" : "up"}">${p.rev ? "Chiều ngược" : "Chiều xuôi"}</span>
            <small>${esc(c.en)} · ${c.roman}</small></h3>
          <div class="chips ${p.rev ? "rev" : "up"}">${keywords.map((k) => `<span class="chip">${esc(k)}</span>`).join("")}</div>
          <div class="blk"><h4>Giải nghĩa ở vị trí “${esc(pos.title)}”</h4><p class="interp">${esc(meaning)}</p></div>
          ${extra}
          <div class="sheet-nav">
            ${hasPrev ? `<button class="btn" data-act="prev">← Lá trước</button>` : ""}
            <button class="btn" data-act="lib">Tìm hiểu lá này</button>
            <span class="spacer"></span>
            ${nextBtn}
          </div>
        </div>
      </div>`, (root) => {
      root.addEventListener("click", (e) => {
        const act = e.target.closest("[data-act]")?.dataset.act;
        if (!act) return;
        if (act === "prev") openReadingDetail(i - 1);
        if (act === "next") openReadingDetail(i + 1);
        if (act === "flipnext") { closeSheet(); setTimeout(() => flipCard(nextUnflipped()), 200); }
        if (act === "summary") { closeSheet(); setTimeout(() => $("#summaryHost")?.scrollIntoView({ behavior: REDUCED ? "auto" : "smooth" }), 150); }
        if (act === "lib") openCardDetail(c.id, { fromReading: i });
      });
    }, { swipe: (dir) => {
      if (dir > 0 && i < total - 1 && R.flipped.has(i + 1)) openReadingDetail(i + 1);
      if (dir < 0 && hasPrev) openReadingDetail(i - 1);
    } });
  }

  function overallText() {
    const picks = R.picks, n = picks.length;
    let score = 0, revCount = 0;
    picks.forEach((p) => {
      const c = CARDS[p.id];
      const base = c.yesno === "Có" ? 1 : c.yesno === "Không" ? -1 : 0;
      if (p.rev) { revCount++; score += base > 0 ? -0.6 : base < 0 ? 0.6 : -0.3; } else score += base;
    });
    const avg = score / n;
    const ids = picks.map((p) => p.id);
    const out = [];
    let tone;
    if (avg > 0.45) tone = "Năng lượng chung rất tích cực ✦";
    else if (avg > 0.1) tone = "Xu hướng chung khá thuận lợi";
    else if (avg > -0.25) tone = "Một giai đoạn đan xen và chuyển hóa";
    else tone = "Một giai đoạn cần thận trọng và kiên nhẫn";
    out.push(`<p class="tone">${tone}</p>`);

    const desc = {
      daily: avg > 0.1 ? "Ngày hôm nay mang đến nhiều cơ hội tốt. Hãy chủ động đón nhận và tận dụng nguồn năng lượng tích cực này." :
        avg > -0.25 ? "Ngày hôm nay có cả thuận lợi lẫn thử thách. Giữ tâm thế linh hoạt, bình tĩnh và bạn sẽ đi qua mọi việc nhẹ nhàng." :
        "Ngày hôm nay có thể đòi hỏi bạn chậm lại và cẩn trọng hơn. Đừng vội vàng – hãy chăm sóc bản thân và quan sát nhiều hơn.",
      question: avg > 0.1 ? "Các lá bài cho thấy vấn đề của bạn đang có chiều hướng phát triển tốt. Những nỗ lực đúng đắn sẽ được đền đáp." :
        avg > -0.25 ? "Vấn đề của bạn đang ở giai đoạn chuyển giao, kết quả phụ thuộc nhiều vào lựa chọn và thái độ của bạn từ bây giờ." :
        "Vấn đề của bạn đang gặp nhiều trở ngại. Đây là lúc nhìn lại, điều chỉnh hướng đi thay vì cố gắng ép buộc kết quả."
    };
    out.push(`<p>${desc[R.mode]}</p>`);

    if (R.allowRev && n > 1) {
      if (revCount === 0) out.push(`<p>Tất cả các lá đều ở chiều xuôi – năng lượng đang lưu thông thông suốt, mọi việc diễn ra khá rõ ràng.</p>`);
      else if (revCount / n >= 0.5) out.push(`<p>Có ${revCount}/${n} lá ngược – nhiều năng lượng đang bị tắc nghẽn hoặc hướng vào bên trong. Hãy dành thời gian nhìn lại chính mình trước khi hành động.</p>`);
      else out.push(`<p>Có ${revCount}/${n} lá ngược – một vài khía cạnh cần được bạn chú ý và điều chỉnh.</p>`);
    }
    const trans = [13, 16, 20].filter((x) => ids.includes(x));
    if (trans.length) out.push(`<p>Sự xuất hiện của ${trans.map((x) => `<b>${CARDS[x].vi}</b>`).join(", ")} báo hiệu một giai đoạn thay đổi lớn – cái cũ cần khép lại để điều mới bắt đầu.</p>`);
    const lucky = [10, 17, 19, 21].filter((x) => picks.some((p) => p.id === x && !p.rev));
    if (lucky.length) out.push(`<p>${lucky.map((x) => `<b>${CARDS[x].vi}</b>`).join(", ")} mang đến nguồn năng lượng may mắn và hy vọng cho quẻ bói này.</p>`);

    const keyIdx = n - 1;
    const kc = CARDS[picks[keyIdx].id];
    const kpos = SPREADS[R.spreadKey].positions[keyIdx];
    out.push(`<p>Thông điệp then chốt đến từ lá <b>${kc.vi}</b> ở vị trí “${kpos.title}”: <i>${esc(kc.advice)}</i></p>`);

    if (R.mode === "question") {
      const lean = avg > 0.25 ? "Có – khả năng cao là thuận lợi" : avg < -0.2 ? "Không – hoặc chưa phải lúc" : "Chưa rõ ràng – còn tùy vào hành động của bạn";
      out.push(`<p>Nếu câu hỏi của bạn ở dạng Có/Không, các lá bài nghiêng về: <b>${lean}</b>.</p>`);
    }
    return out.join("");
  }

  function renderSummary() {
    const host = $("#summaryHost");
    if (!host || host.dataset.done) return;
    host.dataset.done = "1";
    const sp = SPREADS[R.spreadKey];
    host.innerHTML = `
      <section class="summary">
        <h3>Tổng kết quẻ bói</h3>
        <div class="overall">${overallText()}</div>
        <ol class="sum-list">
          ${R.picks.map((p, i) => {
            const c = CARDS[p.id];
            return `<li><button class="sum-item" data-i="${i}">
              <img src="${img(c.id)}" class="${p.rev ? "rev" : ""}" alt="">
              <div><div class="pos">${i + 1}. ${esc(sp.positions[i].title)}</div>
              <div class="nm">${esc(c.vi)} <span class="ori ${p.rev ? "rev" : "up"}">${p.rev ? "Ngược" : "Xuôi"}</span></div>
              <div class="ds">${esc(p.rev ? c.meaningRev : c.meaningUp)}</div></div>
            </button></li>`;
          }).join("")}
        </ol>
        <div class="actions">
          <button class="btn primary" id="btnAgain">Gieo quẻ mới</button>
          <a class="btn" href="#home">Về trang chủ</a>
        </div>
      </section>`;
    $$(".sum-item", host).forEach((b) => b.addEventListener("click", () => openReadingDetail(+b.dataset.i)));
    $("#btnAgain").addEventListener("click", () => { const m = R.mode; R = null; location.hash = m; });
  }

  // ========== Thư viện lá bài ==========
  function renderLibrary(arg) {
    app.innerHTML = `
      <div class="page-head">
        <h2>22 lá Major Arcana</h2>
        <p>Bộ Ẩn Chính – hành trình của Chàng Khờ qua những bài học lớn của cuộc đời</p>
      </div>
      <div class="lib-tools"><input type="search" class="search" id="search" placeholder="Tìm tên lá hoặc từ khóa…"></div>
      <div class="lib-grid" id="grid"></div>`;
    const grid = $("#grid");
    const norm = (s) => s.normalize("NFD").replace(/[̀-ͯ]/g, "").replace(/đ/g, "d").replace(/Đ/g, "D").toLowerCase();
    const draw = (term = "") => {
      const t = norm(term.trim());
      const list = CARDS.filter((c) => !t || norm([c.vi, c.en, c.roman, ...c.up, ...c.rev, c.love].join(" ")).includes(t));
      grid.innerHTML = list.length ? list.map((c) => `
        <button class="lib-card" data-id="${c.id}">
          <img src="${img(c.id)}" alt="${esc(c.vi)}" loading="lazy">
          <span class="r">${c.roman}</span>
          <span class="n">${esc(c.vi)}</span>
          <span class="e">${esc(c.en)}</span>
        </button>`).join("") : `<p class="empty" style="grid-column:1/-1">Không tìm thấy lá bài phù hợp.</p>`;
      $$(".lib-card", grid).forEach((b) => b.addEventListener("click", () => openCardDetail(+b.dataset.id)));
    };
    draw();
    $("#search").addEventListener("input", (e) => draw(e.target.value));
    if (arg !== undefined && arg !== "" && CARDS[+arg]) openCardDetail(+arg);
  }

  function openCardDetail(id, opts = {}) {
    const c = CARDS[id];
    const prev = (id + 21) % 22, next = (id + 1) % 22;
    const navHTML = opts.fromReading !== undefined
      ? `<button class="btn" data-act="back">← Quay lại giải nghĩa</button>`
      : `<button class="btn" data-act="prev">← ${esc(CARDS[prev].vi)}</button><span class="spacer"></span><button class="btn" data-act="next">${esc(CARDS[next].vi)} →</button>`;
    openSheet(`
      <div class="detail">
        <div class="detail-img"><img src="${img(c.id)}" alt="${esc(c.vi)}"></div>
        <div class="detail-text">
          <div>
            <span class="kicker">Lá số ${c.roman} · Major Arcana</span>
            <h3>${esc(c.vi)}<small>${esc(c.en)}</small></h3>
            <p class="astro">✦ ${esc(c.astro)} &nbsp;·&nbsp; Có/Không: <b style="color:var(--gold-2)">${esc(c.yesno)}</b></p>
          </div>
          <div class="blk muted"><h4>Biểu tượng</h4><p>${esc(c.desc)}</p></div>
          <div class="blk"><h4>Chiều xuôi <span class="ori up">Upright</span></h4>
            <div class="chips up">${c.up.map((k) => `<span class="chip">${esc(k)}</span>`).join("")}</div>
            <p>${esc(c.meaningUp)}</p></div>
          <div class="blk"><h4>Chiều ngược <span class="ori rev">Reversed</span></h4>
            <div class="chips rev">${c.rev.map((k) => `<span class="chip">${esc(k)}</span>`).join("")}</div>
            <p>${esc(c.meaningRev)}</p></div>
          <div class="grid2">
            <div class="blk"><h4>Tình cảm</h4><p>${esc(c.love)}</p></div>
            <div class="blk"><h4>Công việc</h4><p>${esc(c.career)}</p></div>
          </div>
          <div class="blk"><h4>Lời khuyên</h4><p>${esc(c.advice)}</p></div>
          <div class="sheet-nav">${navHTML}</div>
        </div>
      </div>`, (root) => {
      root.addEventListener("click", (e) => {
        const act = e.target.closest("[data-act]")?.dataset.act;
        if (act === "prev") openCardDetail(prev);
        if (act === "next") openCardDetail(next);
        if (act === "back") openReadingDetail(opts.fromReading);
      });
    }, opts.fromReading !== undefined ? {} : { swipe: (dir) => openCardDetail(dir > 0 ? next : prev) });
  }

  // ========== Sheet (modal) ==========
  let sheetSwipe = null, lastFocus = null;
  function openSheet(html, bind, opts = {}) {
    if (sheet.hidden) lastFocus = document.activeElement;
    sheetContent.innerHTML = html;
    sheetSwipe = opts.swipe || null;
    sheet.hidden = false;
    document.body.classList.add("no-scroll");
    const panel = sheet.querySelector(".sheet-panel");
    panel.scrollTop = 0;
    if (bind) bind(sheetContent);
    sheet.querySelector(".sheet-close").focus({ preventScroll: true });
  }
  function closeSheet() {
    if (sheet.hidden) return;
    sheet.hidden = true;
    document.body.classList.remove("no-scroll");
    sheetSwipe = null;
    if (lastFocus && document.contains(lastFocus)) lastFocus.focus({ preventScroll: true });
  }
  sheet.addEventListener("click", (e) => { if (e.target.closest("[data-close]")) closeSheet(); });
  document.addEventListener("keydown", (e) => {
    if (sheet.hidden) return;
    if (e.key === "Escape") closeSheet();
    if (sheetSwipe && e.key === "ArrowRight") sheetSwipe(1);
    if (sheetSwipe && e.key === "ArrowLeft") sheetSwipe(-1);
  });
  let tx = 0, ty = 0;
  sheet.addEventListener("touchstart", (e) => { tx = e.touches[0].clientX; ty = e.touches[0].clientY; }, { passive: true });
  sheet.addEventListener("touchend", (e) => {
    if (!sheetSwipe) return;
    const dx = e.changedTouches[0].clientX - tx, dy = e.changedTouches[0].clientY - ty;
    if (Math.abs(dx) > 70 && Math.abs(dx) > Math.abs(dy) * 1.5) sheetSwipe(dx < 0 ? 1 : -1);
  }, { passive: true });

  // ========== Resize ==========
  let resizeFn = null, rT = 0, lastW = window.innerWidth;
  function onResize(fn) { resizeFn = fn; }
  window.addEventListener("resize", () => {
    clearTimeout(rT);
    rT = setTimeout(() => {
      // bỏ qua thay đổi chiều cao do thanh địa chỉ trên điện thoại
      if (Math.abs(window.innerWidth - lastW) < 2 && window.innerWidth < 780) return;
      lastW = window.innerWidth;
      if (resizeFn && document.getElementById("board")) resizeFn();
    }, 120);
  });

  route();
})();
