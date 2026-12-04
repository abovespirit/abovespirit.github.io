// construction-banner.js
// Shows a small "under construction" notice on the main pages.
// To remove it later, delete the <script> tag that loads this file from
// index.html, development.html and about.html.
(function () {
    const MESSAGE = "This site is under construction — new content coming soon.";
    const SHORT_MESSAGE = "Under construction — more coming soon.";

    const style = document.createElement("style");
    style.textContent = `
        .construction-banner {
            position: fixed;
            left: 50%;
            bottom: 16px;
            transform: translateX(-50%);
            z-index: 2000;
            display: flex;
            align-items: center;
            gap: 10px;
            max-width: calc(100vw - 32px);
            padding: 8px 18px;
            background: rgba(18, 18, 18, 0.9);
            border: 1px solid #16e0bd;
            border-radius: 999px;
            box-shadow: 0 0 10px rgba(22, 224, 189, 0.35);
            color: #ffffff;
            font-family: 'Poppins', sans-serif;
            font-size: 14px;
            line-height: 1.3;
            pointer-events: none;
            box-sizing: border-box;
        }
        .construction-banner i {
            color: #16e0bd;
            flex-shrink: 0;
        }
        .construction-banner .cb-short { display: none; }
        @media (max-width: 600px) {
            .construction-banner .cb-full { display: none; }
            .construction-banner .cb-short { display: inline; }
            .construction-banner {
                font-size: 12px;
                padding: 6px 14px;
                bottom: 10px;
                max-width: calc(100vw - 140px); /* stay clear of the +/- buttons */
            }
        }
    `;
    document.head.appendChild(style);

    function addBanner() {
        if (document.querySelector(".construction-banner")) return;
        const banner = document.createElement("div");
        banner.className = "construction-banner";
        banner.setAttribute("role", "status");
        banner.innerHTML = '<i class="fa-solid fa-person-digging" aria-hidden="true"></i><span class="cb-full"></span><span class="cb-short"></span>';
        banner.querySelector(".cb-full").textContent = MESSAGE;
        banner.querySelector(".cb-short").textContent = SHORT_MESSAGE;
        document.body.appendChild(banner);
    }

    if (document.readyState === "loading") {
        document.addEventListener("DOMContentLoaded", addBanner);
    } else {
        addBanner();
    }
})();
