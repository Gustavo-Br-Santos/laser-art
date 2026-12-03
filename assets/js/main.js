/* ============================================================
   Fiber Arte | scripts do site
   Os textos, contatos e produtos ficam em assets/js/config.js
   ============================================================ */
(function () {
  "use strict";

  document.documentElement.classList.remove("no-js");

  var cfg = window.SITE_CONFIG || {};
  var reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  function get(path) {
    return path.split(".").reduce(function (o, k) { return o == null ? undefined : o[k]; }, cfg);
  }

  function whatsappUrl(msg) {
    var c = cfg.contato || {};
    var text = encodeURIComponent(msg || c.whatsappTexto || "");
    return "https://wa.me/" + (c.whatsapp || "") + (text ? "?text=" + text : "");
  }

  /* ---------- Textos vindos da configuração ---------- */
  document.querySelectorAll("[data-config]").forEach(function (el) {
    var v = get(el.getAttribute("data-config"));
    if (typeof v === "string" && v) el.textContent = v;
  });
  if (cfg.marca && cfg.marca.nome) {
    document.title = cfg.marca.nome + " | Gravação a laser em metal";
  }

  /* ---------- Links de contato e lojas ---------- */
  document.querySelectorAll(".js-whatsapp").forEach(function (el) {
    el.href = whatsappUrl(el.getAttribute("data-msg"));
    el.target = "_blank";
    el.rel = "noopener";
  });
  function setLink(id, url) {
    var el = document.getElementById(id);
    if (el && url) el.href = url;
  }
  if (cfg.contato) {
    setLink("link-email", "mailto:" + cfg.contato.email);
    setLink("link-instagram", cfg.contato.instagram);
  }
  if (cfg.lojas) {
    setLink("link-shopee", cfg.lojas.shopee);
    setLink("link-ml", cfg.lojas.mercadoLivre);
  }
  var ano = document.getElementById("ano");
  if (ano) ano.textContent = new Date().getFullYear();

  /* ---------- Menu mobile ---------- */
  var nav = document.querySelector(".nav");
  var toggle = document.querySelector(".nav__toggle");
  if (toggle) {
    toggle.addEventListener("click", function () {
      var open = nav.classList.toggle("is-open");
      toggle.setAttribute("aria-expanded", String(open));
    });
    nav.querySelectorAll(".nav__menu a").forEach(function (a) {
      a.addEventListener("click", function () {
        nav.classList.remove("is-open");
        toggle.setAttribute("aria-expanded", "false");
      });
    });
  }

  /* ---------- Galeria de produtos (sem carrossel) ---------- */
  var ICONS = {
    todos: '<path d="M4 4h7v7H4zM13 4h7v7h-7zM4 13h7v7H4zM13 13h7v7h-7z"/>',
    personalizadas: '<path d="M12 3l2.6 5.6 6 .7-4.5 4.1 1.2 6L12 16.4 6.7 19.4l1.2-6L3.4 9.3l6-.7z"/>',
    lembrancas: '<path d="M4 10h16v10H4zM2 7h20v3H2zM12 7v13M12 7c-2-4-6-4-6-1.5S10 7 12 7zm0 0c2-4 6-4 6-1.5S14 7 12 7z"/>',
    eventos: '<path d="M8 3v3M16 3v3M4 7h16v13H4zM4 11h16M9 15l2 2 4-4"/>',
    corporativo: '<path d="M3 8h18v12H3zM8 8V5h8v3M3 13h18"/>',
    pets: '<circle cx="7" cy="9" r="2"/><circle cx="12" cy="6.5" r="2"/><circle cx="17" cy="9" r="2"/><path d="M12 12c-3 0-5.5 3.5-5.5 5.5S9 20 12 19.2c3 .8 5.5.3 5.5-1.7S15 12 12 12z"/>',
    ferramentas: '<path d="M14.7 6.3a4 4 0 0 0-5.4 5.2L3 17.8 6.2 21l6.3-6.3a4 4 0 0 0 5.2-5.4l-2.6 2.6-2.5-.6-.6-2.5z"/>',
  };
  function icon(id) {
    return '<svg viewBox="0 0 24 24" aria-hidden="true">' + (ICONS[id] || ICONS.todos) + "</svg>";
  }

  // Quantas colunas o grid está usando agora (muda com o tamanho da tela).
  function gridCols(el) {
    var t = getComputedStyle(el).gridTemplateColumns;
    return t && t !== "none" ? t.split(" ").length : 1;
  }

  /*
   * Monta a galeria em mosaico: o primeiro item ganha destaque (2x2) e um
   * cartão de chamada fecha a última linha, para o grid nunca ter buracos.
   */
  function Gallery(el, opts) {
    this.el = el;
    this.opts = opts;
    this.items = [];
    var self = this;
    var t;
    window.addEventListener("resize", function () {
      clearTimeout(t);
      t = setTimeout(function () { if (self.cols !== gridCols(self.el)) self.render(self.items, true); }, 150);
    });
  }
  Gallery.prototype.render = function (items, quiet) {
    var self = this;
    var o = this.opts;
    this.items = items;
    this.el.innerHTML = "";
    this.cols = gridCols(this.el);
    var cols = this.cols;
    var n = items.length;
    var feature = cols >= 3 && n - 1 >= 2 * (cols - 2);
    var used = feature ? n + 3 : n;
    var rest = used % cols;
    var ctaSpan = rest ? cols - rest : cols;

    var html = items.map(function (it, i) {
      var big = feature && i === 0;
      return (
        '<button type="button" class="tile' + (big ? " tile--big" : "") + '" data-i="' + i + '" style="--d:' + (quiet ? 0 : i * 45) + 'ms">' +
          '<span class="tile__media"><img src="' + it.imagem + '" alt="' + it.titulo + '" loading="lazy" width="800" height="800"></span>' +
          '<span class="tile__info">' +
            '<span class="tile__tag">' + (it._tag || o.tag) + "</span>" +
            '<span class="tile__title">' + it.titulo + "</span>" +
            (big ? '<span class="tile__text">' + it.texto + "</span>" : "") +
          "</span>" +
          '<span class="tile__plus" aria-hidden="true"><svg viewBox="0 0 24 24"><path d="M12 5v14M5 12h14"/></svg></span>' +
        "</button>"
      );
    }).join("");
    html +=
      '<a class="tile tile--cta" target="_blank" rel="noopener" href="' + whatsappUrl(o.ctaMsg) + '" style="grid-column: span ' + ctaSpan + ";--d:" + (quiet ? 0 : n * 45) + 'ms">' +
        '<span class="tile__cta-title">' + o.ctaTitle + "</span>" +
        '<span class="tile__cta-text">' + o.ctaText + "</span>" +
        '<span class="tile__cta-btn">' + o.ctaBtn + " ›</span>" +
      "</a>";
    this.el.innerHTML = html;
    this.el.querySelectorAll(".tile[data-i]").forEach(function (b) {
      b.addEventListener("click", function () { viewer.open(self, +b.getAttribute("data-i")); });
    });
  };

  /* Janela de detalhes (abre ao clicar numa foto) */
  var viewer = (function () {
    var dlg = document.getElementById("viewer");
    if (!dlg || typeof dlg.showModal !== "function") return { open: function () {} };
    var img = document.getElementById("viewer-img");
    var tag = document.getElementById("viewer-tag");
    var title = document.getElementById("viewer-title");
    var text = document.getElementById("viewer-text");
    var cta = document.getElementById("viewer-cta");
    var count = document.getElementById("viewer-count");
    var gal = null;
    var idx = 0;
    function show() {
      var it = gal.items[idx];
      img.src = it.imagem; img.alt = it.titulo;
      tag.textContent = it._tag || gal.opts.tag;
      title.textContent = it.titulo;
      text.textContent = it.texto;
      cta.textContent = gal.opts.itemBtn;
      cta.href = whatsappUrl(gal.opts.itemMsg(it));
      count.textContent = (idx + 1) + " / " + gal.items.length;
      dlg.classList.toggle("viewer--lux", !!gal.opts.lux);
    }
    dlg.querySelector("[data-close]").addEventListener("click", function () { dlg.close(); });
    dlg.addEventListener("click", function (e) { if (e.target === dlg) dlg.close(); });
    dlg.querySelectorAll("[data-step]").forEach(function (b) {
      b.addEventListener("click", function () {
        idx = (idx + +b.getAttribute("data-step") + gal.items.length) % gal.items.length;
        show();
      });
    });
    dlg.addEventListener("keydown", function (e) {
      if (e.key === "ArrowRight") dlg.querySelector('[data-step="1"]').click();
      if (e.key === "ArrowLeft") dlg.querySelector('[data-step="-1"]').click();
    });
    return {
      open: function (g, i) { gal = g; idx = i; show(); dlg.showModal(); },
    };
  })();

  /* Produtos com filtros por categoria */
  var nichos = cfg.nichos || [];
  var chipsEl = document.getElementById("nichos-tabs");
  var descEl = document.getElementById("nichos-desc");
  var galEl = document.getElementById("galeria");
  if (galEl && chipsEl && nichos.length) {
    var todos = [];
    nichos.forEach(function (n) {
      n.itens.forEach(function (it) { todos.push(Object.assign({ _tag: n.nome }, it)); });
    });
    var filtros = [{ id: "todos", nome: "Todos", descricao: "Uma amostra de tudo o que gravamos. Toque em uma foto para ver os detalhes.", itens: todos }]
      .concat(nichos);

    var gallery = new Gallery(galEl, {
      tag: "",
      ctaTitle: "Tem outra ideia?",
      ctaText: "Gravamos sob medida em praticamente qualquer peça de metal.",
      ctaBtn: "Fale com a gente",
      ctaMsg: "Olá! Tenho uma ideia de gravação personalizada e gostaria de um orçamento.",
      itemBtn: "Pedir orçamento",
      itemMsg: function (it) { return "Olá! Tenho interesse em: " + it.titulo + ". Poderia me passar um orçamento?"; },
    });

    chipsEl.innerHTML = filtros.map(function (f, i) {
      return (
        '<button class="chip" role="tab" type="button" id="chip-' + f.id + '" aria-controls="galeria" aria-selected="' + (i === 0) + '">' +
          icon(f.id) + "<span>" + f.nome + "</span>" +
          '<span class="chip__count">' + f.itens.length + "</span>" +
        "</button>"
      );
    }).join("");
    var chips = chipsEl.querySelectorAll(".chip");
    var select = function (i, scroll) {
      chips.forEach(function (c, n) { c.setAttribute("aria-selected", String(n === i)); c.tabIndex = n === i ? 0 : -1; });
      descEl.textContent = filtros[i].descricao || "";
      gallery.opts.tag = filtros[i].nome;
      gallery.render(filtros[i].itens);
      if (scroll) {
        var top = document.getElementById("filtros").getBoundingClientRect().top;
        if (top < 0) document.getElementById("filtros").scrollIntoView({ behavior: reduceMotion ? "auto" : "smooth" });
      }
    };
    chips.forEach(function (c, i) {
      c.addEventListener("click", function () { select(i, true); });
      c.addEventListener("keydown", function (e) {
        var d = e.key === "ArrowRight" ? 1 : e.key === "ArrowLeft" ? -1 : 0;
        if (!d) return;
        var n = (i + d + chips.length) % chips.length;
        chips[n].focus(); select(n, false);
      });
    });
    select(0, false);
  }

  /* Luxo */
  var luxEl = document.getElementById("galeria-luxo");
  if (luxEl && cfg.luxo && cfg.luxo.itens) {
    new Gallery(luxEl, {
      lux: true,
      tag: "Sob consulta",
      ctaTitle: "Agenda exclusiva",
      ctaText: "Consulte disponibilidade e prazos para a sua peça de luxo.",
      ctaBtn: "Consultar disponibilidade",
      ctaMsg: "Olá! Gostaria de consultar disponibilidade e prazos para gravação em um item de luxo.",
      itemBtn: "Consultar prazo",
      itemMsg: function (it) { return "Olá! Gostaria de consultar disponibilidade e prazo para gravação em: " + it.titulo + "."; },
    }).render(cfg.luxo.itens);
  }

  /* ---------- Animações de entrada ---------- */
  var reveals = document.querySelectorAll(".reveal");
  if ("IntersectionObserver" in window && !reduceMotion) {
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (e) {
        if (e.isIntersecting) { e.target.classList.add("is-visible"); io.unobserve(e.target); }
      });
    }, { threshold: 0.12, rootMargin: "0px 0px -40px 0px" });
    reveals.forEach(function (el) { io.observe(el); });
  } else {
    reveals.forEach(function (el) { el.classList.add("is-visible"); });
  }

  /* ---------- Máquina com feixe de laser (hero) ---------- */
  var machine = document.getElementById("machine");
  if (machine) {
    var beam = document.getElementById("m-beam");
    var beamGlow = document.getElementById("m-beam-glow");
    var spark = document.getElementById("m-spark");
    var sparkGlow = document.getElementById("m-spark-glow");
    var clip = document.getElementById("m-clip-rect");
    var particles = document.getElementById("m-particles");
    var text = document.getElementById("m-engrave-text");
    var NS = "http://www.w3.org/2000/svg";

    // Área da gravação: calculada a partir do texto real.
    var box = { x: 230, y: 410, w: 140, h: 22 };
    try {
      var b = text.getBBox();
      if (b.width) box = { x: b.x - 4, y: b.y + 2, w: b.width + 8, h: b.height - 4 };
    } catch (e) { /* mantém o padrão */ }

    var LENS = { x: 300, y: 330 };
    var DURATION = 4200; // ms para gravar o texto
    var HOLD = 1600;     // ms com o texto pronto
    var start = null;
    var pool = [];

    function emit(x, y) {
      var p = pool.length > 40 ? pool.shift() : document.createElementNS(NS, "circle");
      p.setAttribute("r", (Math.random() * 1.6 + 0.6).toFixed(2));
      p.setAttribute("fill", Math.random() > 0.4 ? "#ffd27a" : "#ff6a3c");
      particles.appendChild(p);
      pool.push(p);
      p._x = x; p._y = y;
      p._vx = (Math.random() - 0.5) * 3.2;
      p._vy = -Math.random() * 3 - 0.6;
      p._life = 1;
    }

    function setBeam(on, x, y) {
      var o = on ? 1 : 0;
      [beam, beamGlow, spark, sparkGlow].forEach(function (el) { el.style.opacity = o; });
      if (!on) return;
      beam.setAttribute("x2", x); beam.setAttribute("y2", y);
      beamGlow.setAttribute("x2", x); beamGlow.setAttribute("y2", y);
      spark.setAttribute("cx", x); spark.setAttribute("cy", y);
      sparkGlow.setAttribute("cx", x); sparkGlow.setAttribute("cy", y);
      sparkGlow.setAttribute("r", 18 + Math.random() * 12);
    }

    if (reduceMotion) {
      clip.setAttribute("x", box.x); clip.setAttribute("width", box.w);
      setBeam(false);
    } else {
      var frame = function (t) {
        if (start === null) start = t;
        var e = (t - start) % (DURATION + HOLD);
        if (e < DURATION) {
          var p = e / DURATION;
          var x = box.x + p * box.w;
          // varredura vertical rápida, como numa gravação em raster
          var y = box.y + (Math.sin(t / 18) * 0.5 + 0.5) * box.h;
          clip.setAttribute("x", box.x);
          clip.setAttribute("width", Math.max(0, x - box.x));
          setBeam(true, x, y);
          if (Math.random() > 0.35) emit(x, y);
        } else {
          clip.setAttribute("width", box.w);
          setBeam(false);
        }
        pool.forEach(function (pt) {
          if (pt._life <= 0) { pt.setAttribute("opacity", 0); return; }
          pt._x += pt._vx; pt._y += pt._vy; pt._vy += 0.12; pt._life -= 0.03;
          pt.setAttribute("cx", pt._x.toFixed(1));
          pt.setAttribute("cy", pt._y.toFixed(1));
          pt.setAttribute("opacity", Math.max(0, pt._life).toFixed(2));
        });
        window.requestAnimationFrame(frame);
      };
      // As linhas do feixe começam na lente
      [beam, beamGlow].forEach(function (el) { el.setAttribute("x1", LENS.x); el.setAttribute("y1", LENS.y); });
      window.requestAnimationFrame(frame);
    }
  }
})();
