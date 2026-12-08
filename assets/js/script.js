/* =========================================================
   SLIDEVERSE — script.js
   ========================================================= */


/* ---------------------------------------------------------
   CONTACT SETTINGS — edit only this block
   ---------------------------------------------------------
   whatsappNumber: country code + number (e.g. "+917449198542").
                   Spaces, "+" and dashes are removed automatically.
   email:          the address that should receive enquiries.
   --------------------------------------------------------- */
const CONTACT_CONFIG = {
    whatsappNumber: "+917449198542",
    email: "studioslideverse@gmail.com"
};

const WHATSAPP_MESSAGE = "Hello Slideverse! I'm interested in your presentation design service. I'd like to discuss my project requirements.";
const EMAIL_SUBJECT = "Presentation Design Enquiry | Slideverse";
const EMAIL_BODY =
    "Hello Slideverse Team,\n\n" +
    "I'm interested in your presentation design service and would like to discuss my project.\n\n" +
    "Project details\n" +
    "---------------\n" +
    "Name:\n" +
    "Presentation topic:\n" +
    "Purpose and audience:\n" +
    "Number of slides:\n" +
    "Deadline:\n" +
    "Additional notes (or files I will attach):\n\n" +
    "Please let me know the next steps and your availability to discuss.\n\n" +
    "Thank you,\n" +
    "[Your name]";


/* Mark that JavaScript is running (enables scroll reveal styles) */
document.documentElement.classList.add("js");


/* ---------- Contact links ---------- */

// Values that mean "not filled in yet"
const PLACEHOLDER_NUMBERS = ["", "91XXXXXXXXXX", "+91XXXXXXXXXX", "YOUR_NUMBER"];
const PLACEHOLDER_EMAILS = ["", "your-email@example.com", "YOUR_EMAIL"];

const phoneDigits = CONTACT_CONFIG.whatsappNumber.replace(/\D/g, "");
const emailAddress = CONTACT_CONFIG.email.trim();

// A valid WhatsApp number has 8–15 digits including the country code
const whatsappReady =
    !PLACEHOLDER_NUMBERS.includes(CONTACT_CONFIG.whatsappNumber.trim()) &&
    phoneDigits.length >= 8 && phoneDigits.length <= 15;

const emailReady =
    !PLACEHOLDER_EMAILS.includes(emailAddress) &&
    /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(emailAddress);

const whatsappUrl = "https://wa.me/" + phoneDigits + "?text=" + encodeURIComponent(WHATSAPP_MESSAGE);
const emailUrl = "mailto:" + emailAddress +
    "?subject=" + encodeURIComponent(EMAIL_SUBJECT) +
    "&body=" + encodeURIComponent(EMAIL_BODY);

const setupMessage = document.getElementById("setupMessage");

function showSetupMessage(text) {
    if (!setupMessage) return;
    setupMessage.textContent = text;
    setupMessage.hidden = false;
}

// Connects a link to WhatsApp / email, or shows a setup message if not configured
function setupContactLink(link, ready, url, notReadyText) {
    if (!link) return;
    if (ready) {
        link.href = url;
    } else {
        link.removeAttribute("target");
        link.addEventListener("click", function (event) {
            event.preventDefault();
            showSetupMessage(notReadyText);
            document.getElementById("contact").scrollIntoView({ behavior: "smooth" });
        });
    }
}

const whatsappNotReady = "WhatsApp is not set up yet. Add the business number in CONTACT_CONFIG inside script.js.";
const emailNotReady = "Email is not set up yet. Add the business email in CONTACT_CONFIG inside script.js.";

setupContactLink(document.getElementById("whatsappLink"), whatsappReady, whatsappUrl, whatsappNotReady);
setupContactLink(document.getElementById("footerWhatsapp"), whatsappReady, whatsappUrl, whatsappNotReady);
setupContactLink(document.getElementById("emailLink"), emailReady, emailUrl, emailNotReady);
setupContactLink(document.getElementById("footerEmail"), emailReady, emailUrl, emailNotReady);



/* ---------- Mobile menu ---------- */
const menuToggle = document.getElementById("menuToggle");
const navLinks = document.getElementById("navLinks");

function setMenu(open) {
    navLinks.classList.toggle("open", open);
    document.body.classList.toggle("menu-open", open);
    menuToggle.setAttribute("aria-expanded", String(open));
    menuToggle.setAttribute("aria-label", open ? "Close navigation" : "Open navigation");
}

menuToggle.addEventListener("click", function () {
    setMenu(!navLinks.classList.contains("open"));
});

navLinks.querySelectorAll("a").forEach(function (link) {
    link.addEventListener("click", function () { setMenu(false); });
});

document.addEventListener("keydown", function (event) {
    if (event.key === "Escape") setMenu(false);
});

// Close the menu if the screen is resized back to desktop
window.addEventListener("resize", function () {
    if (window.innerWidth > 900) setMenu(false);
});


/* ---------- Header background on scroll ---------- */
const header = document.getElementById("siteHeader");

function updateHeader() {
    header.classList.toggle("scrolled", window.scrollY > 20);
}
updateHeader();
window.addEventListener("scroll", updateHeader, { passive: true });


/* ---------- Scroll reveal + active nav link ---------- */
if ("IntersectionObserver" in window) {
    // Fade sections in as they scroll into view (staggered within a group)
    // Replays every time an element scrolls into view (and resets when it leaves)
    const revealObserver = new IntersectionObserver(function (entries) {
        entries.forEach(function (entry) {
            const el = entry.target;
            if (entry.isIntersecting) {
                const group = Array.from(el.parentElement.children)
                    .filter(function (item) { return item.classList.contains("reveal"); });
                const delay = Math.max(0, group.indexOf(el)) * 90;
                el.style.transitionDelay = delay + "ms";
                el.classList.add("visible");
                // remove the delay afterwards so hover effects stay instant
                clearTimeout(el._revealTimer);
                el._revealTimer = setTimeout(function () { el.style.transitionDelay = ""; }, delay + 800);
            } else if (entry.boundingClientRect.top > 0 || entry.boundingClientRect.bottom < 0) {
                // fully out of view: get ready to play again
                el.style.transitionDelay = "";
                el.classList.remove("visible");
            }
        });
    }, { threshold: [0, 0.12], rootMargin: "0px 0px -40px 0px" });

    document.querySelectorAll(".reveal").forEach(function (el) {
        revealObserver.observe(el);
    });

    // Highlight the nav link for the section on screen
    const navItems = document.querySelectorAll(".nav-link");
    const sectionObserver = new IntersectionObserver(function (entries) {
        entries.forEach(function (entry) {
            if (!entry.isIntersecting) return;
            const id = entry.target.id === "why" ? "process" : entry.target.id;
            navItems.forEach(function (link) {
                link.classList.toggle("active", link.getAttribute("href") === "#" + id);
            });
        });
    }, { rootMargin: "-45% 0px -50% 0px" });

    document.querySelectorAll("main section[id]").forEach(function (section) {
        sectionObserver.observe(section);
    });
} else {
    // Very old browsers: just show everything
    document.querySelectorAll(".reveal").forEach(function (el) { el.classList.add("visible"); });
}


/* ---------- Footer year ---------- */
document.getElementById("year").textContent = new Date().getFullYear();


/* ---------------------------------------------------------
   PORTFOLIO DECK VIEWER (Our Work section)
   Slides are images in images/portfolio-deck/ (slide-1.webp ...).
   To change the speed of the automatic slideshow, edit DECK_DELAY.
   To change the transition speed, edit --deck-time in style.css.

   How a transition works
   - Only ONE transition runs at a time (no overlapping, no stuck slides).
   - The new slide glides in over the old one while fading in; the old
     slide drifts the opposite way underneath it. The old slide stays
     fully opaque until the new one covers it, so there is never a
     blank / dark frame.
   - Extra clicks, swipes or key presses made during a transition are
     remembered (latest wins) and played right after it finishes.
   --------------------------------------------------------- */
(function () {
    const DECK_DELAY = 5500;        // ms each slide stays (including the transition)
    const DEFAULT_MS = 850;         // used only if --deck-time cannot be read from style.css
    const SHIFT_IN = 9;             // incoming slide travel, in % of the slide width
    const SHIFT_OUT = 4;            // outgoing slide travel (smaller = depth / parallax)
    const EASE_MOVE = "cubic-bezier(0.22, 1, 0.36, 1)";   // soft, decelerating glide
    const EASE_FADE = "cubic-bezier(0.4, 0, 0.2, 1)";

    const deck = document.getElementById("portfolioDeck");
    if (!deck) return;

    const slides = Array.from(deck.querySelectorAll(".pdeck-slide"));
    const thumbs = Array.from(document.querySelectorAll("#pdeckThumbs .pdeck-thumb"));
    const stage = document.getElementById("pdeckStage");
    const nowLabel = document.getElementById("pdeckNow");
    const totalLabel = document.getElementById("pdeckTotal");
    const caption = document.getElementById("pdeckCaption");
    const progress = document.getElementById("pdeckProgress");
    const playButton = document.getElementById("pdeckPlay");
    const fullButton = document.getElementById("pdeckFull");

    const motionQuery = window.matchMedia("(prefers-reduced-motion: reduce)");
    const canAnimate = typeof Element.prototype.animate === "function";

    let current = -1;       // slide on screen
    let busy = false;       // true while a transition is running
    let queued = null;      // { index, direction } waiting for the running transition
    let running = null;     // { finish() } of the running transition
    let playing = false;
    let timer = null;
    let inView = false;
    let ticket = 0;         // guards against out-of-order image loading

    totalLabel.textContent = String(slides.length).padStart(2, "0");

    function reduceMotion() { return motionQuery.matches || !canAnimate; }

    function duration() {
        const raw = parseFloat(getComputedStyle(deck).getPropertyValue("--deck-time"));
        return raw > 0 ? raw : DEFAULT_MS;
    }

    // Load every slide image before it is needed, so a slide never appears half-loaded
    let preloaded = false;
    function preloadSlides() {
        if (preloaded) return;
        preloaded = true;
        slides.forEach(function (slide) {
            const img = slide.querySelector("img");
            img.loading = "eager";
            if (img.decode) img.decode().catch(function () {});
        });
    }

    // Resolves once the image can be drawn. Never waits forever (1.5 s limit).
    function imageReady(img) {
        if (img.complete && img.naturalWidth > 0) return Promise.resolve();
        return new Promise(function (resolve) {
            const done = function () { resolve(); };
            setTimeout(done, 1500);
            if (img.decode) { img.decode().then(done, done); }
            else { img.addEventListener("load", done, { once: true }); img.addEventListener("error", done, { once: true }); }
        });
    }

    // Updates counter, caption, thumbnails and screen-reader state
    function updateLabels(next) {
        slides.forEach(function (slide, i) {
            slide.setAttribute("aria-hidden", i === next ? "false" : "true");
        });
        thumbs.forEach(function (thumb, i) {
            thumb.classList.toggle("is-active", i === next);
            thumb.setAttribute("aria-current", i === next ? "true" : "false");
        });
        nowLabel.textContent = String(next + 1).padStart(2, "0");
        caption.textContent = slides[next].dataset.title || "";
    }

    // Puts the deck in a clean resting state: exactly one slide visible
    function settle(next) {
        slides.forEach(function (slide, i) {
            if (slide.getAnimations) slide.getAnimations().forEach(function (a) { a.cancel(); });
            slide.classList.toggle("is-active", i === next);
            slide.classList.remove("is-leaving");
        });
        deck.classList.remove("is-animating");
    }

    // Plays one transition. direction: 1 = forward (from the right), -1 = backward (from the left)
    function transition(next, direction) {
        const previous = current;
        const incoming = slides[next];
        const outgoing = slides[previous];
        const ms = duration();

        current = next;
        updateLabels(next);

        if (previous < 0 || reduceMotion()) {     // first slide, or reduced motion: swap at once
            settle(next);
            restartTimer();
            return;
        }

        busy = true;
        deck.classList.add("is-animating");
        outgoing.classList.remove("is-active");
        outgoing.classList.add("is-leaving");     // stays fully visible, underneath
        incoming.classList.add("is-active");      // on top, starts transparent (see animation below)

        const fx = [
            // incoming: glides in and fades in over the first ~60 % of the time
            incoming.animate(
                [{ transform: "translate3d(" + (direction * SHIFT_IN) + "%,0,0) scale(1.035)" },
                 { transform: "translate3d(0,0,0) scale(1)" }],
                { duration: ms, easing: EASE_MOVE, fill: "both" }),
            incoming.animate(
                [{ opacity: 0 }, { opacity: 1 }],
                { duration: ms * 0.6, easing: EASE_FADE, fill: "both" }),
            // outgoing: drifts the other way, slightly smaller, then is hidden when done
            outgoing.animate(
                [{ transform: "translate3d(0,0,0) scale(1)" },
                 { transform: "translate3d(" + (-direction * SHIFT_OUT) + "%,0,0) scale(0.97)" }],
                { duration: ms, easing: EASE_MOVE, fill: "both" })
        ];

        let finished = false;
        function finish() {
            if (finished) return;
            finished = true;
            clearTimeout(safety);
            running = null;
            settle(next);
            busy = false;
            if (queued) {                         // play the latest waiting request
                const q = queued;
                queued = null;
                request(q.index, q.direction);
            } else {
                restartTimer();
            }
        }
        // Normal end, plus a safety net (background tabs can pause animations)
        const safety = setTimeout(finish, ms + 200);
        Promise.all(fx.map(function (a) { return a.finished; })).then(finish, finish);
        running = { finish: finish };

        restartTimer();
    }

    // Single entry point for Next / Previous / thumbnails / autoplay / keys / swipe
    function request(index, direction) {
        const next = (index + slides.length) % slides.length;
        if (busy) {                               // never interrupt: remember the latest request
            queued = { index: next, direction: direction };
            return;
        }
        if (next === current) { restartTimer(); return; }
        const mine = ++ticket;
        imageReady(slides[next].querySelector("img")).then(function () {
            if (mine !== ticket || busy) {
                if (mine === ticket) queued = { index: next, direction: direction };
                return;
            }
            transition(next, direction);
        });
    }

    // The slide the user is heading to (the queued one if there is one)
    function target() { return queued ? queued.index : current; }

    function step(amount) { request(target() + amount, amount); }

    function restartTimer() {
        clearTimeout(timer);
        progress.style.transition = "none";
        progress.style.width = "0";
        if (!playing || !inView || document.hidden) return;
        void progress.offsetWidth;   // apply the reset before animating
        progress.style.transition = "width " + DECK_DELAY + "ms linear";
        progress.style.width = "100%";
        timer = setTimeout(function () { step(1); }, DECK_DELAY);
    }

    function setPlaying(value) {
        playing = value && !reduceMotion();
        playButton.setAttribute("aria-pressed", String(playing));
        playButton.setAttribute("aria-label", playing ? "Pause slideshow" : "Play slideshow");
        restartTimer();
    }

    deck.querySelector(".pdeck-prev").addEventListener("click", function () { step(-1); });
    deck.querySelector(".pdeck-next").addEventListener("click", function () { step(1); });
    thumbs.forEach(function (thumb, i) {
        thumb.addEventListener("click", function () {
            const from = target();
            if (i !== from) request(i, i > from ? 1 : -1);
        });
    });
    playButton.addEventListener("click", function () { setPlaying(!playing); });

    // Keyboard: left / right arrows while the slide area is focused
    stage.addEventListener("keydown", function (event) {
        if (event.key !== "ArrowRight" && event.key !== "ArrowLeft") return;
        event.preventDefault();
        if (event.repeat) return;    // holding the key down must not race through the deck
        step(event.key === "ArrowRight" ? 1 : -1);
    });

    // Touch: swipe left / right (ignores mostly-vertical swipes so page scrolling still works)
    let touchStartX = null;
    let touchStartY = null;
    stage.addEventListener("touchstart", function (event) {
        touchStartX = event.touches[0].clientX;
        touchStartY = event.touches[0].clientY;
    }, { passive: true });
    stage.addEventListener("touchend", function (event) {
        if (touchStartX === null) return;
        const dx = event.changedTouches[0].clientX - touchStartX;
        const dy = event.changedTouches[0].clientY - touchStartY;
        touchStartX = null;
        if (Math.abs(dx) > 40 && Math.abs(dx) > Math.abs(dy)) step(dx < 0 ? 1 : -1);
    }, { passive: true });
    stage.addEventListener("touchcancel", function () { touchStartX = null; }, { passive: true });

    // Full screen (button hidden if the browser does not support it)
    if (deck.requestFullscreen || deck.webkitRequestFullscreen) {
        fullButton.addEventListener("click", function () {
            const active = document.fullscreenElement || document.webkitFullscreenElement;
            if (active) {
                (document.exitFullscreen || document.webkitExitFullscreen).call(document);
            } else {
                (deck.requestFullscreen || deck.webkitRequestFullscreen).call(deck);
            }
        });
    } else {
        fullButton.hidden = true;
    }

    // Pause the clock when the tab is hidden, so slides never "catch up" in a rush
    document.addEventListener("visibilitychange", restartTimer);

    // If the visitor changes the reduced-motion setting while the page is open
    function onMotionChange() {
        if (reduceMotion()) {
            if (running) running.finish();
            setPlaying(false);
        }
    }
    if (motionQuery.addEventListener) motionQuery.addEventListener("change", onMotionChange);
    else if (motionQuery.addListener) motionQuery.addListener(onMotionChange);

    if ("IntersectionObserver" in window) {
        // Start loading slides shortly before the viewer scrolls into view
        new IntersectionObserver(function (entries) {
            if (entries[0].isIntersecting) preloadSlides();
        }, { rootMargin: "800px 0px" }).observe(deck);

        // Auto-play only while the viewer is on screen
        new IntersectionObserver(function (entries) {
            inView = entries[0].isIntersecting;
            restartTimer();
        }, { threshold: 0.5 }).observe(deck);

        // Each time the section is visited again, start again from the cover slide
        const section = document.getElementById("work");
        let wasAway = false;
        if (section) {
            new IntersectionObserver(function (entries) {
                if (!entries[0].isIntersecting) { wasAway = true; return; }
                if (wasAway && target() !== 0) request(0, -1);
                wasAway = false;
            }, { threshold: 0 }).observe(section);
        }
    } else {
        preloadSlides();
        inView = true;
    }

    // First slide appears at once (no animation)
    transition(0, 1);
    setPlaying(true);   // starts automatically (not for visitors who prefer reduced motion)
})();
