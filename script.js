(function () {
  const $ = (id) => document.getElementById(id);
  const el = (tag, cls, text) => {
    const n = document.createElement(tag);
    if (cls) n.className = cls;
    if (text !== undefined) n.textContent = text;
    return n;
  };
  // Turns **bold** in text into <strong> without using innerHTML.
  const rich = (parent, text) => {
    text.split("**").forEach((part, i) => {
      if (!part) return;
      parent.appendChild(i % 2 ? el("strong", "", part) : document.createTextNode(part));
    });
  };
  const link = (l) => {
    const a = el("a", "", l.label);
    a.href = l.url;
    if (!l.url.startsWith("mailto:")) { a.target = "_blank"; a.rel = "noopener"; }
    return a;
  };

  const P = window.PROFILE;
  $("name").textContent = P.name;
  $("role").textContent = P.role;
  $("where").textContent = P.location;
  $("about").textContent = P.about;
  $("nav-name").textContent = P.name.split(" ")[0];
  P.links.filter((l) => l.url).forEach((l) => {
    const li = el("li"); li.appendChild(link(l)); $("links").appendChild(li);
  });
  P.highlights.forEach((h) => {
    const li = el("li");
    li.appendChild(el("strong", "", h.value));
    li.appendChild(el("span", "", h.label));
    $("stats").appendChild(li);
  });

  window.EXPERIENCE.forEach((job) => {
    const box = el("article", "job");
    const head = el("div", "job-head");
    head.appendChild(el("h3", "", job.company));
    head.appendChild(el("span", "muted", job.place));
    box.appendChild(head);
    job.roles.forEach((r) => {
      const role = el("div", "role-block");
      const top = el("div", "role-head");
      top.appendChild(el("h4", "", r.title));
      top.appendChild(el("span", "muted", r.period));
      role.appendChild(top);
      if (r.bullets.length) {
        const ul = el("ul");
        r.bullets.forEach((b) => { const li = el("li"); rich(li, b); ul.appendChild(li); });
        role.appendChild(ul);
      }
      box.appendChild(role);
    });
    $("exp").appendChild(box);
  });

  window.PROJECTS.forEach((p) => {
    const li = el("li", "card");
    li.appendChild(el("h3", "", p.title));
    li.appendChild(el("p", "", p.summary));
    const tags = el("ul", "tags");
    (p.tools || []).forEach((t) => tags.appendChild(el("li", "", t)));
    li.appendChild(tags);
    const live = (p.links || []).filter((l) => l.url);
    if (live.length) {
      const row = el("div", "row");
      live.forEach((l) => row.appendChild(link(l)));
      li.appendChild(row);
    }
    $("proj").appendChild(li);
  });

  window.EDUCATION.forEach((e) => {
    const box = el("article", "job");
    const head = el("div", "job-head");
    head.appendChild(el("h3", "", e.school));
    head.appendChild(el("span", "muted", e.period));
    box.appendChild(head);
    box.appendChild(el("p", "", e.degree));
    box.appendChild(el("p", "muted", e.place));
    $("edu").appendChild(box);
  });

  P.skills.forEach((s) => {
    $("skill").appendChild(el("dt", "", s.group));
    $("skill").appendChild(el("dd", "", s.items.join(", ")));
  });

  $("year").textContent = new Date().getFullYear();
})();
