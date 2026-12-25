// Homepage "AI-Based Monitoring" section: turns the stacked lifecycle panels into tabs.
// Without JavaScript the tab rail stays hidden and every panel is shown in order.
(function () {
    document.addEventListener("DOMContentLoaded", function () {
        var root = document.querySelector("[data-aim]");
        if (!root) return;

        var rail = root.querySelector(".aim-tabs");
        var tabs = Array.prototype.slice.call(rail.querySelectorAll(".aim-tab"));

        function select(index, moveFocus) {
            tabs.forEach(function (tab, i) {
                var active = i === index;
                tab.setAttribute("aria-selected", active ? "true" : "false");
                tab.tabIndex = active ? 0 : -1;
                tab.classList.toggle("is-done", i < index);
                document.getElementById(tab.getAttribute("aria-controls")).hidden = !active;
            });
            rail.style.setProperty("--aim-progress", (index / (tabs.length - 1)) * 100 + "%");
            if (moveFocus) tabs[index].focus();
        }

        tabs.forEach(function (tab, i) {
            tab.addEventListener("click", function () { select(i); });
            tab.addEventListener("keydown", function (event) {
                var last = tabs.length - 1;
                var next = { ArrowRight: i === last ? 0 : i + 1, ArrowLeft: i === 0 ? last : i - 1, Home: 0, End: last }[event.key];
                if (next === undefined) return;
                event.preventDefault();
                select(next, true);
            });
        });

        rail.hidden = false;
        select(0);
        root.classList.add("is-ready");

        // The panels below the fold just changed height; keep GSAP's scroll positions right.
        if (window.ScrollTrigger) window.ScrollTrigger.refresh();
    });
})();
