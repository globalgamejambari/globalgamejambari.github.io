(function () {
    "use strict";

    var JAM_START = new Date("2027-01-29T15:00:00+01:00").getTime();
    var JAM_END = new Date("2027-01-31T19:30:00+01:00").getTime();

    function padZero(value) {
        return String(value).padStart(2, "0");
    }

    function initCountdown() {
        var grid = document.getElementById("countdown-grid");
        var statusEl = document.getElementById("countdown-status");
        var labelEl = document.getElementById("countdown-label");
        var daysEl = document.getElementById("cd-days");
        var hoursEl = document.getElementById("cd-hours");
        var minutesEl = document.getElementById("cd-minutes");
        var secondsEl = document.getElementById("cd-seconds");

        if (!grid || !daysEl || !hoursEl || !minutesEl || !secondsEl) {
            return;
        }

        function update() {
            var now = Date.now();

            if (now >= JAM_END) {
                grid.hidden = true;
                if (labelEl) {
                    labelEl.textContent = "> GGJ BARI 2027 // COMPLETATA";
                }
                if (statusEl) {
                    statusEl.hidden = false;
                    statusEl.textContent = "Edizione 2027 conclusa — grazie a tutti i jammer!";
                }
                return false;
            }

            if (now >= JAM_START) {
                grid.hidden = true;
                if (labelEl) {
                    labelEl.textContent = "> GGJ BARI 2027 // IN CORSO";
                }
                if (statusEl) {
                    statusEl.hidden = false;
                    statusEl.textContent = "La Global Game Jam Bari 2027 è LIVE! Let the games begin!";
                }
                return true;
            }

            var diff = JAM_START - now;
            var totalSeconds = Math.floor(diff / 1000);
            var days = Math.floor(totalSeconds / 86400);
            var hours = Math.floor((totalSeconds % 86400) / 3600);
            var minutes = Math.floor((totalSeconds % 3600) / 60);
            var seconds = totalSeconds % 60;

            daysEl.textContent = padZero(days);
            hoursEl.textContent = padZero(hours);
            minutesEl.textContent = padZero(minutes);
            secondsEl.textContent = padZero(seconds);
            return true;
        }

        if (update()) {
            var timer = window.setInterval(function () {
                if (!update()) {
                    window.clearInterval(timer);
                }
            }, 1000);
        }
    }

    function initScheduleFilters() {
        var filterButtons = document.querySelectorAll(".filter-btn[data-filter]");
        var dayCards = document.querySelectorAll(".schedule-day[data-day]");

        if (!filterButtons.length || !dayCards.length) {
            return;
        }

        filterButtons.forEach(function (button) {
            button.addEventListener("click", function () {
                var selected = button.getAttribute("data-filter");

                filterButtons.forEach(function (btn) {
                    var isCurrent = btn === button;
                    btn.classList.toggle("is-active", isCurrent);
                    btn.setAttribute("aria-pressed", isCurrent ? "true" : "false");
                });

                dayCards.forEach(function (card) {
                    var day = card.getAttribute("data-day");
                    var shouldShow = selected === "all" || day === selected;
                    card.classList.toggle("is-hidden", !shouldShow);
                });
            });
        });
    }

    function initMobileNav() {
        var toggle = document.querySelector(".nav-toggle");
        var nav = document.getElementById("primary-nav");

        if (!toggle || !nav) {
            return;
        }

        function setOpen(open) {
            toggle.setAttribute("aria-expanded", open ? "true" : "false");
            toggle.setAttribute("aria-label", open ? "Chiudi menu di navigazione" : "Apri menu di navigazione");
            nav.classList.toggle("is-open", open);
        }

        toggle.addEventListener("click", function () {
            var isOpen = toggle.getAttribute("aria-expanded") === "true";
            setOpen(!isOpen);
        });

        nav.querySelectorAll("a").forEach(function (link) {
            link.addEventListener("click", function () {
                setOpen(false);
            });
        });

        document.addEventListener("click", function (event) {
            if (!nav.classList.contains("is-open")) {
                return;
            }
            if (!nav.contains(event.target) && !toggle.contains(event.target)) {
                setOpen(false);
            }
        });

        document.addEventListener("keydown", function (event) {
            if (event.key === "Escape" && nav.classList.contains("is-open")) {
                setOpen(false);
                toggle.focus();
            }
        });
    }

    function initScrollReveal() {
        var revealNodes = document.querySelectorAll("[data-reveal]");
        if (!revealNodes.length) {
            return;
        }

        var reducedMotion = window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;
        if (reducedMotion || !("IntersectionObserver" in window)) {
            revealNodes.forEach(function (node) {
                node.classList.add("is-visible");
            });
            return;
        }

        document.documentElement.classList.add("js-enabled");

        var observer = new IntersectionObserver(function (entries) {
            entries.forEach(function (entry) {
                if (entry.isIntersecting) {
                    entry.target.classList.add("is-visible");
                    observer.unobserve(entry.target);
                }
            });
        }, {
            threshold: 0.01,
            rootMargin: "0px 0px -10px 0px"
        });

        revealNodes.forEach(function (node) {
            observer.observe(node);
        });
    }

    function initPrivacyMap() {
        var button = document.getElementById("load-map-btn");
        var wrap = document.getElementById("map-frame-wrap");

        if (!button || !wrap) {
            return;
        }

        button.addEventListener("click", function () {
            var mapSrc = button.getAttribute("data-map-src");
            if (!mapSrc || mapSrc.indexOf("https://www.openstreetmap.org/export/embed.html?") !== 0) {
                return;
            }

            var iframe = document.createElement("iframe");
            iframe.className = "map-frame";
            iframe.title = "Mappa del Dipartimento di Informatica, Via Edoardo Orabona 4, Bari";
            iframe.src = mapSrc;
            iframe.referrerPolicy = "no-referrer";
            iframe.tabIndex = -1;
            iframe.setAttribute("sandbox", "allow-scripts allow-same-origin");

            while (wrap.firstChild) {
                wrap.removeChild(wrap.firstChild);
            }
            wrap.appendChild(iframe);
            iframe.focus();
        });
    }

    initCountdown();
    initScheduleFilters();
    initMobileNav();
    initScrollReveal();
    initPrivacyMap();
})();
