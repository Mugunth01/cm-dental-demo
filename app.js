// Shared layout + behaviour for every page of the CM Dental Care sample site
(function () {
  const PHONE = "919894957985", PHONE_TXT = "98949 57985";
  const MAPS = "https://www.google.com/maps?cid=244008071632459874";
  const page = document.body.dataset.page;

  const LOGO = '<span class="mark"><svg width="22" height="22" viewBox="0 0 32 32" aria-hidden="true"><path d="M9 4c-3.5 0-6 2.8-6 6.6 0 3.4 1.4 5.6 2.4 8.3.9 2.6 1.2 5.6 2.3 7.9.6 1.2 1.9 1.4 2.6.2 1.2-2 1.4-6.4 3.7-6.4s2.5 4.4 3.7 6.4c.7 1.2 2 1 2.6-.2 1.1-2.3 1.4-5.3 2.3-7.9 1-2.7 2.4-4.9 2.4-8.3C29 6.8 26.5 4 23 4c-2.6 0-4.4 1.3-7 1.3S11.6 4 9 4z" fill="#fff"/></svg></span>';
  const BRAND = '<a class="brand" href="index.html">' + LOGO + '<span>CM Dental Care<small>Dental clinic</small></span></a>';
  const links = [["index.html", "Home", "home"], ["treatments.html", "Treatments", "treatments"], ["about.html", "Our dentist", "about"], ["faq.html", "FAQs", "faq"], ["contact.html", "Contact", "contact"]];
  const WA_IC = '<svg width="18" height="18" viewBox="0 0 24 24" fill="#25D366" aria-hidden="true"><path d="M12 2a10 10 0 00-8.6 15.1L2 22l5-1.3A10 10 0 1012 2zm5.3 14.2c-.2.6-1.3 1.2-1.8 1.2-.5.1-1 .2-3.3-.7-2.8-1.1-4.6-4-4.7-4.2-.1-.2-1.1-1.5-1.1-2.9s.7-2 1-2.3c.3-.3.6-.3.8-.3h.6c.2 0 .4 0 .6.5l.9 2.1c.1.2.1.4 0 .6l-.3.5-.4.5c-.1.1-.3.3-.1.6.2.3.8 1.3 1.7 2.1 1.2 1 2.1 1.3 2.4 1.5.3.1.5.1.7-.1l1-1.2c.2-.3.4-.2.7-.1l2 .9c.3.1.5.2.6.3.1.2.1.8-.1 1.4z"/></svg>';
  const PHONE_IC = '<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="#A47C4F" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M22 16.9v3a2 2 0 01-2.2 2 19.8 19.8 0 01-8.6-3.1 19.5 19.5 0 01-6-6A19.8 19.8 0 012.1 4.2 2 2 0 014.1 2h3a2 2 0 012 1.7c.1.9.4 1.8.7 2.7a2 2 0 01-.5 2.1L8 9.8a16 16 0 006 6l1.3-1.3a2 2 0 012.1-.4c.9.3 1.8.6 2.7.7a2 2 0 011.7 2z"/></svg>';

  document.body.insertAdjacentHTML("afterbegin",
    '<header class="nav"><div class="wrap">' + BRAND +
    '<nav aria-label="Main"><ul class="menu" id="menu">' + links.map(l => '<li><a href="' + l[0] + '"' + (l[2] === page ? ' aria-current="page"' : '') + '>' + l[1] + '</a></li>').join("") + '</ul></nav>' +
    '<div class="nav-right"><a class="nav-phone" href="tel:+' + PHONE + '">' + PHONE_IC + PHONE_TXT + '</a><a class="btn btn-primary" href="contact.html#book">Book appointment</a>' +
    '<button class="burger" aria-label="Open menu" aria-expanded="false" aria-controls="menu"><span></span><span></span><span></span></button></div>' +
    '</div></header>');

  document.body.insertAdjacentHTML("beforeend",
    '<footer class="foot"><div class="wrap"><div class="grid">' +
    '<div>' + BRAND + '<p>Gentle, modern dental care for the whole family. Open seven days a week, with evening appointments.</p></div>' +
    '<div><h4>Clinic</h4><ul>' + links.map(l => '<li><a href="' + l[0] + '">' + l[1] + '</a></li>').join("") + '<li><a href="contact.html#book">Book appointment</a></li></ul></div>' +
    '<div><h4>Treatments</h4><ul><li><a href="treatments.html#braces">Braces</a></li><li><a href="treatments.html#rct">Root canal</a></li><li><a href="treatments.html#cleaning">Cleaning</a></li><li><a href="treatments.html#wisdom">Wisdom tooth</a></li><li><a href="treatments.html#restore">Crowns &amp; bridges</a></li><li><a href="treatments.html#kids">Kids</a></li></ul></div>' +
    '<div><h4>Visit</h4><ul><li>188 B, Pollachi Main Rd, opp. Abinand Hospital, Sundarapuram, Coimbatore 641024</li><li><a href="tel:+' + PHONE + '">+91 ' + PHONE_TXT + '</a></li><li><a href="https://wa.me/' + PHONE + '" target="_blank" rel="noopener">WhatsApp us</a></li><li><a href="' + MAPS + '" target="_blank" rel="noopener">Get directions</a></li></ul></div>' +
    '</div><div class="bottom">© 2026 CM Dental Care. All rights reserved.</div></div></footer>' +
    '<div class="mbar' + (page === "contact" ? " two" : "") + '"><a class="btn btn-outline" href="tel:+' + PHONE + '">Call</a><a class="btn btn-outline" href="https://wa.me/' + PHONE + '" target="_blank" rel="noopener">' + WA_IC + 'WhatsApp</a>' + (page === "contact" ? "" : '<a class="btn btn-primary" href="contact.html#book">Book now</a>') + '</div>');

  const burger = document.querySelector(".burger"), menu = document.getElementById("menu");
  burger.addEventListener("click", () => { const o = menu.classList.toggle("open"); burger.setAttribute("aria-expanded", o); });

  // time in Coimbatore (IST) and clinic hours from the Google listing
  const CLOSE = [21.5, 22, 21.5, 21.5, 21.5, 21.5, 22], OPEN = 9.5; // Sun..Sat
  const DN = ["Sunday", "Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday"];
  const fmt = h => { const hr = Math.floor(h), m = Math.round((h - hr) * 60); return (((hr + 11) % 12) + 1) + (m ? ":" + String(m).padStart(2, "0") : "") + (hr >= 12 ? " pm" : " am"); };
  const n0 = new Date(), now = new Date(n0.getTime() + (n0.getTimezoneOffset() + 330) * 60000);
  const hNow = now.getHours() + now.getMinutes() / 60, dNow = now.getDay();
  const isOpen = hNow >= OPEN && hNow < CLOSE[dNow];

  document.querySelectorAll("[data-status]").forEach(el => {
    el.querySelector(".txt").textContent = isOpen ? "Open now, until " + fmt(CLOSE[dNow]) : (hNow < OPEN ? "Opens today at 9:30 am" : "Closed now, opens 9:30 am tomorrow");
    if (!isOpen) el.querySelector(".dot").classList.add("closed");
  });
  document.querySelectorAll("[data-closing]").forEach(el => { el.textContent = isOpen ? "We're open until " + fmt(CLOSE[dNow]) + " today." : "We open at 9:30 am."; });
  document.querySelectorAll("[data-today]").forEach(el => { el.textContent = (isOpen ? "Open now, " : "Today, ") + "9:30 am – " + fmt(CLOSE[dNow]); });
  document.querySelectorAll("[data-hours]").forEach(tb => {
    [1, 2, 3, 4, 5, 6, 0].forEach(d => {
      const tr = document.createElement("tr"); if (d === dNow) tr.className = "today";
      tr.innerHTML = "<td>" + DN[d] + (d === dNow ? " (today)" : "") + "</td><td>9:30 am – " + fmt(CLOSE[d]) + "</td>"; tb.appendChild(tr);
    });
  });

  // booking widget
  const form = document.getElementById("bookForm");
  if (form) {
    const daysEl = document.getElementById("days"), sd = document.getElementById("slotsDay"), se = document.getElementById("slotsEve");
    let selDate = null, selTime = null;
    const dates = [...Array(10)].map((_, i) => { const d = new Date(now); d.setHours(0, 0, 0, 0); d.setDate(d.getDate() + i); return d; });
    const pre = new URLSearchParams(location.search).get("t");
    if (pre) { const s = document.getElementById("treat"); [...s.options].forEach(o => { if (o.dataset.k === pre) o.selected = true; }); }
    function pickDay(i, btn) {
      [...daysEl.children].forEach(c => c.setAttribute("aria-pressed", "false")); btn.setAttribute("aria-pressed", "true");
      selDate = dates[i]; selTime = null; sd.innerHTML = ""; se.innerHTML = "";
      for (let h = OPEN; h <= CLOSE[selDate.getDay()] - 1; h += 0.5) {
        if (i === 0 && h <= hNow + 0.5) continue;
        const b = document.createElement("button"); b.type = "button"; b.className = "slot";
        b.textContent = fmt(h).replace(/^(\d+) /, "$1:00 "); b.setAttribute("aria-label", fmt(h)); b.setAttribute("aria-pressed", "false");
        b.onclick = () => { form.querySelectorAll(".slot").forEach(s => s.setAttribute("aria-pressed", "false")); b.setAttribute("aria-pressed", "true"); selTime = h; };
        (h < 17 ? sd : se).appendChild(b);
      }
      if (!sd.children.length) sd.innerHTML = '<span class="muted" style="font-size:14px">No more daytime slots today</span>';
    }
    dates.forEach((d, i) => {
      const b = document.createElement("button"); b.type = "button"; b.className = "day";
      b.innerHTML = (i === 0 ? "Today" : DN[d.getDay()].slice(0, 3)) + "<b>" + d.getDate() + "</b>";
      b.setAttribute("aria-pressed", "false"); b.setAttribute("aria-label", DN[d.getDay()] + " " + d.getDate());
      b.onclick = () => pickDay(i, b); daysEl.appendChild(b);
    });
    const start = hNow < CLOSE[dNow] - 1 ? 0 : 1; pickDay(start, daysEl.children[start]);

    const done = document.getElementById("done"), err = document.getElementById("err");
    form.addEventListener("submit", e => {
      e.preventDefault();
      const name = document.getElementById("name").value.trim(), phone = document.getElementById("phone").value.replace(/\D/g, "");
      if (selTime === null) { err.textContent = "Choose a time slot to continue."; return; }
      if (!name) { err.textContent = "Enter your name so the clinic knows who is coming."; document.getElementById("name").focus(); return; }
      if (phone.length < 10) { err.textContent = "Enter a 10-digit mobile number for the confirmation message."; document.getElementById("phone").focus(); return; }
      err.textContent = "";
      const treat = document.getElementById("treat").value;
      const dStr = DN[selDate.getDay()] + ", " + selDate.getDate() + " " + selDate.toLocaleString("en-IN", { month: "short" });
      const esc = s => s.replace(/[<&]/g, c => c === "<" ? "&lt;" : "&amp;");
      document.getElementById("summary").innerHTML = "<div><span>Day</span><b>" + dStr + "</b></div><div><span>Time</span><b>" + fmt(selTime) + "</b></div><div><span>For</span><b>" + esc(treat) + "</b></div><div><span>Name</span><b>" + esc(name) + "</b></div>";
      const msg = "Hello CM Dental Care, I'd like to book an appointment.\nName: " + name + "\nMobile: " + phone + "\nFor: " + treat + "\nDay: " + dStr + "\nTime: " + fmt(selTime);
      document.getElementById("waBtn").href = "https://wa.me/" + PHONE + "?text=" + encodeURIComponent(msg);
      form.style.display = "none"; done.classList.add("show");
    });
    document.getElementById("again").onclick = () => { done.classList.remove("show"); form.style.display = "block"; };
  }

  // entry intro: plays once per visit, skipped for reduced motion
  const intro = document.getElementById("intro");
  if (intro) {
    let seen = false; try { seen = sessionStorage.getItem("cm-intro") === "1"; sessionStorage.setItem("cm-intro", "1"); } catch (e) {}
    if (seen || matchMedia("(prefers-reduced-motion: reduce)").matches) intro.remove();
    else { document.documentElement.classList.add("intro-on"); const end = () => { intro.classList.add("out"); document.documentElement.classList.remove("intro-on"); setTimeout(() => intro.remove(), 900); };
      setTimeout(end, 2300); intro.addEventListener("click", end); }
  }
  // hero glass cards drift slightly with the pointer
  const floats = document.querySelectorAll(".float");
  if (floats.length && matchMedia("(pointer: fine)").matches && !matchMedia("(prefers-reduced-motion: reduce)").matches)
    addEventListener("pointermove", e => { const x = e.clientX / innerWidth - .5, y = e.clientY / innerHeight - .5; floats.forEach((f, i) => { const k = (i + 1) * 9; f.style.transform = "translate(" + (x * k) + "px," + (y * k) + "px)"; }); });
  document.querySelectorAll('[data-todo="instagram"]').forEach(l => l.addEventListener("click", e => e.preventDefault()));
})();
