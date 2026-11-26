(function () {
  const C = window.COURSE, S = window.SLIDES || [], D = window.DOCS || [], X = window.EXERCISES || [];
  const app = document.getElementById("app");
  const pad = (n) => String(n).padStart(2, "0");
  const byId = (arr, id) => arr.find((x) => x.id === id);
  const seg = (cls = "") => `<div class="seg-bar ${cls}" aria-hidden="true"><i></i><i></i><i></i><i></i><i></i></div>`;
  const icon = {
    doc: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M14 3H6a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V9z"/><path d="M14 3v6h6M8 13h8M8 17h5"/></svg>',
    code: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M8 7l-5 5 5 5M16 7l5 5-5 5"/></svg>',
    slides: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect x="3" y="4" width="18" height="12" rx="2"/><path d="M12 16v4M8 20h8"/></svg>',
    spark: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M12 3l1.8 5.2L19 10l-5.2 1.8L12 17l-1.8-5.2L5 10l5.2-1.8z"/><path d="M19 15l.8 2.2L22 18l-2.2.8L19 21l-.8-2.2L16 18l2.2-.8z"/></svg>'
  };

  /* ---------------- หน้าแรก ---------------- */
  const DIALOG = [
    { role: "system", text: "คุณคือผู้ช่วยสอนคณิตศาสตร์ อธิบายให้กระชับ ตรวจสอบตัวเลขทุกครั้ง" },
    { role: "user", text: "อธิบาย softmax ให้เข้าใจใน 2 บรรทัด" },
    { role: "ai", text: "softmax แปลงคะแนน z ให้เป็นความน่าจะเป็น: pᵢ = exp(zᵢ) / Σⱼ exp(zⱼ) ทุกค่าเป็นบวกและรวมกันได้ 1 — LLM ใช้มันเลือก Token ถัดไป" }
  ];
  let typingTimer = null;
  function startTyping() {
    const el = document.getElementById("pcAi");
    const tok = document.getElementById("pcTok");
    if (!el) return;
    const full = DIALOG[2].text;
    const reduce = matchMedia("(prefers-reduced-motion: reduce)").matches;
    let i = 0;
    const step = () => {
      if (!document.body.contains(el)) return;
      if (reduce) { el.textContent = full; tok.textContent = full.length; return; }
      i = Math.min(full.length, i + 1 + Math.floor(Math.random() * 3));
      el.textContent = full.slice(0, i);
      tok.textContent = Math.round(i / 2.6);
      if (i < full.length) typingTimer = setTimeout(step, 28 + Math.random() * 40);
      else typingTimer = setTimeout(() => { i = 0; step(); }, 4200);
    };
    typingTimer = setTimeout(step, 900);
  }

  function renderHome() {
    const weeks = C.weeks.filter((w) => w.w).length;
    const card = (n, href, title, text, soon) => `
      <a class="hcard${soon ? " soon" : ""}" href="${href}">
        <span class="hnum">${pad(n)}</span>
        <h3>${title}</h3>
        <p>${text}</p>
        <span class="go">${soon ? "เร็ว ๆ นี้" : "เปิดดู →"}</span>
      </a>`;
    app.innerHTML = `
      <section class="home-hero">
        <div class="hero3d" id="hero3d" aria-hidden="true"></div>
        <div class="hero-shade" aria-hidden="true"></div>
        <div class="wrap hero-inner">
          <div class="hero-copy">
            <div class="hero-eyebrow"><span class="dot"></span>${C.code} · ภาคการศึกษา ${C.term}</div>
            <h1 class="hero-title">Generative AI<span class="x">×</span><br><span class="hl">Prompt Engineering</span><span class="en-s">${C.topicTh}</span></h1>
            <p class="hero-sub">เข้าใจกลไกของโมเดลภาษาขนาดใหญ่ผ่านคณิตศาสตร์ที่เรียนมา และฝึกออกแบบคำสั่งให้ AI ทำงานได้แม่นยำ ปลอดภัย และมีความรับผิดชอบ</p>
            <div class="hero-cta">
              <a class="btn primary lg" href="#plan">ดูแผนการสอน</a>
              <a class="btn ghost lg" href="#slides">เปิดสไลด์</a>
            </div>
          </div>
          <div class="code-card prompt-card" aria-label="ตัวอย่างการสนทนากับ LLM">
            <div class="code-top"><i></i><i></i><i></i><span>prompt.chat · temperature 0.3</span></div>
            <div class="pc-body">
              <div class="pc-row"><span class="pc-role">system</span><span class="pc-text sys">${DIALOG[0].text}</span></div>
              <div class="pc-row"><span class="pc-role">user</span><span class="pc-text">${DIALOG[1].text}</span></div>
              <div class="pc-row"><span class="pc-role ai">assistant</span><span class="pc-text"><span id="pcAi"></span><span class="pc-caret"></span></span></div>
            </div>
            <div class="pc-foot"><span>tokens <b id="pcTok">0</b></span><span>model <b>LLM</b></span><span>top-p <b>0.9</b></span></div>
          </div>
        </div>
        <div class="wrap hero-stats">
          <div><b>13</b><span>บทเรียน</span></div>
          <div><b>${weeks}</b><span>สัปดาห์</span></div>
          <div><b>${window.MATH_EXAMPLES || 32}</b><span>ตัวอย่างคณิตศาสตร์ประยุกต์</span></div>
          <div><b>LLM · RAG · Agent</b><span>Workshop ลงมือจริง</span></div>
        </div>
      </section>

      <section class="wrap home-cards">
        ${card(1, "#plan", "แผนการสอน", "จุดมุ่งหมาย ผลลัพธ์การเรียนรู้ หัวข้อ 15 สัปดาห์ พร้อม Workshop การวัดผล และอาจารย์ผู้สอน")}
        ${card(2, "#slides", "สไลด์ประกอบการเรียน", "อ่านสไลด์รายบทบนเว็บได้ทันที ทั้งบนคอมพิวเตอร์และมือถือ หรือดาวน์โหลดเป็น PDF", !S.length)}
        ${card(3, "#docs", "เอกสารประกอบการสอน", "เนื้อหาละเอียด 13 บท พร้อมตัวอย่างคณิตศาสตร์ประยุกต์และแบบฝึกหัดท้ายบท", !D.length)}
        ${card(4, "#exercises", "แบบฝึกหัด", "ฝึกออกแบบ Prompt และเรียกใช้ LLM ผ่าน API ด้วยตนเอง ทีละบท", !X.length)}
      </section>`;

    const el = document.getElementById("hero3d");
    if (window.Hero3D) window.__heroUnmount = window.Hero3D.mount(el);
    else window.__heroPending = el;
    startTyping();
  }

  /* ---------------- แผนการสอน ---------------- */
  function renderPlan() {
    const facts = `
      <div class="facts">
        <div class="fact"><div class="k">หน่วยกิต</div><div class="v">${C.credits}</div><div class="s">${C.creditsNote}</div></div>
        <div class="fact"><div class="k">วิชาบังคับก่อน</div><div class="v">${C.prereq}</div><div class="s">ใช้พื้นฐานคณิตศาสตร์ที่เรียนมาแล้วเป็นหลัก</div></div>
        <div class="fact"><div class="k">หัวข้อคัดเฉพาะ</div><div class="v small">${C.topicEn}</div><div class="s">${C.topicTh}</div></div>
        <div class="fact"><div class="k">ภาคการศึกษา</div><div class="v">${C.term}</div><div class="s">15 สัปดาห์ + สอบกลางภาค / ปลายภาค</div></div>
      </div>`;

    const objectives = C.objectives.map((o, i) => `<li><span class="n">${i + 1}</span><span>${o}</span></li>`).join("");
    const clos = C.clos.map((c, i) => `<div class="clo"><span class="tag">CLO ${i + 1}</span><span>${c}</span></div>`).join("");

    const chip = (arr, href, ic, lbl) => (id) => {
      const x = byId(arr, id);
      return x ? `<a class="chip" href="#${href}/${id}">${ic}${lbl} ${parseInt(id, 10)}</a>` : "";
    };
    const weeks = C.weeks.map((w) => {
      if (w.exam) return `<div class="exam">${w.exam}</div>`;
      const links = w.ch.map(chip(S, "slides", icon.slides, "สไลด์")).join("") +
                    w.ch.map(chip(D, "docs", icon.doc, "เอกสาร")).join("") +
                    w.ch.map(chip(X, "exercises", icon.code, "แบบฝึกหัด")).join("");
      return `
        <div class="wk">
          <div class="no">สัปดาห์<b>${w.w}</b></div>
          <div>
            <div class="t">${w.title}</div>
            ${w.en && w.en !== w.title ? `<div class="en">${w.en}</div>` : ""}
            <div class="d">${w.detail}</div>
            ${w.ws ? `<div class="ws">Workshop: ${w.ws}</div>` : ""}
          </div>
          <div class="links">${links}</div>
        </div>`;
    }).join("");

    const shades = ["var(--green)", "var(--green-dark)", "#1A1A1A", "var(--gray)", "var(--gray-2)"];
    const stack = C.grading.map((g, i) => `<span style="flex:${g.pct};background:${shades[i]}" title="${g.label} ${g.pct}%"></span>`).join("");
    const grows = C.grading.map((g, i) => `
      <div class="g-row"><span class="sw" style="background:${shades[i]}"></span><span>${g.label}</span><span class="p">${g.pct}%</span></div>`).join("");

    const people = C.instructors.map((p) => {
      const initial = p.name.replace(/^.*ดร\./, "").trim().charAt(0);
      return `
      <div class="card person">
        <div class="avatar" aria-hidden="true">${initial}</div>
        <div>
          <div class="sec">ตอนเรียนที่ ${p.sec}</div>
          <div class="name">${p.name}</div>
          <dl class="kv">
            <dt>เวลาเรียน</dt><dd>${p.time}</dd>
            <dt>ห้องเรียน</dt><dd>${p.room}</dd>
            <dt>เวลาเข้าพบ</dt><dd>${p.office.join("<br>")}</dd>
          </dl>
        </div>
      </div>`;
    }).join("");

    const head = (n, title, aside = "") => `
      <div class="section-head"><div><h2><span class="num">${pad(n)}</span>${title}</h2>${seg()}</div>${aside ? `<div class="aside">${aside}</div>` : ""}</div>`;

    app.innerHTML = `
      <div class="page">
        <section class="hero">
          <div class="eyebrow"><b>แผนการสอนวิชา ${C.code}</b> · ภาคการศึกษาที่ ${C.term}</div>
          <h1>${C.nameTh}</h1>
          <p class="en">${C.nameEn} — ${C.topicEn}</p>
          ${seg()}
          <div class="meta">${C.dept} ${C.faculty} ${C.uni}</div>
          ${facts}
        </section>

        <section class="section" id="objectives">
          ${head(1, "จุดมุ่งหมาย")}
          <ol class="objectives">${objectives}</ol>
        </section>

        <section class="section" id="description">
          ${head(2, "คำอธิบายรายวิชา")}
          <div class="two-col">
            <div class="card"><h3>ตามหลักสูตร · ภาษาไทย</h3><p class="lead">${C.descTh}</p></div>
            <div class="card"><h3>ตามหลักสูตร · ENGLISH</h3><p class="lead">${C.descEn}</p></div>
          </div>
          <div class="card topic-card">
            <div class="ttl">หัวข้อคัดเฉพาะในภาคการศึกษานี้: ${C.topicTh}<span>${C.topicEn}</span></div>
            <p class="lead">${C.topicDescTh}</p>
            <p class="lead" style="margin-top:10px;color:var(--gray)">${C.topicDescEn}</p>
          </div>
        </section>

        <section class="section" id="clos">
          ${head(3, "ผลลัพธ์การเรียนรู้ของรายวิชา (CLOs)", "เมื่อจบรายวิชา นักศึกษาสามารถ")}
          <div class="clo-grid">${clos}</div>
        </section>

        <section class="section" id="schedule">
          ${head(4, "หัวข้อการสอนรายสัปดาห์", "วันศุกร์ 13.00–16.00 น. · ห้อง 78-311")}
          <div class="schedule">${weeks}</div>
        </section>

        <section class="section" id="grading">
          ${head(5, "การวัดผล")}
          <div class="grading">
            <div class="card"><h3>สัดส่วนคะแนน</h3><div class="stack">${stack}</div>${grows}</div>
            <div class="card grade-note"><h3>แนวทางการตัดเกรด</h3><p class="big">${C.gradingNote}</p></div>
          </div>
        </section>

        <section class="section" id="instructors">
          ${head(6, "อาจารย์ผู้สอน")}
          <div class="people">${people}</div>
        </section>

        <section class="section" id="books">
          ${head(7, "ตำราอ่านประกอบ")}
          <div class="two-col">
            <div class="card"><h3>ตำราและแหล่งอ้างอิง</h3><ol class="refs">${C.textbooks.map((t) => `<li>${t}</li>`).join("")}</ol></div>
            <div class="card"><h3>หมายเหตุ</h3><ul class="refs">${C.notes.map((t) => `<li>${t}</li>`).join("")}</ul></div>
          </div>
        </section>
      </div>`;
  }

  /* ---------------- เร็ว ๆ นี้ ---------------- */
  const SOON = {
    slides: ["สไลด์ประกอบการเรียน", icon.slides, "สไลด์รายบทจะเปิดให้อ่านบนเว็บและดาวน์โหลดเป็น PDF เร็ว ๆ นี้"],
    docs: ["เอกสารประกอบการสอน", icon.doc, "เอกสารประกอบการสอน 13 บท พร้อมตัวอย่างคณิตศาสตร์ประยุกต์ จะเปิดให้อ่านบนเว็บเร็ว ๆ นี้"],
    exercises: ["แบบฝึกหัด", icon.code, "แบบฝึกหัดออกแบบ Prompt และเรียกใช้ LLM ผ่าน API จะเปิดให้ทำเร็ว ๆ นี้"]
  };
  function renderSoon(tab) {
    const [title, ic, text] = SOON[tab];
    app.innerHTML = `
      <div class="page soon-page">
        <div class="soon-icon">${ic}</div>
        <h1>${title}</h1>
        <p>${text}</p>
        ${seg("center")}
        <a class="btn primary" href="#plan">ดูแผนการสอน</a>
      </div>`;
  }

  /* ---------------- router ---------------- */
  function route() {
    const parts = (location.hash.replace(/^#\/?/, "") || "home").split("/");
    const tab = ["slides", "plan", "docs", "exercises"].includes(parts[0]) ? parts[0] : "home";
    document.querySelectorAll(".tab").forEach((t) => {
      const on = t.dataset.tab === tab;
      t.classList.toggle("active", on);
      t.setAttribute("aria-selected", on);
    });
    if (window.__heroUnmount) { window.__heroUnmount(); window.__heroUnmount = null; }
    window.__heroPending = null;
    clearTimeout(typingTimer);
    app.className = tab === "home" ? "" : "wrap";
    document.body.classList.toggle("is-home", tab === "home");

    if (tab === "home") { renderHome(); document.title = `${C.code} ${C.topicEn}`; }
    else if (tab === "plan") { renderPlan(); document.title = `แผนการสอน · ${C.code}`; }
    else { renderSoon(tab); document.title = `${SOON[tab][0]} · ${C.code}`; }
    window.scrollTo({ top: 0, behavior: "instant" });
  }
  window.addEventListener("hashchange", route);
  route();
})();
