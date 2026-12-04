const discordUserId = "398101340322136075";

const realLifeName = "Lennart";
const introduceText = "Hey there! My name is " + realLifeName + "!";
const subText =
  "I'm a still-learning developer from Germany, actively interested in evolving more and more.";

const activitiesIframeUrl =
  "https://lanyard-visualizer.netlify.app/user/" +
  discordUserId +
  "?mode=iframe&title=false&background=false";

const spotifyMessage = "Listening to Spotify";
const gameMessage = "Playing a Game";
const noGameMessage = "About me";

const statusColors = {
  online: "#43b581",
  idle: "#faa61a",
  dnd: "#f04747",
};

const socialMedia = {
  github: {
    username: "name",
    url: "https://github.com/",
    color: "#FFF",
    icon: "github",
    classes: "mx-2",
  },
  spotify: {
    username: "id",
    url: "https://open.spotify.com/user/",
    color: "#1DB954",
    icon: "spotify",
    classes: "mx-2",
  },
  steam: {
    username: "id",
    url: "https://steamcommunity.com/profiles/",
    color: "#0b6498",
    icon: "steam",
    classes: "mx-2",
  },
  twitch: {
    username: "name",
    url: "https://www.twitch.tv/",
    color: "#6441a5",
    icon: "twitch",
    classes: "mx-2",
  },
  twitter: {
    username: "name",
    url: "https://twitter.com/",
    color: "#1DA1F2",
    icon: "twitter",
    classes: "mx-2",
  },
  youtube: {
    username: "id",
    url: "https://www.youtube.com/channel/",
    color: "#de1f1f",
    icon: "youtube",
    classes: "mx-2",
  },
  reddit: {
    username: "name",
    url: "https://www.reddit.com/user/",
    color: "#FF5700",
    icon: "reddit",
    classes: "mx-2",
  },
};

let currentUsername = "";
let copyResetTimer = null;
let currentActivityMode = null;

function createPhoneIconSvg() {
  const svgNS = "http://www.w3.org/2000/svg";
  const svg = document.createElementNS(svgNS, "svg");
  svg.setAttribute("viewBox", "0 0 16 16");
  svg.setAttribute("fill", "#181818");
  svg.setAttribute("aria-hidden", "true");
  svg.classList.add("imagephone");

  const path = document.createElementNS(svgNS, "path");
  path.setAttribute(
    "d",
    "M11 1a1 1 0 0 1 1 1v12a1 1 0 0 1-1 1H5a1 1 0 0 1-1-1V2a1 1 0 0 1 1-1zM5 0a2 2 0 0 0-2 2v12a2 2 0 0 0 2 2h6a2 2 0 0 0 2-2V2a2 2 0 0 0-2-2z"
  );
  const dot = document.createElementNS(svgNS, "path");
  dot.setAttribute("d", "M8 14a1 1 0 1 0 0-2 1 1 0 0 0 0 2");

  svg.appendChild(path);
  svg.appendChild(dot);
  return svg;
}

function setCopyIcon(iconClass) {
  const icon = document.getElementById("buttoncopystandard");
  if (!icon) return;
  icon.className = "text-white bi " + iconClass;
}

function copyToClipboard() {
  if (!currentUsername || !navigator.clipboard) {
    setCopyIcon("bi-clipboard-x-fill");
    return;
  }

  navigator.clipboard
    .writeText(currentUsername)
    .then(() => {
      setCopyIcon("bi-clipboard-check-fill");
    })
    .catch(() => {
      setCopyIcon("bi-clipboard-x-fill");
    })
    .finally(() => {
      if (copyResetTimer) {
        clearTimeout(copyResetTimer);
      }
      copyResetTimer = setTimeout(() => {
        setCopyIcon("bi-clipboard");
      }, 2000);
    });
}

function initCopyButton() {
  const buttonCopyLink = document.querySelector("#buttoncopy a");
  if (!buttonCopyLink) return;

  buttonCopyLink.addEventListener("click", (event) => {
    event.preventDefault();
    copyToClipboard();
  });

  buttonCopyLink.addEventListener("keydown", (event) => {
    if (event.key === "Enter" || event.key === " ") {
      event.preventDefault();
      copyToClipboard();
    }
  });
}

function renderActivities(data) {
  const activities = document.getElementById("activities");
  if (!activities) return;

  const hasActivities = Array.isArray(data.activities) && data.activities.length > 0;
  const mode = hasActivities
    ? data.listening_to_spotify
      ? "spotify"
      : "game"
    : "none";

  if (mode === currentActivityMode) return;
  currentActivityMode = mode;

  const wrapper = document.createElement("div");
  wrapper.className = "text-white-50 one ms-lg-2";

  const heading = document.createElement("p");
  heading.className = "fw-bold text-uppercase";

  if (mode === "spotify") {
    heading.classList.add("spacing-spotify");
    heading.textContent = spotifyMessage;
    wrapper.appendChild(heading);

    const iframe = document.createElement("iframe");
    iframe.className = "iframe-spotify";
    iframe.src = activitiesIframeUrl;
    iframe.title = "Discord Spotify Activity";
    activities.replaceChildren(wrapper, iframe);
  } else if (mode === "game") {
    heading.classList.add("spacing-game");
    heading.textContent = gameMessage;
    wrapper.appendChild(heading);

    const iframe = document.createElement("iframe");
    iframe.className = "iframe-spotify iframe-game";
    iframe.src = activitiesIframeUrl;
    iframe.title = "Discord Game Activity";
    activities.replaceChildren(wrapper, iframe);
  } else {
    heading.classList.add("spacing");
    heading.textContent = noGameMessage;

    const bio = document.createElement("div");
    bio.className = "mb-3";

    const introLine = document.createElement("div");
    introLine.textContent = introduceText;

    const subLine = document.createElement("div");
    subLine.textContent = subText;

    bio.appendChild(introLine);
    bio.appendChild(subLine);

    wrapper.appendChild(heading);
    wrapper.appendChild(bio);
    activities.replaceChildren(wrapper);
  }
}

initCopyButton();

lanyard({
  userId: discordUserId,
  socket: true,
  onPresenceUpdate: (data) => {
    if (!data || !data.discord_user) return;

    const status = document.getElementById("pfpstatus");
    const discordprofilepic = document.getElementById("discordprofilepic");
    const discordbanner = document.getElementById("discordbanner");
    const discordtext = document.getElementById("discordtext");

    currentUsername = data.discord_user.username || "";

    if (status) {
      if (data.active_on_discord_mobile) {
        status.replaceChildren(createPhoneIconSvg());
      } else {
        status.replaceChildren();
      }
      status.style.background = statusColors[data.discord_status] || "#747f8d";
    }

    if (discordprofilepic && data.discord_user.avatar) {
      if (discordprofilepic.dataset.avatar !== data.discord_user.avatar) {
        discordprofilepic.dataset.avatar = data.discord_user.avatar;
        const avatarImg = document.createElement("img");
        avatarImg.src =
          "https://cdn.discordapp.com/avatars/" +
          encodeURIComponent(discordUserId) +
          "/" +
          encodeURIComponent(data.discord_user.avatar) +
          ".webp?size=128";
        avatarImg.className = "w-100 rounded-circle";
        avatarImg.draggable = false;
        avatarImg.alt = realLifeName + " Profile Picture";
        discordprofilepic.replaceChildren(avatarImg);
      }
    }

      if (discordbanner && !discordbanner.hasChildNodes()) {
        const bannerImg = document.createElement("img");
        bannerImg.src =
          "https://dcdn.dstn.to/banners/" +
          encodeURIComponent(discordUserId) +
          "?size=1280";
        bannerImg.draggable = false;
        bannerImg.alt = "Profile Banner";
        discordbanner.replaceChildren(bannerImg);
      }

        if (discordtext) {
          const usernameSpan = document.createElement("span");
          usernameSpan.className = "h4 text-white whitney";
          usernameSpan.textContent = currentUsername;
          discordtext.replaceChildren(usernameSpan);
        }

        renderActivities(data);
      },
    });

fetch("https://dcdn.dstn.to/profile/" + encodeURIComponent(discordUserId))
  .then((response) => {
    if (!response.ok) {
      throw new Error("Profile fetch failed: " + response.status);
    }
    return response.json();
  })
  .then((data) => {
    const accountsdiv = document.getElementById("accountsdiv");
    if (!accountsdiv || !Array.isArray(data.connected_accounts)) return;

    const fragment = document.createDocumentFragment();

        for (const account of data.connected_accounts) {
          const config = socialMedia[account.type];
          if (!config || !config.url || !config.icon) continue;

        const handle = config.username === "id" ? account.id : account.name;
        if (!handle) continue;

        const link = document.createElement("a");
        link.href = config.url + encodeURIComponent(handle);
        link.target = "_blank";
        link.rel = "noopener noreferrer";
        link.className = config.classes;
        link.style.setProperty("color", config.color, "important");
        link.setAttribute("aria-label", account.type);

        const icon = document.createElement("i");
        icon.className = "bi bi-" + config.icon;
        icon.setAttribute("aria-hidden", "true");

        link.appendChild(icon);
        fragment.appendChild(link);
      }

      accountsdiv.replaceChildren(fragment);
    })
  .catch(() => {
    // Keep page functional if profile connection API is unreachable
  });
