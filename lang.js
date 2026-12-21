// Wersja językowa: zapamiętany wybór, inaczej język przeglądarki (polski albo angielski).
(function () {
    var root = document.documentElement;
    var saved = null;
    try { saved = localStorage.getItem("lang"); } catch (e) {}
    var lang = saved || ((navigator.language || "en").toLowerCase().indexOf("pl") === 0 ? "pl" : "en");

    function apply(l) {
        root.classList.remove("lang-en", "lang-pl");
        root.classList.add("js", "lang-" + l);
        root.lang = l;
        var buttons = document.querySelectorAll(".lang button");
        for (var i = 0; i < buttons.length; i++) {
            buttons[i].classList.toggle("on", buttons[i].getAttribute("data-set") === l);
        }
        var title = root.getAttribute("data-title-" + l);
        if (title) document.title = title;
    }

    apply(lang);
    document.addEventListener("DOMContentLoaded", function () {
        apply(lang);
        var buttons = document.querySelectorAll(".lang button");
        for (var i = 0; i < buttons.length; i++) {
            buttons[i].addEventListener("click", function () {
                lang = this.getAttribute("data-set");
                try { localStorage.setItem("lang", lang); } catch (e) {}
                apply(lang);
            });
        }
    });
})();
