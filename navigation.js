/* =========================================
   PERSISTENT AJAX NAVIGATION
========================================= */

document.addEventListener("DOMContentLoaded", function () {

    const pages = [
    "portfolio.html",
    "biodata.html",
    "family.html",
    "education.html",
    "experience.html",
    "gallery.html",
    "reflection.html"
];

    let controller;

    async function navigatePage(url, push = true) {

        if (controller) {
            controller.abort();
        }

        const request = new AbortController();
        controller = request;

        try {

           const response = await fetch(url, {
    signal: request.signal,
    cache: "no-store"
});

            if (!response.ok) {
                throw new Error("Page unavailable");
            }

            const html = await response.text();

            const parser = new DOMParser();

            const nextPage = parser.parseFromString(
                html,
                "text/html"
            );

            const newWrapper =
                nextPage.querySelector(".website-wrapper");

            const oldWrapper =
                document.querySelector(".website-wrapper");

            if (!newWrapper || !oldWrapper) {
                throw new Error("Website wrapper not found");
            }

            if (request.signal.aborted) return;

            document.querySelectorAll("dialog[open]")
                .forEach(function (dialog) {
                    dialog.close();
                });

            document.dispatchEvent(
                new Event("page:before")
            );

            /* REMOVE OLD BACKGROUND */

            document.querySelectorAll(
                "body > .stardust-background"
            ).forEach(function (element) {
                element.remove();
            });

            /* LOAD NEW BACKGROUND */

            const stars = nextPage.querySelector(
                "body > .stardust-background"
            );

            if (stars) {
                oldWrapper.before(
                    document.importNode(stars, true)
                );
            }

            /* PREVENT DUPLICATE SCRIPTS */

            newWrapper.querySelectorAll("script")
                .forEach(function (script) {
                    script.remove();
                });

            /* REPLACE PAGE CONTENT ONLY */

            oldWrapper.replaceWith(
                document.importNode(newWrapper, true)
            );

            document.title = nextPage.title;
            document.body.id = nextPage.body.id;

            if (push) {
                history.pushState({}, "", url);
            }

            /* REINITIALIZE PAGE FEATURES */

            document.dispatchEvent(
                new Event("page:loaded")
            );

            /* SCROLL POSITION */

            const destination = new URL(url);

            const target = destination.hash
                ? document.getElementById(
                    decodeURIComponent(
                        destination.hash.slice(1)
                    )
                )
                : null;

            if (target) {

                target.scrollIntoView({
                    behavior: "instant"
                });

            } else {

                window.scrollTo({
                    top: 0,
                    behavior: "instant"
                });

            }

        } catch (error) {

            if (error.name !== "AbortError") {

                console.log("AJAX navigation:", error);

                window.location.href = url;

            }

        }

    }


    /* INTERCEPT WEBSITE LINKS */

    document.addEventListener("click", function (event) {

        const link = event.target.closest(
            "a[href], area[href]"
        );

        if (!link) return;

        if (
            event.defaultPrevented ||
            event.button !== 0 ||
            event.ctrlKey ||
            event.metaKey ||
            event.shiftKey ||
            event.altKey ||
            link.hasAttribute("download") ||
            (link.target && link.target !== "_self")
        ) return;

        const url = new URL(
            link.href,
            window.location.href
        );

        if (url.origin !== window.location.origin) return;

        if (
            new URL(".", url).pathname !==
            new URL(".", location.href).pathname
        ) return;

        const filename = url.pathname.split("/").pop();

        if (!pages.includes(filename)) return;

        if (
            url.pathname === window.location.pathname &&
            url.search === window.location.search
        ) return;

        event.preventDefault();

        navigatePage(url.href);

    });


    /* BROWSER BACK AND FORWARD */

    window.addEventListener("popstate", function () {

        navigatePage(window.location.href, false);

    });

});