(() => {
  const data = window.SCRAPBOOK || {};
  const $ = (selector, root = document) => root.querySelector(selector);

  const esc = (value = '') =>
    String(value).replace(/[&<>"']/g, character => ({
      '&': '&amp;',
      '<': '&lt;',
      '>': '&gt;',
      '"': '&quot;',
      "'": '&#39;'
    })[character]);

  document.title = data.title || 'A Little World for You';

  $('#heroTitle').innerHTML =
    `${esc(data.title || 'A Little World')}<br><em>for ${esc(data.recipient || 'You')}</em>`;

  $('#heroSubtitle').textContent = data.subtitle || '';
  $('#footerFrom').textContent = `Made for ${data.recipient || 'you'}, with care.`;

  const letter = $('#letterText');

  if (data.letter && data.letter.trim()) {
    letter.textContent = data.letter.trim();
  } else {
    letter.innerHTML =
      '<span class="letter-empty">Your letter goes here. Add it to <b>config.js</b> when you are ready.</span>';
  }

  const songs = $('#songsGrid');

  if (data.songs?.length) {
    songs.innerHTML = data.songs.map(song => `
      <article class="song-card">
        <h3>${esc(song.title)}</h3>
        <p>${esc(song.note || '')}</p>
        <iframe
          src="${esc(song.embed)}"
          title="Spotify player for ${esc(song.title)}"
          height="${Number(song.height) || 152}"
          style="height:${Number(song.height) || 152}px"
          loading="lazy"
          allow="autoplay; clipboard-write; encrypted-media; fullscreen; picture-in-picture"
          allowfullscreen>
        </iframe>
      </article>
    `).join('');
  } else {
    songs.innerHTML = `
      <div class="empty-card">
        Your Spotify songs will live here.<br>
        Add tracks to the <b>songs</b> list in config.js.
      </div>
    `;
  }

  const movies = $('#movieGrid');

  if (data.movies?.length) {
    movies.innerHTML = data.movies.map((movie, index) => `
      <figure class="movie-card" style="--angle:${index % 2 ? 1.5 : -1.5}deg">
        <img
          class="poster"
          src="${esc(movie.image)}"
          alt="${esc(movie.title)} poster"
          loading="lazy">
        <figcaption>
          ${esc(movie.title)}
          <small>${esc(movie.note || '')}</small>
        </figcaption>
      </figure>
    `).join('');

    movies.querySelectorAll('img').forEach(image => {
      image.addEventListener('error', () => {
        image.classList.add('placeholder');
        image.alt = 'Poster placeholder';
        image.src = 'data:image/svg+xml,' + encodeURIComponent(`
          <svg xmlns="http://www.w3.org/2000/svg" width="300" height="450">
            <rect width="100%" height="100%" fill="#dfd1bd"/>
            <text x="50%" y="50%" text-anchor="middle" fill="#746353"
              font-family="serif" font-size="20">Add poster image</text>
          </svg>
        `);
      });
    });
  } else {
    movies.innerHTML = `
      <div class="empty-card">
        Your favorite movie posters go on this shelf.<br>
        Add them to the <b>movies</b> list in config.js.
      </div>
    `;
  }

  const videos = $('#videoGrid');

  if (data.videos?.length) {
    videos.innerHTML = data.videos.map((item, index) => `
      <figure class="video-card" style="--angle:${index % 2 ? 1.2 : -1.2}deg">
        <video
          src="${esc(item.video)}"
          controls
          playsinline
          preload="metadata"
          aria-label="${esc(item.caption || 'Scrapbook video')}">
        </video>
        <figcaption>${esc(item.caption || '')}</figcaption>
      </figure>
    `).join('');

    videos.querySelectorAll('video').forEach(video => {
      video.addEventListener('error', () => {
        const placeholder = document.createElement('div');
        placeholder.className = 'video-placeholder';
        placeholder.textContent = 'Video could not be loaded';
        video.replaceWith(placeholder);
      });
    });
  } else {
    videos.innerHTML =
      '<div class="empty-card">Add videos to <b>assets/videos</b>, then list them in config.js.</div>';
  }
})();