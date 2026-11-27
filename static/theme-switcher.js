// Single-click Light/Dark theme toggle with localStorage persistence
(function () {
	const root = document.documentElement;

	function getTheme() {
		const attr = root.getAttribute("data-theme");
		if (attr === "light" || attr === "dark") return attr;
		return window.matchMedia && window.matchMedia("(prefers-color-scheme: light)").matches
			? "light"
			: "dark";
	}

	function applyTheme(theme, persist) {
		root.setAttribute("data-theme", theme);
		if (persist) {
			try {
				localStorage.setItem("theme", theme);
			} catch (e) {}
		}
		const btn = document.getElementById("theme-toggle");
		if (btn) {
			const next = theme === "dark" ? "Light" : "Dark";
			btn.setAttribute("title", `Switch to ${next} Theme`);
			btn.setAttribute("aria-pressed", String(theme === "light"));
		}
	}

	function init() {
		let stored = null;
		try {
			stored = localStorage.getItem("theme");
		} catch (e) {}
		const initial = stored === "light" || stored === "dark" ? stored : getTheme();
		applyTheme(initial, false);

		const btn = document.getElementById("theme-toggle");
		if (btn) {
			btn.addEventListener("click", function () {
				const next = getTheme() === "dark" ? "light" : "dark";
				applyTheme(next, true);
			});
		}
	}

	if (document.readyState === "loading") {
		document.addEventListener("DOMContentLoaded", init);
	} else {
		init();
	}
})();
