// Lazy-loaded Fuse.js search with Ctrl+K / Cmd+K toggle, Escape/click-outside close,
// keyboard arrow navigation, and HTML-escaped snippet rendering.
(function () {
	let fuse = null;
	let indexPromise = null;
	let activeIdx = -1;

	function escapeHtml(str) {
		return String(str)
			.replace(/&/g, "&amp;")
			.replace(/</g, "&lt;")
			.replace(/>/g, "&gt;")
			.replace(/"/g, "&quot;")
			.replace(/'/g, "&#39;");
	}

	function loadScript(src) {
		return new Promise((resolve, reject) => {
			if (typeof Fuse !== "undefined") {
				resolve();
				return;
			}
			const existing = document.querySelector(`script[src="${src}"]`);
			if (existing) {
				existing.addEventListener("load", resolve, { once: true });
				existing.addEventListener("error", reject, { once: true });
				return;
			}
			const s = document.createElement("script");
			s.src = src;
			s.async = true;
			s.onload = resolve;
			s.onerror = reject;
			document.head.appendChild(s);
		});
	}

	function initIndex() {
		if (fuse) return Promise.resolve(fuse);
		if (indexPromise) return indexPromise;

		const searchIndexElem = document.getElementById("search-index");
		if (!searchIndexElem) return Promise.resolve(null);
		const indexUrl = searchIndexElem.textContent.trim();
		const fuseMeta = document.querySelector('meta[name="fuse-src"]');
		const fuseSrc = fuseMeta ? fuseMeta.getAttribute("content") : "/fuse.js";

		indexPromise = Promise.all([
			loadScript(fuseSrc),
			fetch(indexUrl).then((res) => {
				if (!res.ok) throw new Error(`HTTP error! status: ${res.status}`);
				return res.json();
			})
		])
			.then(([, data]) => {
				fuse = new Fuse(data, {
					includeScore: false,
					includeMatches: true,
					ignoreLocation: true,
					threshold: 0.2,
					keys: [
						{ name: "title", weight: 3 },
						{ name: "description", weight: 2 },
						{ name: "body", weight: 1 }
					]
				});
				return fuse;
			})
			.catch((err) => {
				indexPromise = null;
				console.error("Search initialization failed:", err);
				return null;
			});

		return indexPromise;
	}

	function initSearch() {
		const searchBar = document.getElementById("search-bar");
		const searchResults = document.getElementById("search-results");
		const searchContainer = document.getElementById("search-container");
		const searchToggle = document.getElementById("search-toggle");
		const shortcutBadge = document.getElementById("search-shortcut-badge");

		if (shortcutBadge && /Mac|iPod|iPhone|iPad/.test(navigator.platform || navigator.userAgent || "")) {
			shortcutBadge.textContent = "⌘K";
		}

		const MAX_ITEMS = 10;
		const MAX_RESULTS = 3;

		function updateSelection(items) {
			items.forEach((item, i) => {
				item.classList.toggle("selected", i === activeIdx);
			});
			if (activeIdx >= 0 && items[activeIdx]) {
				items[activeIdx].scrollIntoView({ block: "nearest" });
			}
		}

		function makeTeaser(result, searchVal) {
			const TEASER_SIZE = 24;
			const safeUrl = escapeHtml(result.item.url);
			const safeTitle = escapeHtml(result.item.title);
			let output = `<div class="search-result item"><a class="result-title" href="${safeUrl}">${safeTitle}</a>`;

			if (result.matches) {
				for (const match of result.matches) {
					if (match.key === "title") continue;
					const indices = match.indices
						.slice()
						.sort((a, b) => Math.abs(a[1] - a[0] - searchVal.length) - Math.abs(b[1] - b[0] - searchVal.length))
						.slice(0, MAX_RESULTS);
					const value = match.value || "";

					for (const ind of indices) {
						const start = Math.max(0, ind[0] - TEASER_SIZE);
						const end = Math.min(value.length, ind[1] + TEASER_SIZE + 1);
						output +=
							"<span>" +
							escapeHtml(value.substring(start, ind[0])) +
							`<strong>${escapeHtml(value.substring(ind[0], ind[1] + 1))}</strong>` +
							escapeHtml(value.substring(ind[1] + 1, end)) +
							"</span>";
					}

					if (match.indices.length > MAX_RESULTS) {
						const moreMatchesElem = document.getElementById("more-matches-text");
						const moreMatchesText = moreMatchesElem ? moreMatchesElem.textContent : "$MATCHES more matches";
						output += `<span class="more-matches">${escapeHtml(moreMatchesText.replace("$MATCHES", `+${match.indices.length - MAX_RESULTS}`))}</span>`;
					}
				}
			}
			return output + "</div>";
		}

		function runSearch() {
			if (!searchBar || !searchResults) return;
			const searchVal = searchBar.value.trim();
			activeIdx = -1;
			if (!searchVal) {
				searchResults.innerHTML = "";
				searchResults.style.display = "none";
				return;
			}
			if (!fuse) {
				initIndex().then((ready) => {
					if (ready && searchBar.value.trim() === searchVal) runSearch();
				});
				return;
			}

			const results = fuse.search(searchVal, { limit: MAX_ITEMS });
			if (results.length === 0) {
				searchResults.innerHTML = `<div class="search-empty">No results for &ldquo;${escapeHtml(searchVal)}&rdquo;</div>`;
				searchResults.style.display = "flex";
				return;
			}

			searchResults.innerHTML = results.map((r) => makeTeaser(r, searchVal)).join("");
			searchResults.style.display = "flex";
		}

		function openSearch() {
			initIndex();
			if (searchContainer) {
				searchContainer.classList.add("active");
				if (searchBar) {
					searchBar.removeAttribute("disabled");
					searchBar.focus();
					searchBar.select();
				}
			}
		}

		function closeSearch() {
			activeIdx = -1;
			if (searchContainer && searchContainer.classList.contains("active")) {
				searchContainer.classList.remove("active");
				if (searchBar) {
					searchBar.setAttribute("disabled", "");
					searchBar.blur();
				}
				if (searchResults) {
					searchResults.style.display = "none";
				}
			}
		}

		function toggleSearch() {
			if (searchContainer && searchContainer.classList.contains("active")) {
				closeSearch();
			} else {
				openSearch();
			}
		}

		if (searchBar && searchResults) {
			searchBar.addEventListener("input", runSearch);
			searchBar.addEventListener("keydown", (e) => {
				const items = Array.from(searchResults.querySelectorAll(".search-result"));
				if (!items.length) return;
				if (e.key === "ArrowDown") {
					e.preventDefault();
					activeIdx = (activeIdx + 1) % items.length;
					updateSelection(items);
				} else if (e.key === "ArrowUp") {
					e.preventDefault();
					activeIdx = (activeIdx - 1 + items.length) % items.length;
					updateSelection(items);
				} else if (e.key === "Enter" && activeIdx >= 0) {
					e.preventDefault();
					const link = items[activeIdx].querySelector("a");
					if (link) window.location.href = link.href;
				}
			});
		}

		document.addEventListener("keydown", (event) => {
			if ((event.ctrlKey || event.metaKey) && (event.key === "k" || event.key === "K")) {
				event.preventDefault();
				toggleSearch();
				return;
			}
			if (event.key === "Escape" && searchContainer && searchContainer.classList.contains("active")) {
				event.preventDefault();
				closeSearch();
			}
		});

		document.addEventListener("click", (event) => {
			if (!searchContainer || !searchContainer.classList.contains("active")) return;
			const siteNav = document.getElementById("site-nav");
			if (siteNav && !siteNav.contains(event.target)) {
				closeSearch();
			}
		});

		if (searchToggle) {
			searchToggle.addEventListener("click", toggleSearch);
		}
	}

	if (document.readyState === "loading") {
		document.addEventListener("DOMContentLoaded", initSearch);
	} else {
		initSearch();
	}
})();
