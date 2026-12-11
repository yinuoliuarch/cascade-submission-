// Final-submission copy only: a text column beside the Records tour. Each step of the tour shows the passage that
// was spoken over it at the final review (Dec 10 2026), lightly edited for reading. "t" hides / shows the text.
(() => {
  const T = {
    time: ["01 · Archive", "The 547 readable images of Europa, out of 726 that Galileo’s camera recorded between 1996 and 2003, taken from NASA’s Planetary Data System archive and shown in the order they were taken.",
      "What we see in them are blurry textures and fractured ice, nothing like what we usually imagine a “habitable” place to look like. So where does that idea come from?"],
    flyby0: ["02 · By flyby", "Arranged by flyby, the records show where and when Galileo looked, giving a glimpse of the mission’s focus. Each row is one close pass of Europa; the label gives its code, date and number of frames."],
    flyby1: ["02 · By flyby · press", "NASA’s press releases used only fifty of these frames, masked here in blue. For most people, these fifty are Europa."],
    scale: ["03 · Enlargement", "When an image of a place no one can visit arrives without context, what do we see in it? Twenty frames are enlarged step by step, and at each step an image–text model (CLIP ViT-B/32) ranks twenty phrases taken from historical, scientific, press and fictional writing about Europa.",
      "Over the whole frames, the top phrase came from science in 6 frames, press 6, history 4 and fiction 4. Fully enlarged, science fell to 1 and fiction rose to 11. The closer we look, the less the image can say for itself, and the more it is read as something alive.",
      "The box marks the region the model matches best; its label is a ranking among twenty phrases, not a recognition."],
    groups0: ["04 · Three groups", "To test this across the whole archive, all 547 frames again, split by what NASA did with them: 16 have been reused again and again until today, 34 appeared in NASA press only in the 1990s, and 497 never appeared in NASA’s publications."],
    groups1: ["04 · A general model reads", "Every frame was given to a general vision–language model (Qwen2.5-VL-3B, run locally, not further trained) with two prompts: “Describe this image.” and “What might this be?”",
      "In 144 of 547 frames it described something living, such as tissue, cells, a leaf or skin (green). The rate is about the same in all three groups (no significant difference, p ≈ 0.5), so the leaning toward life does not come from NASA’s selection."],
    read1: ["05 · Sorted by reading", "Sorted by the model’s answers, the frames also sort by distance. The closest views have no horizon, edge or sense of size, so the model falls back on what is most familiar, living things; farther out the ice becomes a landscape on Earth, and from far away, a planet.",
      "Among the closest fifth of the frames, 48% were read as living; among the farthest fifth, 13%."],
    zoom: ["05 · Close reading", "One frame from each part of the sort, with the model’s own answer typed below it, from the nearest views to the farthest."],
    read_end: ["06 · Someone, here, somewhere", "An image has to be put into words before it can travel into papers and headlines, and these models are trained on that public language. I use them to probe where images and public language meet: the words written further down the cascade, in press releases, headlines and stories, return through the models and shape how the original images are read. NASA’s fifty press frames (blue) are spread across all three readings.",
      "These are small tests, one model each and a handful of prompts, so they show a tendency rather than a proof. But the tendency is consistent: what decides the reading is what we bring to the images, mostly the language and hopes already built around Europa, and the expectation of life builds up on the way down. All of us take part in that, including me, but those who produce and circulate the readings, scientists and agencies first, carry the most responsibility for where it leads.",
      "Next: the infrastructure behind the reading. Who builds and maintains the systems that receive, store and interpret these signals, from the antennas of the Deep Space Network to the archives and the models now used to describe images, and how private companies may change who gets to read places like Europa, and on what terms."],
  };
  const key = s => {
    if (s.layout === "flyby") return s.f === 1 ? "flyby1" : "flyby0";
    if (s.layout === "groups") return s.r >= 1 ? "groups1" : "groups0";
    if (s.layout === "read") { if (s.r >= 2 + s.F) return "read_end"; if (s.r >= 2) return "zoom"; return "read1"; }
    return T[s.layout] ? s.layout : null;
  };
  const W = () => Math.round(Math.min(360, Math.max(260, innerWidth * .24)));
  window.TEXT_W = W();
  let on = true; try { on = localStorage.getItem("atlasText") !== "off" } catch (e) {}
  if (window.NOCAP) on = false;
  document.documentElement.classList.toggle("withtext", on);
  let box = null, last = null;
  function show(s) {
    last = s; if (!box) return;
    const k = key(s), t = k && T[k];
    box.hidden = !t || !on;
    if (!t) return;
    let lbl = t[0];
    if (k === "zoom") lbl += ` · ${s.r - 1} of ${s.F}`;
    box.innerHTML = `<span class="lbl">${lbl}</span>` + t.slice(1).map(p => `<p>${p}</p>`).join("") +
      `<span class="hint">↓ next · ↑ back · t hide text · <a href="statement.html">Statement</a></span>`;
    box.classList.remove("in"); void box.offsetWidth; box.classList.add("in");
  }
  addEventListener("atlasstate", e => show(e.detail));
  addEventListener("keydown", e => {
    if (e.key !== "t" || /INPUT|TEXTAREA|SELECT/.test((e.target || {}).tagName || "")) return;
    if (window.NOCAP) return;
    on = !on; try { localStorage.setItem("atlasText", on ? "on" : "off") } catch (err) {}
    document.body.classList.toggle("withtext", on); document.documentElement.classList.toggle("withtext", on);
    if (last) show(last);
    dispatchEvent(new Event("resize"));
  });
  addEventListener("resize", () => { window.TEXT_W = W(); document.documentElement.style.setProperty("--textw", window.TEXT_W + "px"); });
  addEventListener("DOMContentLoaded", () => {
    document.documentElement.style.setProperty("--textw", window.TEXT_W + "px");
    document.body.classList.toggle("withtext", on);
    box = document.createElement("aside"); box.id = "note"; box.hidden = true; document.body.appendChild(box);
    if (last) show(last);
  });
})();
