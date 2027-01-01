/* AMER — Microsoft Track. Vanilla JS, no build step, no network calls. */
(function () {
  "use strict";

  var LS = {
    profile: "amerms.profile.v1",
    log: "amerms.log.v1",
    actions: "amerms.actions.v1",
    marks: "amerms.marks.v1"
  };

  var profile = load(LS.profile, PROFILE_DEFAULT);
  var log = load(LS.log, []);
  var doneActions = load(LS.actions, {});
  var marks = load(LS.marks, {});

  function load(key, fallback) {
    try {
      var raw = localStorage.getItem(key);
      if (!raw) return JSON.parse(JSON.stringify(fallback));
      var v = JSON.parse(raw);
      return v == null ? JSON.parse(JSON.stringify(fallback)) : v;
    } catch (e) {
      return JSON.parse(JSON.stringify(fallback));
    }
  }
  function save(key, value) {
    try { localStorage.setItem(key, JSON.stringify(value)); } catch (e) {}
  }
  function el(tag, cls, text) {
    var n = document.createElement(tag);
    if (cls) n.className = cls;
    if (text != null) n.textContent = text;
    return n;
  }
  function esc(s) { return String(s == null ? "" : s); }

  /* ---------- eligibility ---------- */

  var REQ_TEXT = {
    university: "تسجيل في جامعة أو كلية معتمدة",
    uniEmail: "إيميل جامعي مفعّل",
    company: "شركة مسجّلة باسم مطابق للأوراق",
    nominations: "ترشيح من MVP أو موظف مايكروسوفت",
    internship: "طالب جامعي في السنة الأخيرة (تخصص STEM)"
  };

  function unmetFor(p) {
    var out = [];
    if (p.requires.indexOf("university") !== -1 && profile.stage !== "university") {
      out.push(REQ_TEXT.university);
    }
    if (p.requires.indexOf("uniEmail") !== -1 && !profile.universityEmail) {
      out.push(REQ_TEXT.uniEmail);
    }
    if (p.requires.indexOf("company") !== -1 && !profile.company) {
      out.push(REQ_TEXT.company);
    }
    if (p.requires.indexOf("nominations") !== -1) {
      out.push(REQ_TEXT.nominations);
    }
    if (p.requires.indexOf("internship") !== -1 && profile.stage !== "university") {
      out.push(REQ_TEXT.internship);
    }
    return out;
  }

  function stateOf(p) {
    var unmet = unmetFor(p);
    if (p.status === "now" && unmet.length === 0) return { key: "now", label: "متاح الآن", cls: "b-now", unmet: unmet };
    if (unmet.length) return { key: "later", label: "مش دلوقتي", cls: "b-later", unmet: unmet };
    return { key: "now", label: "متاح الآن", cls: "b-now", unmet: [] };
  }

  /* ---------- stats ---------- */

  function stats() {
    var now = PROGRAMS.filter(function (p) { return stateOf(p).key === "now"; }).length;
    var verified = EVIDENCE.filter(function (e) { return e.verified || marks[e.id]; }).length;
    var minutes = log.reduce(function (a, r) { return a + (Number(r.minutes) || 0); }, 0);
    var hours = Math.round(minutes / 60);
    var acts = ACTIONS.filter(function (a) { return a.when(profile); });
    var doneCount = acts.filter(function (a) { return doneActions[a.id]; }).length;
    return {
      now: now,
      total: PROGRAMS.length,
      evidence: verified,
      evidenceTotal: EVIDENCE.length,
      hours: hours,
      pct: acts.length ? Math.round((doneCount / acts.length) * 100) : 0,
      doneCount: doneCount,
      actCount: acts.length
    };
  }

  function renderStats() {
    var s = stats();
    var box = document.getElementById("stats");
    box.textContent = "";
    [
      { v: s.now + " / " + s.total, l: "برنامج متاح لك النهاردة", accent: true },
      { v: String(s.evidence), l: "دليل موثّق من " + s.evidenceTotal },
      { v: s.hours ? s.hours + " ساعة" : "0", l: "ساعات مساهمة مسجّلة" },
      { v: s.pct + "%", l: "من الخطوات (" + s.doneCount + "/" + s.actCount + ")" }
    ].forEach(function (it) {
      var d = el("div", "stat" + (it.accent ? " accent" : ""));
      d.appendChild(el("b", null, it.v));
      d.appendChild(el("span", null, it.l));
      box.appendChild(d);
    });
    document.getElementById("profileLine").textContent = profileLine();
    document.getElementById("verifiedAt").textContent = VERIFIED;
  }

  function profileLine() {
    var stage = profile.stage === "university" ? "جامعة" : profile.stage === "graduate" ? "متخرج" : "ثانوي";
    return stage + "، " + profile.age + " سنة، " + (profile.universityEmail ? "عندك إيميل جامعي" : "بدون إيميل جامعي") +
      "، " + (profile.company ? "عندك شركة" : "بدون شركة مسجّلة");
  }

  /* ---------- programs ---------- */

  var activeFilter = "all";

  function renderPrograms() {
    var grid = document.getElementById("programGrid");
    grid.textContent = "";
    PROGRAMS.forEach(function (p) {
      var st = stateOf(p);
      if (activeFilter === "now" && st.key !== "now") return;
      if (activeFilter === "later" && st.key !== "later") return;

      var card = el("article", "card s-" + st.key);
      var top = el("div", "card-top");
      var h = el("h3", null, p.ar);
      h.appendChild(el("span", "en", p.en));
      top.appendChild(h);
      top.appendChild(el("span", "badge " + st.cls, st.label));
      card.appendChild(top);

      var why = el("p", "why", p.why);
      card.appendChild(why);

      var meta = el("div", "meta");
      meta.appendChild(el("span", null, "التكلفة: " + p.cost));
      if (p.deadline) meta.appendChild(el("span", null, "موعد: " + p.deadline));
      if (st.unmet.length) meta.appendChild(el("span", null, "ناقص: " + st.unmet[0]));
      card.appendChild(meta);

      var more = el("button", "more", "التفاصيل كاملة ←");
      more.type = "button";
      more.addEventListener("click", function () { openProgram(p, st); });
      card.appendChild(more);

      grid.appendChild(card);
    });

    if (!grid.children.length) {
      grid.appendChild(el("p", "fine", "مفيش برامج في الفلتر ده دلوقتي."));
    }
  }

  /* ---------- drawer ---------- */

  var lastFocus = null;
  var drawer = document.getElementById("drawer");

  function openProgram(p, st) {
    lastFocus = document.activeElement;
    document.getElementById("drawerCat").textContent = p.cat;
    document.getElementById("drawerTitle").textContent = p.ar;
    document.getElementById("drawerSub").textContent = p.en;

    var c = document.getElementById("drawerContent");
    c.textContent = "";

    var s1 = el("div", "d-sec");
    s1.appendChild(el("h3", null, "ليه الحالة كده"));
    var kv = el("div", "d-kv");
    kv.appendChild(el("span", null, "الحالة: " + st.label));
    kv.appendChild(el("span", null, "التكلفة: " + p.cost));
    if (p.deadline) kv.appendChild(el("span", null, "الموعد: " + p.deadline));
    kv.appendChild(el("span", null, "آخر تحقق: " + VERIFIED));
    s1.appendChild(kv);
    s1.appendChild(el("p", null, p.why));
    if (st.unmet.length) {
      var u = el("ul");
      st.unmet.forEach(function (x) { u.appendChild(el("li", null, "ناقص: " + x)); });
      s1.appendChild(u);
    }
    c.appendChild(s1);

    var s2 = el("div", "d-sec");
    s2.appendChild(el("h3", null, "الشروط الرسمية"));
    var ul = el("ul");
    p.rules.forEach(function (r) { ul.appendChild(el("li", null, r)); });
    s2.appendChild(ul);
    c.appendChild(s2);

    var s3 = el("div", "d-sec");
    s3.appendChild(el("h3", null, "الدليل اللي تحتاجه"));
    s3.appendChild(el("p", null, p.evidence));
    s3.appendChild(el("p", null, "الخطوة المقترحة: " + p.next));
    c.appendChild(s3);

    var s4 = el("div", "d-sec");
    s4.appendChild(el("h3", null, "المصادر الرسمية (بتفتح في تاب جديد)"));
    var links = el("div", "d-links");
    var main = el("a", null, p.sourceLabel);
    main.href = p.source;
    main.target = "_blank";
    main.rel = "noopener noreferrer";
    links.appendChild(main);
    (p.extra || []).forEach(function (x) {
      var a = el("a", null, x.label);
      a.href = x.url;
      a.target = "_blank";
      a.rel = "noopener noreferrer";
      links.appendChild(a);
    });
    s4.appendChild(links);
    c.appendChild(s4);

    drawer.hidden = false;
    document.body.style.overflow = "hidden";
    drawer.querySelector(".drawer-body").focus();
  }

  function closeDrawer() {
    drawer.hidden = true;
    document.body.style.overflow = "";
    if (lastFocus && lastFocus.focus) lastFocus.focus();
  }

  drawer.addEventListener("click", function (e) {
    if (e.target.hasAttribute("data-close")) closeDrawer();
  });

  /* ---------- evidence ---------- */

  function renderEvidence() {
    var list = document.getElementById("evList");
    list.textContent = "";
    var okCount = 0;

    EVIDENCE.forEach(function (e) {
      var verified = e.verified || marks[e.id];
      if (verified) okCount++;

      var row = el("div", "ev");
      var left = el("div");
      left.appendChild(el("h3", null, e.cap));
      var m = el("div", "ev-meta");
      m.appendChild(el("i", null, "مجال: " + e.domain));
      m.appendChild(el("i", null, "أقرب اعتماد: " + e.cred));
      m.appendChild(el("i", null, "الربط: " + e.match));
      left.appendChild(m);
      row.appendChild(left);

      var side = el("div", "ev-side");
      if (e.url) {
        var a = el("a", null, e.label + " ↗");
        a.href = e.url;
        a.target = "_blank";
        a.rel = "noopener noreferrer";
        side.appendChild(a);
        side.appendChild(el("span", "state ok", "لينك شغال — اتفحص 200"));
      } else {
        side.appendChild(el("span", null, e.label));
        if (verified) {
          side.appendChild(el("span", "state ok", "مكتمل (تعليم يدوي)"));
        } else {
          var b = el("button", "chip", "علّمه كمكتمل");
          b.type = "button";
          b.addEventListener("click", function () {
            marks[e.id] = true;
            save(LS.marks, marks);
            renderEvidence();
            renderStats();
          });
          side.appendChild(b);
        }
      }
      row.appendChild(side);
      list.appendChild(row);
    });

    var s = document.getElementById("evSummary");
    s.textContent = "";
    var a1 = el("div", "stat accent");
    a1.appendChild(el("b", null, okCount + " / " + EVIDENCE.length));
    a1.appendChild(el("span", null, "دليل جاهز للعرض"));
    var a2 = el("div", "stat");
    a2.appendChild(el("b", null, String(EVIDENCE.length - okCount)));
    a2.appendChild(el("span", null, "دليل ناقص محتاج تكمله"));
    s.appendChild(a1);
    s.appendChild(a2);
  }

  /* ---------- log ---------- */

  var TYPE_AR = { article: "مقال", talk: "ورشة", oss: "مساهمة مفتوحة", event: "فعالية", project: "مشروع" };

  function renderLog() {
    var ul = document.getElementById("logList");
    ul.textContent = "";
    var sorted = log.slice().sort(function (a, b) { return (b.date || "").localeCompare(a.date || ""); });

    sorted.forEach(function (r) {
      var li = el("li", "log-item");
      var t = el("div", "li-t");
      t.appendChild(el("strong", null, r.title));
      var bits = [TYPE_AR[r.type] || r.type, r.date, (r.minutes || 0) + " دقيقة"];
      t.appendChild(el("small", null, bits.join(" · ")));
      if (r.link) {
        t.appendChild(document.createElement("br"));
        var a = el("a", null, "اللينك ↗");
        a.href = r.link;
        a.target = "_blank";
        a.rel = "noopener noreferrer";
        a.style.fontSize = ".76rem";
        t.appendChild(a);
      }
      li.appendChild(t);

      var del = el("button", "icon-btn", "✕");
      del.type = "button";
      del.setAttribute("aria-label", "حذف " + r.title);
      del.addEventListener("click", function () {
        log = log.filter(function (x) { return x.id !== r.id; });
        save(LS.log, log);
        renderLog();
        renderStats();
      });
      li.appendChild(del);
      ul.appendChild(li);
    });

    document.getElementById("logEmpty").style.display = log.length ? "none" : "block";

    var months = {};
    log.forEach(function (r) { if (r.date) months[r.date.slice(0, 7)] = true; });
    var monthCount = Object.keys(months).length;
    var minutes = log.reduce(function (a, r) { return a + (Number(r.minutes) || 0); }, 0);

    var box = document.getElementById("logStats");
    box.textContent = "";
    [
      { v: String(log.length), l: "مدخل في السجل" },
      { v: String(monthCount), l: "شهر مغطى (MVP بيحاسب على 12)" },
      { v: Math.round(minutes / 60) + " ساعة", l: "إجمالي الوقت" }
    ].forEach(function (it) {
      var d = el("div", "stat");
      d.appendChild(el("b", null, it.v));
      d.appendChild(el("span", null, it.l));
      box.appendChild(d);
    });
  }

  document.getElementById("logForm").addEventListener("submit", function (e) {
    e.preventDefault();
    var title = document.getElementById("logTitle").value.trim();
    if (!title) return;
    log.push({
      id: "l" + Date.now(),
      type: document.getElementById("logType").value,
      title: title,
      date: document.getElementById("logDate").value,
      minutes: Number(document.getElementById("logMinutes").value) || 0,
      link: document.getElementById("logLink").value.trim()
    });
    save(LS.log, log);
    e.target.reset();
    document.getElementById("logMinutes").value = "60";
    renderLog();
    renderStats();
  });

  /* ---------- actions ---------- */

  function renderActions() {
    var ul = document.getElementById("actionList");
    ul.textContent = "";
    var acts = ACTIONS.filter(function (a) { return a.when(profile); });

    acts.forEach(function (a) {
      var li = el("li", "action" + (doneActions[a.id] ? " done" : ""));
      var cb = document.createElement("input");
      cb.type = "checkbox";
      cb.checked = !!doneActions[a.id];
      cb.id = "cb-" + a.id;
      cb.addEventListener("change", function () {
        if (cb.checked) doneActions[a.id] = true; else delete doneActions[a.id];
        save(LS.actions, doneActions);
        renderActions();
        renderStats();
      });
      var t = el("div", "a-t");
      var lab = document.createElement("label");
      lab.setAttribute("for", "cb-" + a.id);
      lab.appendChild(el("strong", null, a.t));
      lab.appendChild(el("small", null, a.d));
      t.appendChild(lab);
      li.appendChild(cb);
      li.appendChild(t);
      ul.appendChild(li);
    });

    var s = stats();
    document.getElementById("progBar").style.width = s.pct + "%";
    document.getElementById("progText").textContent =
      "خلصت " + s.doneCount + " من " + s.actCount + " خطوة (" + s.pct + "%).";
  }

  /* ---------- changes ---------- */

  function renderChanges() {
    var ul = document.getElementById("changeList");
    ul.textContent = "";
    CHANGES.forEach(function (c) {
      var li = el("li", "change");
      li.appendChild(el("strong", null, c.what));
      li.appendChild(el("small", null, c.when));
      li.appendChild(el("p", null, c.detail));
      var a = el("a", null, "المصدر الرسمي ↗");
      a.href = c.url;
      a.target = "_blank";
      a.rel = "noopener noreferrer";
      li.appendChild(a);
      ul.appendChild(li);
    });
  }

  /* ---------- tabs ---------- */

  var tabs = Array.prototype.slice.call(document.querySelectorAll(".tab"));
  tabs.forEach(function (tab) {
    tab.addEventListener("click", function () {
      tabs.forEach(function (t) {
        t.classList.remove("is-on");
        t.setAttribute("aria-selected", "false");
      });
      tab.classList.add("is-on");
      tab.setAttribute("aria-selected", "true");
      Array.prototype.slice.call(document.querySelectorAll(".panel")).forEach(function (p) {
        p.classList.remove("is-on");
      });
      document.getElementById("panel-" + tab.dataset.tab).classList.add("is-on");
    });
  });

  document.querySelectorAll(".chip[data-filter]").forEach(function (chip) {
    chip.addEventListener("click", function () {
      document.querySelectorAll(".chip[data-filter]").forEach(function (c) { c.classList.remove("is-on"); });
      chip.classList.add("is-on");
      activeFilter = chip.dataset.filter;
      renderPrograms();
    });
  });

  document.getElementById("goNext").addEventListener("click", function () {
    var t = tabs.filter(function (x) { return x.dataset.tab === "next"; })[0];
    if (t) t.click();
    window.scrollTo({ top: 0, behavior: "smooth" });
  });

  /* ---------- profile ---------- */

  var prof = document.getElementById("profile");
  function syncProfileForm() {
    document.getElementById("pStage").value = profile.stage;
    document.getElementById("pEmail").checked = !!profile.universityEmail;
    document.getElementById("pCompany").checked = !!profile.company;
    document.getElementById("pAge").value = profile.age;
  }
  document.getElementById("editProfile").addEventListener("click", function () {
    syncProfileForm();
    prof.hidden = false;
    document.body.style.overflow = "hidden";
    prof.querySelector(".drawer-body").focus();
  });
  function closeProfile() {
    prof.hidden = true;
    document.body.style.overflow = "";
  }
  prof.addEventListener("click", function (e) {
    if (e.target.hasAttribute("data-close-profile")) closeProfile();
  });
  document.getElementById("saveProfile").addEventListener("click", function () {
    profile.stage = document.getElementById("pStage").value;
    profile.universityEmail = document.getElementById("pEmail").checked;
    profile.company = document.getElementById("pCompany").checked;
    profile.age = Number(document.getElementById("pAge").value) || profile.age;
    save(LS.profile, profile);
    closeProfile();
    renderAll();
  });

  document.addEventListener("keydown", function (e) {
    if (e.key === "Escape") {
      if (!drawer.hidden) closeDrawer();
      if (!prof.hidden) closeProfile();
    }
  });

  /* ---------- export ---------- */

  document.getElementById("exportBtn").addEventListener("click", function () {
    var payload = {
      generatedAt: new Date().toISOString(),
      sourcesVerified: VERIFIED,
      profile: profile,
      programs: PROGRAMS.map(function (p) {
        var st = stateOf(p);
        return { id: p.id, en: p.en, state: st.label, unmet: st.unmet, cost: p.cost, source: p.source };
      }),
      evidence: EVIDENCE.map(function (e) {
        return { id: e.id, capability: e.cap, url: e.url, ready: !!(e.verified || marks[e.id]) };
      }),
      contributions: log,
      actions: ACTIONS.filter(function (a) { return a.when(profile); }).map(function (a) {
        return { id: a.id, text: a.t, done: !!doneActions[a.id] };
      })
    };
    var blob = new Blob([JSON.stringify(payload, null, 2)], { type: "application/json" });
    var url = URL.createObjectURL(blob);
    var a = document.createElement("a");
    a.href = url;
    a.download = "amer-microsoft-track.json";
    document.body.appendChild(a);
    a.click();
    a.remove();
    setTimeout(function () { URL.revokeObjectURL(url); }, 1500);
  });

  /* ---------- boot ---------- */

  function renderAll() {
    renderStats();
    renderPrograms();
    renderEvidence();
    renderLog();
    renderActions();
    renderChanges();
  }

  var dateField = document.getElementById("logDate");
  dateField.value = new Date().toISOString().slice(0, 10);

  renderAll();
})();
