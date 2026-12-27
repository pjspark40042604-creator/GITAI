// 수치 출처: NASA Planetary Fact Sheet
// https://nssdc.gsfc.nasa.gov/planetary/factsheet/
const planets = [
  {
    id: "mercury", name: "수성", en: "Mercury", km: 4879, color: "#c3b8aa",
    skin: "linear-gradient(150deg, #c9beb0, #8d8378)",
    summary: "태양과 가장 가깝고 여덟 행성 중 가장 작아요. 공기가 거의 없어요.",
    distance: "5,790만 km", year: "88일", day: "약 176일", temp: "167°C", moons: "없음",
    fun: "하루가 1년보다 길어요. 해가 떠서 다시 뜰 때까지 태양을 두 바퀴 돌아요."
  },
  {
    id: "venus", name: "금성", en: "Venus", km: 12104, color: "#e8c07a",
    skin: "linear-gradient(165deg, #f0d9a4, #d9a65a 55%, #b97f3d)",
    summary: "크기는 지구와 비슷하지만 두꺼운 대기가 열을 가두고 있어요. 평균 기온이 가장 높은 행성이에요.",
    distance: "1억 820만 km", year: "약 225일", day: "약 117일", temp: "464°C", moons: "없음",
    fun: "지구와 반대 방향으로 돌아요. 그래서 금성에서는 해가 서쪽에서 떠요."
  },
  {
    id: "earth", name: "지구", en: "Earth", km: 12756, color: "#7db7ea",
    skin: "radial-gradient(ellipse 50% 7% at 50% 0%, #eef4f7 98%, transparent), radial-gradient(ellipse 40% 6% at 50% 100%, #eef4f7 98%, transparent), radial-gradient(ellipse 24% 15% at 24% 27%, #5f9f63 98%, transparent), radial-gradient(ellipse 11% 14% at 32% 39%, #5f9f63 98%, transparent), radial-gradient(ellipse 12% 19% at 41% 66%, #5f9f63 98%, transparent), radial-gradient(ellipse 17% 13% at 74% 43%, #5f9f63 98%, transparent), radial-gradient(ellipse 10% 18% at 78% 58%, #5f9f63 98%, transparent), radial-gradient(ellipse 20% 9% at 78% 23%, #5f9f63 98%, transparent), #3478bd",
    summary: "우리가 사는 행성이에요. 표면에 바다가 있고, 지금까지 생명체가 확인된 유일한 곳이에요.",
    distance: "1억 4,960만 km", year: "약 365일", day: "24시간", temp: "15°C", moons: "1개",
    fun: "여덟 행성 중 밀도가 가장 높아요."
  },
  {
    id: "mars", name: "화성", en: "Mars", km: 6792, color: "#ec8f68",
    skin: "radial-gradient(ellipse at 50% 2%, #f3e6dc 0 11%, transparent 12%), linear-gradient(160deg, #d9764c, #a3472a)",
    summary: "녹슨 철 성분이 많은 흙 때문에 붉게 보여요. 지름은 지구의 절반 정도예요.",
    distance: "2억 2,800만 km", year: "687일", day: "24.7시간", temp: "-65°C", moons: "2개",
    fun: "하루 길이가 지구와 거의 같아요. 40분 정도만 더 길어요."
  },
  {
    id: "jupiter", name: "목성", en: "Jupiter", km: 142984, color: "#e3b48c",
    skin: "radial-gradient(ellipse 15% 8% at 64% 66%, #b4552f 0 98%, transparent), linear-gradient(#b79877 0 12%, #ead8bd 12% 26%, #b9805a 26% 38%, #f0e2cb 38% 54%, #c08a62 54% 70%, #e6d0b1 70% 84%, #a98a6c 84%)",
    summary: "태양계에서 가장 큰 행성이에요. 대부분 수소와 헬륨으로 이루어져 있고, 거대한 폭풍인 대적점이 있어요.",
    distance: "7억 7,850만 km", year: "약 11.9년", day: "9.9시간", temp: "-110°C", moons: "95개",
    fun: "나머지 일곱 행성을 모두 합친 것보다 약 2.5배 무거워요."
  },
  {
    id: "saturn", name: "토성", en: "Saturn", km: 120536, color: "#e5cb92", ring: true,
    skin: "linear-gradient(#c5a971 0 18%, #e8d3a0 18% 40%, #d3b578 40% 58%, #ecdcb2 58% 78%, #bfa26b 78%)",
    summary: "얼음과 암석 조각으로 이루어진 크고 뚜렷한 고리가 있어요.",
    distance: "14억 3,200만 km", year: "약 29.4년", day: "10.7시간", temp: "-140°C", moons: "274개",
    fun: "평균 밀도가 물보다 낮은 유일한 행성이에요."
  },
  {
    id: "uranus", name: "천왕성", en: "Uranus", km: 51118, color: "#9fdde0",
    skin: "linear-gradient(100deg, #c2eced, #82c6cd)",
    summary: "대기 속 메탄 때문에 옅은 청록색으로 보이는 얼음 행성이에요.",
    distance: "28억 6,700만 km", year: "약 83.7년", day: "17.2시간", temp: "-195°C", moons: "28개",
    fun: "자전축이 약 98도 기울어져서 옆으로 누운 채 태양을 돌아요."
  },
  {
    id: "neptune", name: "해왕성", en: "Neptune", km: 49528, color: "#8fb4f5",
    skin: "linear-gradient(170deg, #86b2ea, #4a78c4)",
    summary: "태양에서 가장 먼 행성이에요. 춥고 어두우며 아주 빠른 바람이 불어요.",
    distance: "45억 1,500만 km", year: "약 164년", day: "16.1시간", temp: "-200°C", moons: "16개",
    fun: "태양까지의 거리가 지구보다 약 30배 멀어요."
  }
];

const earth = planets.find((p) => p.id === "earth");
const largest = Math.max(...planets.map((p) => p.km));
const $ = (id) => document.getElementById(id);
let current = 0;

function drawPlanet(planet, size) {
  const el = document.createElement("span");
  el.className = planet.ring ? "planet ringed" : "planet";
  el.style.display = "block";
  el.style.setProperty("--size", size);
  el.style.setProperty("--skin", planet.skin);
  el.setAttribute("aria-hidden", "true");
  const ball = document.createElement("span");
  ball.className = "ball";
  el.append(ball);
  return el;
}

function compareText(planet) {
  if (planet === earth) return `지름 ${planet.km.toLocaleString("ko-KR")} km`;
  const ratio = (planet.km / earth.km).toFixed(planet.km > earth.km ? 1 : 2);
  return `지구와 실제 크기 비율로 비교한 모습이에요. 지름이 지구의 약 ${ratio}배예요.`;
}

function show(index) {
  current = (index + planets.length) % planets.length;
  const planet = planets[current];

  document.documentElement.style.setProperty("--accent", planet.color);
  [...$("orbit").children].forEach((button, i) => {
    button.setAttribute("aria-pressed", String(i === current));
  });

  // 더 큰 쪽을 최대 크기로 두고, 다른 쪽을 실제 비율로 줄여요
  const biggest = Math.max(planet.km, earth.km);
  const sizeOf = (p) => `calc(var(--max) * ${p.km / biggest})`;
  const shown = planet === earth ? [planet] : [planet, earth];
  $("scale").replaceChildren(...shown.map((p) => drawPlanet(p, sizeOf(p))));
  $("caption").textContent = compareText(planet);

  const en = document.createElement("span");
  en.lang = "en";
  en.textContent = planet.en;
  $("name").replaceChildren(planet.name, en);
  $("summary").textContent = planet.summary;
  $("fun").textContent = planet.fun;

  const facts = [
    ["지름", `${planet.km.toLocaleString("ko-KR")} km`],
    ["태양과의 거리", planet.distance],
    ["1년 길이", planet.year],
    ["하루 길이", planet.day],
    ["평균 기온", planet.temp],
    ["위성", planet.moons]
  ];
  $("facts").replaceChildren(...facts.map(([label, value]) => {
    const row = document.createElement("div");
    const dt = document.createElement("dt");
    const dd = document.createElement("dd");
    dt.textContent = label;
    dd.textContent = value;
    row.append(dt, dd);
    return row;
  }));

  const before = planets[(current - 1 + planets.length) % planets.length];
  const after = planets[(current + 1) % planets.length];
  $("prev").textContent = `← ${before.name}`;
  $("next").textContent = `${after.name} →`;
}

function select(index) {
  show(index);
  history.replaceState(null, "", `#${planets[current].id}`);
}

function showFromAddress() {
  const index = planets.findIndex((p) => p.id === location.hash.slice(1));
  show(index >= 0 ? index : planets.indexOf(earth));
}

planets.forEach((planet, i) => {
  const button = document.createElement("button");
  button.type = "button";
  button.className = "pick";
  const slot = document.createElement("span");
  slot.className = "slot";
  // 작은 행성도 보이도록 크기 차이를 줄여서 그려요
  slot.append(drawPlanet(planet, `calc(var(--shrink, 1) * ${Math.round(74 * Math.sqrt(planet.km / largest))}px)`));
  const label = document.createElement("span");
  label.className = "label";
  label.textContent = planet.name;
  button.append(slot, label);
  button.addEventListener("click", () => select(i));
  $("orbit").append(button);
});

$("prev").addEventListener("click", () => select(current - 1));
$("next").addEventListener("click", () => select(current + 1));
document.addEventListener("keydown", (event) => {
  if (event.altKey || event.ctrlKey || event.metaKey) return;
  if (event.key === "ArrowLeft") select(current - 1);
  if (event.key === "ArrowRight") select(current + 1);
});
window.addEventListener("hashchange", showFromAddress);

showFromAddress();
