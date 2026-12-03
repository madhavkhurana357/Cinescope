function getStoredList(key) {
  try {
    const data = JSON.parse(localStorage.getItem(key) || "[]");
    return Array.isArray(data) ? data.map(Number) : [];
  } catch {
    return [];
  }
}

function getWatchlist() {
  return getStoredList("cinescopeWatchlist");
}

function getWatched() {
  return getStoredList("cinescopeWatched");
}

function saveList(key, list) {
  localStorage.setItem(key, JSON.stringify(list));
}

function toggleWatchlist(id) {
  let list = getWatchlist();

  if (list.includes(id)) {
    list = list.filter((item) => item !== id);
  } else {
    list.push(id);
  }

  saveList("cinescopeWatchlist", list);
  renderCurrentPage();
}

function toggleWatched(id) {
  let list = getWatched();

  if (list.includes(id)) {
    list = list.filter((item) => item !== id);
  } else {
    list.push(id);
  }

  saveList("cinescopeWatched", list);
  renderCurrentPage();
}

function movieCard(movie) {
  const saved = getWatchlist().includes(movie.id);
  const watched = getWatched().includes(movie.id);

  return `
        <article class="movie-card">

            <a href="movie.html?id=${movie.id}"
               class="poster-wrap">

                <img src="${movie.poster}"
                     alt="${movie.title} poster"
                     loading="lazy"
                     onerror="this.src='https://placehold.co/400x600/222/fff?text=No+Poster'">

                <span class="rating">
                    ★ ${movie.rating}
                </span>

            </a>

            <div class="card-info">

                <h3>${movie.title}</h3>

                <div class="card-meta">
                    ${movie.year} · ${movie.genre}
                </div>

                <div class="status-tags">
                    ${saved ? '<span class="status-tag saved-tag">In Watchlist</span>' : ""}
                    ${watched ? '<span class="status-tag watched-tag">Watched ✓</span>' : ""}
                </div>

                <div class="card-actions">

                    <button
                        class="small-btn ${saved ? "saved" : ""}"
                        onclick="toggleWatchlist(${movie.id})">

                        ${saved ? "Remove from Watchlist" : "+ Watchlist"}

                    </button>

                    <button
                        class="small-btn ${watched ? "watched-btn" : ""}"
                        onclick="toggleWatched(${movie.id})">

                        ${watched ? "Mark as Not Watched" : "Mark as Watched"}

                    </button>

                </div>

            </div>
        </article>
    `;
}

function renderGrid(elementId, list) {
  const element = document.getElementById(elementId);

  if (!element) return;

  if (list.length === 0) {
    element.innerHTML = `
            <div class="empty" style="grid-column:1/-1">
                <h2>No movies found</h2>
                <p>Try changing your search or filters.</p>
            </div>
        `;
    return;
  }

  element.innerHTML = list.map(movieCard).join("");
}

function renderCurrentPage() {
  if (document.getElementById("all-movies")) {
    filterMovies();
  }

  if (document.getElementById("watchlist-movies")) {
    const list = movies.filter((movie) => getWatchlist().includes(movie.id));

    renderGrid("watchlist-movies", list);

    const count = document.getElementById("watchlist-count");

    if (count) {
      count.textContent = `${list.length} movie${list.length === 1 ? "" : "s"} saved`;
    }
  }

  if (document.getElementById("popular-movies")) {
    document.getElementById("popular-movies").innerHTML = movies
      .slice(0, 5)
      .map(movieCard)
      .join("");

    document.getElementById("top-movies").innerHTML = [...movies]
      .sort((a, b) => b.rating - a.rating)
      .slice(0, 5)
      .map(movieCard)
      .join("");
  }

  if (document.getElementById("movie-detail")) {
    renderMovieDetail();
  }
}
