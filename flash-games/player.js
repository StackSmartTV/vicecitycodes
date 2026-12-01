(function () {
  var games = window.DMS_FLASH_GAMES || [];
  var list = document.getElementById("game-list");
  var stage = document.getElementById("stage");
  var credit = document.getElementById("game-credit");
  var status = document.getElementById("game-status");
  var fs = document.getElementById("fullscreen");
  var player = null;

  function el(tag, text) {
    var node = document.createElement(tag);
    if (text) node.textContent = text;
    return node;
  }

  function showCredit(game) {
    credit.replaceChildren();
    credit.appendChild(el("h2", game.title));
    var p = el("p", game.summary);
    credit.appendChild(p);
    var meta = el("p");
    meta.appendChild(document.createTextNode(game.author + " · " + game.year + " · " + game.license + ". "));
    var lic = el("a", "License text");
    lic.href = game.licenseUrl;
    meta.appendChild(lic);
    meta.appendChild(document.createTextNode(" · "));
    var src = el("a", "Source repository");
    src.href = game.sourceUrl;
    src.target = "_blank";
    src.rel = "noopener";
    meta.appendChild(src);
    credit.appendChild(meta);
    credit.appendChild(el("p", game.notes + " Commit " + game.sourceCommit + "."));
  }

  function mark(id) {
    list.querySelectorAll(".game-pick").forEach(function (btn) {
      var on = btn.dataset.id === id;
      btn.setAttribute("aria-pressed", on ? "true" : "false");
    });
  }

  function load(game) {
    showCredit(game);
    mark(game.id);
    status.textContent = "Loading " + game.title + "…";
    if (player) {
      player.remove();
      player = null;
    }
    var apiRoot = window.RufflePlayer && window.RufflePlayer.newest && window.RufflePlayer.newest();
    if (!apiRoot) {
      status.textContent = "Ruffle did not load, so the game cannot start.";
      return;
    }
    player = apiRoot.createPlayer();
    player.className = "ruffle-stage";
    stage.appendChild(player);
    var api = typeof player.ruffle === "function" ? player.ruffle() : player;
    Promise.resolve(api.load(game.file)).then(function () {
      status.textContent = "Playing " + game.title + ". Tap or click the stage.";
    }).catch(function () {
      status.textContent = game.title + " did not start.";
    });
  }

  games.forEach(function (game) {
    var item = el("li");
    var btn = el("button");
    btn.type = "button";
    btn.className = "game-pick";
    btn.dataset.id = game.id;
    btn.setAttribute("aria-pressed", "false");
    btn.appendChild(el("strong", game.title));
    btn.appendChild(el("span", game.license + " · " + game.author));
    btn.addEventListener("click", function () {
      if (history.replaceState) history.replaceState(null, "", "#" + game.id);
      else location.hash = game.id;
      load(game);
    });
    item.appendChild(btn);
    list.appendChild(item);
  });

  if (fs) {
    fs.addEventListener("click", function () {
      var target = stage;
      if (target.requestFullscreen) target.requestFullscreen();
    });
  }

  var hash = (location.hash || "").replace("#", "");
  var first = games.filter(function (game) { return game.id === hash; })[0] || games[0];
  if (first) load(first);
})();
