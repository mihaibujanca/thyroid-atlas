// The anatomical plate is drawn once and packed with the book.
const { chromium } = require("playwright");
let seed = 173823;
function rnd() {
  return (seed = (seed * 16807) % 2147483647) / 2147483647;
}
function range(n, f) {
  return Array.from({ length: n }, (_, i) => f(i)).join("");
}
function path(d, fill = "none", s = "#486760", w = 1, o = 1) {
  return (
    '<path d="' +
    d +
    '" fill="' +
    fill +
    '" stroke="' +
    s +
    '" stroke-width="' +
    w +
    '" opacity="' +
    o +
    '"/>'
  );
}
function circle(x, y, r, f, op = 1) {
  return (
    '<circle cx="' +
    x +
    '" cy="' +
    y +
    '" r="' +
    r +
    '" fill="' +
    f +
    '" opacity="' +
    op +
    '"/>'
  );
}
const gradient = (id, colors, type = "linear", args = "") =>
  "<" +
  type +
  'Gradient id="' +
  id +
  '" ' +
  args +
  ">" +
  colors
    .split(" ")
    .map(
      (color, i, arr) =>
        '<stop offset="' +
        i / (arr.length - 1) +
        '" stop-color="#' +
        color +
        '"/>',
    )
    .join("") +
  "</" +
  type +
  "Gradient>";
const base =
  "M237 223 C215 221 211 192 205 171 C198 143 182 121 166 130 C150 136 136 177 136 202 C131 225 137 244 140 260 C147 277 151 299 173 293 C191 292 195 274 204 265 C213 253 221 254 237 255 C258 254 263 263 272 277 C294 307 320 295 326 269 C336 225 340 187 325 153 Q311 115 295 126 C276 131 269 164 263 189 C258 212 252 224 237 223Z";
const para =
  "M50 -10 Q50 112 108 213 Q138 267 36 378 L192 377 Q167 308 153 212 Q145 109 116 -10Z";
const muscle = "M81 -3 C76 94 93 222 172 347 L224 392 C155 207 162 106 139 -3Z";
const wing =
  "M90 364 C156 270 157 199 134 -3 L183 -3 Q169 82 192 131 L203 347Z";
const cartilage =
  "M230 79 Q246 65 270 59 L286 9 Q288 28 291 108 Q283 139 254 148 L233 161 Q198 151 176 122 L174 26 L185 56 Q211 59 230 79Z";
function group(side) {
  return (
    "<g " +
    (side ? 'transform="translate(470) scale(-1 1)"' : "") +
    ">" +
    path(para, "url(#mute)", "#728b84", 0.7, 0.45) +
    path(wing, "url(#muscle)", "#59736a", 1, 0.65) +
    path(muscle, "url(#muscle)", "#657b77", 1, 0.76) +
    range(78, (i) => {
      let t = rnd(),
        x = 80 + 60 * t;
      return path(
        "M" +
          x +
          " " +
          (-30 + rnd() * 55) +
          " C" +
          (75 + 94 * t) +
          " 130 " +
          (115 + 42 * t) +
          " 227 " +
          (181 + 41 * t) +
          " " +
          (362 + rnd() * 42),
        "none",
        rnd() > 0.5 ? "#62827c" : "#ffffff",
        rnd() * 1 + 0.2,
        0.32,
      );
    }) +
    range(34, (i) => {
      let t = rnd();
      return path(
        "M" +
          (140 + 46 * t) +
          " -3 C" +
          (148 + 20 * t) +
          " 130 " +
          (168 + 9 * t) +
          " 220 " +
          (98 + 92 * t) +
          " 362",
        "none",
        rnd() > 0.4 ? "#6a8179" : "white",
        0.8,
        0.24,
      );
    }) +
    "</g>"
  );
}
let svg =
  '<svg xmlns="http://www.w3.org/2000/svg" width="510" height="390" viewBox="0 0 510 390"><defs>' +
  gradient("mute", "faf9f2 dae0d9 fffffa a2b7ae c8d4cb") +
  gradient("muscle", "f6f7ed aebeb7 e3ebe4 f4f3ea b5c6bf 8ca89f") +
  gradient("tube", "79958c cdD6ca f8f7e9 eeeedc c8d6ca 719189") +
  gradient("ring", "839c93 d2ddd2 f6f5e9 e9ecdc c3d3cc 789990") +
  gradient("larynx", "b7c8bf eeefe3 dfe6d9 b0c1b6 f5f5e9 b3c9c1 94afa8") +
  gradient(
    "red",
    "943c30 d77055 f89d7b e48265 be5346 d56b52 f58c69 c25a45 913630",
  ) +
  gradient(
    "granule",
    "fff4d8 f79874 d35b47 8f292b",
    "radial",
    'cx=".35" cy=".2" r=".75"',
  ) +
  '<radialGradient id="fade" cx=".49" cy=".52" r=".51"><stop offset=".48" stop-color="white"/><stop offset="1" stop-color="black"/></radialGradient><mask id="soft"><ellipse fill="url(#fade)" cx="235" cy="188" rx="232" ry="208"/></mask><clipPath id="gland"><path d="' +
  base +
  '"/></clipPath><clipPath id="cart"><path d="' +
  cartilage +
  '"/></clipPath></defs>' +
  '<g mask="url(#soft)">' +
  group(0) +
  group(1) +
  path("M184 99 L283 99 L275 414 L190 414Z", "url(#tube)") +
  range(12, (i) => {
    let y = 148 + i * 21;
    return (
      path(
        "M185 " + y + "q50 -10 100 0 q7 5 -1 16 q-44 -9 -98 0 q-6 -4 -1 -16Z",
        "url(#ring)",
        "#6f9084",
        1,
        0.94,
      ) +
      path("M190 " + (y + 3) + "q46 -9 88 0", "none", "white", 2, 0.95) +
      path("M195 " + (y + 13) + "q42 -8 81 -1", "none", "#779187", 1, 0.7)
    );
  }) +
  path("M183 115Q230 140 286 112L281 160Q243 177 190 160Z", "url(#tube)") +
  path(cartilage, "url(#larynx)") +
  '<g clip-path="url(#cart)">' +
  range(138, (i) => {
    let x = 168 + rnd() * 132;
    return path(
      "M" + x + " 51l" + (236 - x) * 0.12 + " " + (26 + rnd() * 114),
      "none",
      rnd() < 0.63 ? "#669184" : "#ffffff",
      0.4 + rnd(),
      rnd() * 0.47,
    );
  }) +
  range(77, (i) =>
    path(
      "M157 " +
        (50 + i * 1.1) +
        "Q216 " +
        (48 + i * 1.31) +
        " 238 " +
        (79 + i * 1.1) +
        "L300 " +
        (44 + i),
      "none",
      "#486961",
      0.5,
      0.18,
    ),
  ) +
  "</g>" +
  path(
    "M178 41Q216 45 234 51Q260 46 295 37L300 49Q283 52 237 64Q207 54 175 55Z",
    "url(#tube)",
  ) +
  path(
    "M163 26Q233 50 306 23L312 38Q305 49 241 55Q194 54 158 42Z",
    "url(#ring)",
  ) +
  '<g transform="translate(2 5)">' +
  path(base, "#193d37", "none", 0, 0.28) +
  "</g>" +
  path(base, "url(#red)", "#95372a", 2) +
  '<g clip-path="url(#gland)">' +
  range(350, (i) => {
    let x = rnd() * 226 + 124,
      y = rnd() * 195 + 115;
    return circle(x, y, 3 + rnd() * 17, "url(#granule)", rnd() * 0.42);
  }) +
  range(3850, (i) => {
    let x = 130 + 211 * rnd(),
      y = 120 + 180 * rnd(),
      r = 1 + rnd() * 3;
    return circle(x, y, r, "url(#granule)", 0.12 + 0.55 * rnd());
  }) +
  range(92, (i) => {
    let x = rnd() * 220 + 127,
      y = rnd() * 173 + 123;
    return path(
      "M" + x + " " + y + "q-14 3 -8 17t-6 28",
      "none",
      rnd() > 0.5 ? "#8a3026" : "#fff2cd",
      0.5 + rnd() * 0.8,
      0.32,
    );
  }) +
  range(
    16,
    (i) =>
      '<g transform="translate(' +
      (i % 2 === 0 ? 0 : 470) +
      "," +
      (i * 7 - 22) +
      ") scale(" +
      (i % 2 === 0 ? 1 : -1) +
      ',1)">' +
      path(
        "M127 141Q169 153 158 174C143 189 174 214 174 230S145 260 173 270",
        "none",
        "#992f2a",
        0.6,
        0.59,
      ) +
      "</g>",
  ) +
  range(5200, (i) =>
    circle(
      130 + rnd() * 210,
      120 + rnd() * 180,
      0.2 + rnd() * 0.8,
      rnd() < 0.48 ? "#6e201e" : "#ffe6c1",
      0.5 * rnd(),
    ),
  ) +
  "</g>" +
  path(
    "M176 132Q150 139 142 201Q137 226 150 264M306 129Q297 122 281 146Q268 179 264 201",
    "none",
    "#ffd3a3",
    2,
    0.88,
  ) +
  range(
    3,
    (i) =>
      '<g transform="translate(' +
      (i === 1 ? 470 : 0) +
      "," +
      (i === 2 ? 90 : 0) +
      ") scale(" +
      (i === 1 ? -1 : 1) +
      ',1)">' +
      path(
        "M145 73 Q135 94 151 119 T168 148 Q178 181 197 187 M166 144Q153 159 158 184 M158 125Q183 148 193 141",
        "none",
        "#ac503e",
        1.6,
        0.8,
      ) +
      "</g>",
  ) +
  "</g></svg>";
(async () => {
  let b = await chromium.launch({ channel: "chrome", headless: true }),
    p = await b.newPage({
      viewport: { width: 510, height: 390 },
      deviceScaleFactor: 3,
    });
  await p.setContent("<style>body{margin:0}</style>" + svg);
  await p.screenshot({ path: "neck.png", omitBackground: true });
  await b.close();
})();
