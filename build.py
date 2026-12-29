"""Bundle the course and capstone into offline HTML pages using only Python 3."""
import base64
from pathlib import Path

ROOT = Path(__file__).resolve().parent


def bundle(folder, template, hooks, scripts, images, destination):
    src = ROOT / "src" / folder
    html = (src / template).read_text(encoding="utf-8")
    replacements = {
        hooks[0]: (src / "style.css").read_text(encoding="utf-8") + "\n",
        hooks[1]: "\n".join((src / script).read_text(encoding="utf-8") for script in scripts),
    }
    for key, name in images.items():
        data = base64.b64encode((src / name).read_bytes()).decode("ascii")
        replacements[key] = "data:image/webp;base64," + data
    for marker, content in replacements.items():
        if html.count(marker) != 1:
            raise ValueError(f"{folder}: expected one occurrence of {marker!r}")
        html = html.replace(marker, content)
    (ROOT / destination).write_bytes(html.encode("utf-8"))
    print(f"Built {destination}")


if __name__ == "__main__":
    bundle(
        "course", "index.html", ("/*STYLE*/", "/*JS*/"),
        ["main.js", "nav.js"], {"NECKDATA": "neck.webp"}, "index.html",
    )
    bundle(
        "simulation", "base.html", ("/*CSS*/", "/*SCRIPTS*/"),
        ["model.js", "scene.js", "content.js", "app.js", "panels.js"],
        {f"DATA{i}": f"a{i}.webp" for i in range(4)}, "Thyroid Atlas.html",
    )
