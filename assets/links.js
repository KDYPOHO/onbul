// 외부 연결은 홈페이지·디스코드·인스타그램만. 주소가 정해지지 않은 곳은 비워 두면 "준비 중"으로 표시된다.
export const LINKS = {
  onmal: { discord: "https://discord.gg/W6rv7ABFpy", instagram: "https://www.instagram.com/onbul.studio/" },
  bonghwa: { discord: "https://discord.gg/W6rv7ABFpy", instagram: "https://www.instagram.com/onbul.studio/" },
};

export function applyLinks(product) {
  const set = LINKS[product] || {};
  document.querySelectorAll("[data-link]").forEach((a) => {
    const url = set[a.dataset.link];
    if (url) {
      a.href = url; a.target = "_blank"; a.rel = "noopener";
    } else {
      a.removeAttribute("href"); a.setAttribute("aria-disabled", "true");
      if (!a.querySelector(".soon")) a.insertAdjacentHTML("beforeend", ' <span class="soon">(준비 중)</span>');
    }
  });
}
