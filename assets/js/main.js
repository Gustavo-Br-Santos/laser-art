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

  /* ---------- Carrossel ---------- */
  function cardHTML(item, tag) {
    var msg = "Olá! Tenho interesse em: " + item.titulo + ". Poderia me passar um orçamento?";
    return (
      '<article class="card">' +
        '<div class="card__media"><img src="' + item.imagem + '" alt="' + item.titulo + '" loading="lazy" width="800" height="800"></div>' +
        '<div class="card__body">' +
          '<span class="card__tag">' + tag + "</span>" +
          "<h3>" + item.titulo + "</h3>" +
          "<p>" + item.texto + "</p>" +
          '<a class="card__link" target="_blank" rel="noopener" href="' + whatsappUrl(msg) + '">Pedir orçamento ›</a>' +
        "</div>" +
      "</article>"
    );
  }

  function Carousel(root) {
    this.root = root;
    this.track = root.querySelector(".carousel__track");
    this.dots = root.querySelector(".carousel__dots");
    this.prev = root.querySelector('[data-dir="-1"]');
    this.next = root.querySelector('[data-dir="1"]');
    this.paused = false;
    var self = this;

    [this.prev, this.next].forEach(function (b) {
      b.addEventListener("click", function () { self.go(+b.getAttribute("data-dir")); self.pause(8000); });
    });
    this.track.addEventListener("scroll", function () {
      window.cancelAnimationFrame(self._raf);
      self._raf = window.requestAnimationFrame(function () { self.update(); });
    }, { passive: true });
    this.track.addEventListener("keydown", function (e) {
      if (e.key === "ArrowRight") { e.preventDefault(); self.go(1); }
      if (e.key === "ArrowLeft") { e.preventDefault(); self.go(-1); }
    });
    ["pointerdown", "touchstart", "mouseenter", "focusin"].forEach(function (ev) {
      root.addEventListener(ev, function () { self.pause(8000); }, { passive: true });
    });

    // Avança sozinho, com calma, enquanto estiver visível na tela.
    if (!reduceMotion && "IntersectionObserver" in window) {
      new IntersectionObserver(function (entries) {
        self.visible = entries[0].isIntersecting;
      }, { threshold: 0.4 }).observe(root);
      setInterval(function () {
        if (!self.visible || self.paused || document.hidden) return;
        if (self.atEnd()) self.track.scrollTo({ left: 0 });
        else self.go(1);
      }, 4500);
    }
  }
  Carousel.prototype.pause = function (ms) {
    var self = this;
    this.paused = true;
    clearTimeout(this._pt);
    this._pt = setTimeout(function () { self.paused = false; }, ms);
  };
  Carousel.prototype.cards = function () { return this.track.querySelectorAll(".card"); };
  Carousel.prototype.step = function () {
    var c = this.cards();
    if (c.length < 2) return c[0] ? c[0].offsetWidth : 0;
    return c[1].offsetLeft - c[0].offsetLeft;
  };
  Carousel.prototype.index = function () {
    var s = this.step();
    return s ? Math.round(this.track.scrollLeft / s) : 0;
  };
  Carousel.prototype.atEnd = function () {
    return this.track.scrollLeft + this.track.clientWidth >= this.track.scrollWidth - 4;
  };
  Carousel.prototype.go = function (dir) {
    this.track.scrollBy({ left: dir * this.step() });
  };
  Carousel.prototype.goTo = function (i) {
    this.track.scrollTo({ left: i * this.step() });
  };
  Carousel.prototype.render = function (items, tag) {
    var self = this;
    this.track.innerHTML = items.map(function (it) { return cardHTML(it, tag); }).join("");
    this.track.scrollLeft = 0;
    this.dots.innerHTML = items.map(function (_, i) {
      return '<button type="button" tabindex="-1" aria-label="Item ' + (i + 1) + '"></button>';
    }).join("");
    this.dots.querySelectorAll("button").forEach(function (b, i) {
      b.addEventListener("click", function () { self.goTo(i); self.pause(8000); });
    });
    this.update();
  };
  Carousel.prototype.update = function () {
    var i = this.atEnd() ? this.cards().length - 1 : this.index();
    this.dots.querySelectorAll("button").forEach(function (b, n) { b.classList.toggle("is-active", n === i); });
    this.prev.disabled = this.track.scrollLeft <= 4;
    this.next.disabled = this.atEnd();
  };

  /* Nichos com abas */
  var nichos = cfg.nichos || [];
  var tabsEl = document.getElementById("nichos-tabs");
  var descEl = document.getElementById("nichos-desc");
  var nichosRoot = document.getElementById("carousel-nichos");
  if (nichosRoot && tabsEl && nichos.length) {
    var carNichos = new Carousel(nichosRoot);
    tabsEl.innerHTML = nichos.map(function (n, i) {
      return '<button class="tab" role="tab" type="button" id="tab-' + n.id + '" aria-controls="carousel-nichos" aria-selected="' + (i === 0) + '">' + n.nome + "</button>";
    }).join("");
    var tabs = tabsEl.querySelectorAll(".tab");
    var select = function (i) {
      tabs.forEach(function (t, n) { t.setAttribute("aria-selected", String(n === i)); t.tabIndex = n === i ? 0 : -1; });
      descEl.textContent = nichos[i].descricao || "";
      carNichos.render(nichos[i].itens, nichos[i].nome);
    };
    tabs.forEach(function (t, i) {
      t.addEventListener("click", function () { select(i); });
      t.addEventListener("keydown", function (e) {
        var d = e.key === "ArrowRight" ? 1 : e.key === "ArrowLeft" ? -1 : 0;
        if (!d) return;
        var n = (i + d + tabs.length) % tabs.length;
        tabs[n].focus(); select(n);
      });
    });
    select(0);
  }

  /* Luxo */
  var luxoRoot = document.getElementById("carousel-luxo");
  if (luxoRoot && cfg.luxo && cfg.luxo.itens) {
    var carLuxo = new Carousel(luxoRoot);
    carLuxo.render(cfg.luxo.itens.map(function (it) {
      return { titulo: it.titulo, texto: it.texto, imagem: it.imagem };
    }), "Sob consulta");
    // No luxo, o link do card pede consulta de prazo em vez de orçamento simples.
    luxoRoot.querySelectorAll(".card").forEach(function (card, i) {
      var link = card.querySelector(".card__link");
      link.textContent = "Consultar prazo ›";
      link.href = whatsappUrl("Olá! Gostaria de consultar disponibilidade e prazo para gravação em: " + cfg.luxo.itens[i].titulo + ".");
    });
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
