/* =========================================================
   ADD NEW STUFF HERE. You never need to touch the HTML.

   Every project gets its own page automatically (pages/project.html).
   Add a project: copy one block in PROJECTS, paste it, edit it.
   Add a category: add a block in CATEGORIES, then copy a page's .html and .css
   in /pages, rename them, and change the new .html's data-category to match the id.

   All file paths start from the main folder, e.g. "images/vigil.jpg".
   Full web addresses (https://...) work too.
   ========================================================= */

const CATEGORIES = [
  { id: "game", label: "Game Design",      page: "gameDesign.html", image: "images/controller.webp",
    blurb: "Levels, systems, and narrative games." },
  { id: "char", label: "Character Design", page: "charDesign.html", image: "images/charDesign.jpg",
    blurb: "Characters and concept work." },
  { id: "app",  label: "App/Web Design",   page: "appDesign.html",  image: "images/webDesign.avif",
    blurb: "Mobile apps and websites." },
  { id: "misc", label: "Other Designs",    page: "miscDesign.html", image: "images/socDesign.webp",
    blurb: "Miscellaneous uncategorized design projects" },
];

/* ---- PROJECT TEMPLATE: copy this, paste it below, delete what you don't need ----
  {
    category: "game",                    // game, char, app, or misc
    title: "Project Name",
    description: "One or two sentences. Shown on the card and the top of the page.",
    image: "images/cover.jpg",           // card thumbnail + top of the page
    video: "videos/trailer.mp4",         // shown at the top of the page instead of the image
    tags: ["Unity", "C#"],

    play: {                              // playable version, embedded on the page
      src: "play/my-game/index.html",    // a WebGL build folder you added, or an itch.io embed URL
      height: 600,                       // pixels
    },

    sections: [                          // your writing. Each paragraph is one string.
      { heading: "Design narrative",
        text: ["First paragraph.", "Second paragraph."] },
      { heading: "Playtest notes",
        text: ["Another paragraph."] },
    ],

    gallery: [                           // more pictures. A caption is optional.
      { src: "images/shot1.jpg", caption: "Level overview" },
      { src: "images/shot2.jpg" },
    ],

    links: [                             // buttons at the bottom
      { label: "Download the map", href: "downloads/the-vigil.zip" },
      { label: "Play on itch.io",  href: "https://example.itch.io/game" },
    ],
  },
-------------------------------------------------------------------------------- */

const PROJECTS = [
  
  
  
 // THIS IS NOT MY HAT 
  {
    category: "game",
    title: "This is Not My Hat",
    description: "A side scrolling shoot-'em-up built in Unity",
    image: "images/HatCover.png",
    tags: ["Unity", "Prototype", "Game Design"],
    sections: [
      { heading: "Description", text: ["This Is Not My Hat is a game built for my Digital Narrative & Interactive Design course at the University of Pittsburgh. We were tasked with adapting a popular children's story into video game form, to which I decided to adapt Jon Klassen's This Is Not My Hat into a classic Shoot-'em-up style game. The game is mechanically sound, but notably missing features I would have added if I was afforded a longer development cycle, most notably more polished visuals and a boss battle to end the short experience",
      "Built with Unity 2D, code written by Drew Baker with Unity Templates from Dr. Dmitriy Babichenko and Dr. Christopher Maverick, game concept and design by Drew Baker, based on the story by Jon Klassen."] },
    ],
    links: [
      { label: "Play on itch.io", href: "https://dbaker0513.itch.io/this-is-not-my-hat" },
    ],
  },




  // STILL RUNNING
  {
    category: "game",
    title: "Still Running",
    description: "A 2D narrative platformer about grief, built in Unity/C#.",
    image: "images/SRCover.png",
    tags: ["Unity", "C#", "Narrative Design", "Game Design"],
    sections: [
      { heading: "Design Narrative", text: ["Still Running is a narrative-focused 2D speed platformer about grief, self-worth, and perfectionism created by myself and my teammate, Sahil Mishra. Players play as Miles, a competitive obstacle-course racer whose close friend and rival Noah, passes away. They had made a promise together to be the best in the world, but after Noah's death, Miles treats fulfilling this promise as an obligation to his friend to an unhealthy degree, and he uses racing as a way of literally running from his problems instead of facing them head on.", "My teammate Sahil Mishra and I wanted to know how platforming gameplay could be used to enhance a story about issues we've gone through previously, and result in a richer experience where the player is able to further empathize with the main character. I was responsible for programming, implementation, maintaining the Unity codebase, and art, while Sahil focused primarily on narrative design and writing dialogue, as well as UI design, although we both often split responsibilities between ourselves.",
      "Our research and inspiration came from three main places:",
      "Research of Psychology - Mary Dormady Clark's framework of healthy and unhealthy grief gave us a three-phase model, from denial through helplessness to acceptance, and a vocabulary for unhealthy grief, which kept Miles from being a generic 'sad character.' Liu, Wei, and Russell's study of self-compassion and impostor phenomenon showed us how a character might recover: the intervention reduced impostor feelings and maladaptive perfectionism, which is the arc we wanted for Miles. For me, those two sources meant the game's systems (timer, records, retries) needed to reflect how Miles relates to failure.",
      "Case studies - My two case studies were the video games Celeste and UNBEATABLE. Studying Celeste helped teach me how to let mechanics convey a game's narrative. Its death counter tells players to be proud of your deaths, because you don't learn without failure, which is a central theme of Celeste, and its early chase sequence makes Madeline's avoidance of her issues literal, much like we did with Miles. Its small, fixed mechanical toolset also heavily inspired my approach: instead of increasing the amount of abilities Miles would have access too, a fully fleshed out game would vary how Miles interacted with the environment to create variety. That shaped my scope, with running, jumping, and sliding as the core set. UNBEATABLE helped to serve as an example of a realistically written and moving narrative grief, and also showed how those emotional narrative points could be enhanced via gameplay.",
      "Medium sources - Kou's analysis of character design helped to guide Miles' and other characters' visual design, and their work helped shape the idea that color, clothing, and silhouette help to communicate personality and emotional state. Wang's workflow for Unity pixel-art games helped to provide a solid groundwork for my own pixel art pipeline, and allowed me to create better artwork faster for the project.",
      "Sahil and I started with just a storyboard on a whiteboard, which ended up being the central story that Miles would end up going through within our narrative. One of our first key decisions as a team was in this phase, as we were conceiving of the gameplay premise. Out of a few options, we decided to center our gameplay around a momentum based system, creating a feeling of maintaining speed to fit with the theme of running. After that, my main goal was creating a controllable character in a test level, to create movement that we could test for game feel before spending time on anything else. I started by utilizing a tutorial for basic platforming in Unity, and built the initial gameplay prototype built around that and basic blocked out level geometry",
      "Quite a lot of my work was done in this phase. After showing off and allowing classmates to play our game, we received a lot of feedback, and had to decide how to respond to user testing and feedback. As an example, we got multiple complaints about the jump function feeling too floaty, which I found I was unequipped to properly deal with, so I had to make changes to the format of the code to accommodate changes I would need to make to satisfy user concerns. Another concern we got was about Miles' sprite, as many users said it either didn't look as distinct as it could, or didn't look sporty enough for an athlete, which I also changed accordingly. I also added gamepad support alongside keyboard input via user request, as many were used to playing platformers as such, and found the lack of support difficult.",
      "As the semester progressed, I implemented a timer and finish flag mechanics, and eventually, swapping between scenes, as well as cutscenes and dialogue. Another decision we had to make came up, arising out of a perceived dissonance between the theme of escaping perfectionism, and the timer awarding perfectionism. We eventually agreed that this dissonance was actually contributing to the theme of the game, allowing players to put themselves into Miles' shoes for a moment, and better relate to him. Given the time left, we narrowed our final build for the semester, presented at the end of semester showcase, to include two polished playable levels with narrative sequences so that we could showcase the strengths of the game better compared to a larger but less fleshed out build. We chose to cut audio and music integration for the moment to focus more on narrative and gameplay refinement, as we determined these were more important to the final product at the time being.",
      "Still Running is the first game design project where I carried a design idea from theme all the way through implementation with a team. It draws on my earlier Unity projects, such as This is Not my Hat from my prior coursework, my game studies coursework, and my CS minor, but it more importantly allowed me to gain experience in translating something emotional and personal asked me to translate something emotional and personal into both gameplay and narrative simultaneously, which I feel is one of the core values of the DNID program. The main thing I'm taking away for the future is that mechanics are narrative: how a character moves, and what the game measures, says something about who they are.",
      "Works Cited",
      "BTO. \"How to Make a 2D Slide - Basics - Unity2D Tutorial ~ 2018.\" YouTube, 30 Jan. 2018, youtu.be/vqdSfMxbdPc.",
      "Celeste. Directed by Maddy Thorson, Extremely OK Games, 2018.",
      "Clark, Mary Dormady. \"Healthy and Unhealthy Grief Behaviors.\" Occupational Health Nursing, vol. 32, no. 12, Dec. 1984, pp. 633-35, https://doi.org/10.1177/216507998403201204.",
      "Kou, Yue. \"An Analysis of Character Design in Video Games.\" Communications in Humanities Research, vol. 14, 2023, pp. 186-91, https://doi.org/10.54254/2753-7064/14/20230455.",
      "\"Platformer Microgame.\" Unity Learn, learn.unity.com/project/2d-platformer-template.",
      "Shaped By Rain Studios. \" How to Create a Dialogue System in Unity | RPG Style | Unity + Ink Tutorial 2025.\" Youtube, 27 Jan. 2025, youtu.be/l8yI_97vjZs?si=y8jXJQRTLcudd0dW.",
      "UNBEATABLE. Directed by Andrew Tsai and R.J. Lake, D-Cell Games, Playstack, 2025.",
      "\"Unity 2D Platformer Movement Script (Full Copy-Paste, 2026).\" Generalist Programmer, 17 June 2026, generalistprogrammer.com/tutorials/unity-2d-platformer-movement-script-complete-tutorial.",
      "Wang, Ke. \"Leveraging Unity for 2D Pixel Game Development: Techniques and Best Practices.\" ITM Web of Conferences, vol. 70, 2025, article 3002, https://doi.org/10.1051/itmconf/20257003002.",
      "Whitmore, Guy. \"Design with Music in Mind: A Guide to Adaptive Audio for Game Designers.\" Game Developer, 9 May 2023, www.gamedeveloper.com/audio/design-with-music-in-mind-a-guide-to-adaptive-audio-for-game-designers."



      ] },
    ],
    links: [
      { label: "Play on itch.io:", href:""}
    ]
  },



  // TASKAPP
  {
    category: "app",
    title: "TaskApp",
    description: "A mobile application designed around user feedback to help students organize necessary tasks",
    image: "images/TACover.png",
    tags: ["Figma", "Mobile App", "User-Centered Design"],
    sections: [
      { heading: "Description", text: ["A mobile application concept created by a team of three focused on incentivising people, particularly focused on college age individuals, to complete necessary tasks. Created for our Human-Centered Systems course, we, through multiple rounds of user testing, designed an app that encourages users to log and complete tasks, such as completing assignments or doing laundry, by rewarding them credits which can be used to redeem tangible rewards, such as time on social media apps. While we were not able to create a working application for the course, we designed a working figma prototype to exercise and grow our user-centered design skills",
      "Designed and created by Drew Baker, Evan Mowry, and Ryan Pratte for INFSCI 1410 Human-Centered Systems at the University of Pittsburgh"]},
    ],

    links: [
      {label: "Experience the prototype on Figma:", href: "https://www.figma.com/proto/9GJSlehI3DnBDpsXlzuBJC/Hi-Fi-Prototype?node-id=3-580&starting-point-node-id=3%3A580&t=U0JMH476CyOySRJV-1"}
    ]
  },


  // Miles
  { 
    category: "char",
    title: "Miles",
    description: "The protagonist of my capstone game, Still Running",
    image: "images/Sprite-0002.png",
    tags: ["Pixel Art", "Human Character Design"],
    gallery: [
      {src: "images/Sprite-0002.png", caption: "Miles' main idle sprite"},
      {src: "images/Sprite-0002-run.png", caption: "Miles' running sprite"},
      {src: "images/Sprite-0002-nohat.png", caption: "Miles' sprite from the introduction, before he wears Noah's hat"},
      {src: "images/Sprite-0002-run-nohat.png"}
      
    ]
    }
];

/* =========================================================
   Everything below runs the site. You shouldn't need to edit it.
   ========================================================= */

// Works from both index.html (root = "") and /pages (root = "../")
const root = document.body.dataset.root || "";
const currentFile = location.pathname.split("/").pop() || "index.html";

// "images/a.jpg" -> "../images/a.jpg" on pages; web addresses are left alone
const asset = (path) => (/^(https?:)?\/\//.test(path) ? path : root + path);

// "The Vigil" -> "the-vigil" (used in the project page address)
const slug = (p) => p.id || p.title.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "");

function el(tag, props = {}, ...children) {
  const node = document.createElement(tag);
  Object.assign(node, props);
  children.forEach((c) => node.append(c));
  return node;
}

function tagList(tags) {
  return el("ul", { className: "tags" }, ...tags.map((t) => el("li", { textContent: t })));
}

/* ---------- Nav ---------- */
const hamburgerBtn = document.getElementById("hamburger-button");
const navLinks = document.getElementById("nav-links");

const navItems = [
  { label: "Home", href: root + "index.html", file: "index.html" },
  ...CATEGORIES.map((c) => ({ label: c.label, href: root + "pages/" + c.page, file: c.page })),
];
navItems.forEach((item) => {
  const a = el("a", { href: item.href, textContent: item.label });
  if (item.file === currentFile) a.setAttribute("aria-current", "page");
  navLinks.append(el("li", {}, a));
});

function setMenu(open) {
  hamburgerBtn.classList.toggle("active", open);
  navLinks.classList.toggle("active", open);
  hamburgerBtn.setAttribute("aria-expanded", String(open));
}
hamburgerBtn.addEventListener("click", () => setMenu(!navLinks.classList.contains("active")));
document.addEventListener("click", (e) => {
  if (!hamburgerBtn.contains(e.target) && !navLinks.contains(e.target)) setMenu(false);
});
document.addEventListener("keydown", (e) => {
  if (e.key === "Escape") setMenu(false);
});

/* ---------- Home: category buttons ---------- */
const categoryGrid = document.getElementById("category-grid");
if (categoryGrid) {
  CATEGORIES.forEach((c) => {
    categoryGrid.append(
      el("a", { className: "pages-button", href: "pages/" + c.page },
        c.label,
        el("img", { src: c.image, alt: "", width: 250, height: 175 }))
    );
  });
}

/* ---------- Category pages: project cards ---------- */
const page = document.querySelector("main[data-category]");
if (page) {
  const category = CATEGORIES.find((c) => c.id === page.dataset.category);
  const grid = document.getElementById("project-grid");
  const projects = PROJECTS.filter((p) => p.category === page.dataset.category);

  document.getElementById("page-title").textContent = category.label;
  document.getElementById("page-blurb").textContent = category.blurb || "";

  if (projects.length === 0) {
    grid.append(el("p", { className: "empty", textContent: "No projects here yet. Check back soon!" }));
  }

  projects.forEach((p) => {
    const media = p.image
      ? el("img", { className: "project-media", src: asset(p.image), alt: "", loading: "lazy" })
      : el("div", { className: "project-media", role: "presentation" });

    const body = el("div", { className: "project-body" },
      el("h3", { textContent: p.title }),
      el("p", { textContent: p.description })
    );
    if (p.tags && p.tags.length) body.append(tagList(p.tags));

    const card = el("a", { className: "project-card", href: "project.html?id=" + slug(p) });
    card.append(media, body);
    grid.append(card);
  });
}

/* ---------- Project page ---------- */
const detail = document.querySelector("main[data-project-page]");
if (detail) {
  const id = new URLSearchParams(location.search).get("id");
  const p = PROJECTS.find((x) => slug(x) === id);

  if (!p) {
    document.title = "Project not found | Drew Baker";
    detail.append(
      el("h2", { textContent: "Project not found" }),
      el("p", { className: "intro", textContent: "That project doesn't exist. Try the home page." }),
      el("a", { className: "button", href: "../index.html", textContent: "Go home" })
    );
  } else {
    const category = CATEGORIES.find((c) => c.id === p.category);
    document.title = p.title + " | Drew Baker";

    detail.append(
      el("a", { className: "back", href: category.page, textContent: "Back to " + category.label }),
      el("h2", { textContent: p.title })
    );
    if (p.tags && p.tags.length) detail.append(tagList(p.tags));
    detail.append(el("p", { className: "lead", textContent: p.description }));

    // Top media: video wins over image
    if (p.video) {
      detail.append(el("video", { className: "hero", src: asset(p.video), controls: true, preload: "metadata" }));
    } else if (p.image) {
      detail.append(el("img", { className: "hero", src: asset(p.image), alt: p.title }));
    }

    // Playable version
    if (p.play) {
      const frame = el("iframe", {
        className: "embed",
        src: asset(p.play.src),
        title: "Play " + p.title,
        allowFullscreen: true,
        loading: "lazy",
      });
      frame.style.height = (p.play.height || 600) + "px";
      detail.append(el("section", { className: "block" }, el("h3", { textContent: "Play it" }), frame));
    }

    // Written sections
    (p.sections || []).forEach((s) => {
      const paragraphs = Array.isArray(s.text) ? s.text : [s.text];
      detail.append(
        el("section", { className: "block" },
          el("h3", { textContent: s.heading }),
          ...paragraphs.map((t) => el("p", { textContent: t })))
      );
    });

    // Gallery
    if (p.gallery && p.gallery.length) {
      const g = el("div", { className: "gallery" });
      p.gallery.forEach((item) => {
        const shot = typeof item === "string" ? { src: item } : item;
        const fig = el("figure", {},
          el("a", { href: asset(shot.src), target: "_blank", rel: "noopener" },
            el("img", { src: asset(shot.src), alt: shot.caption || p.title + " screenshot", loading: "lazy" })));
        if (shot.caption) fig.append(el("figcaption", { textContent: shot.caption }));
        g.append(fig);
      });
      detail.append(el("section", { className: "block" }, el("h3", { textContent: "Gallery" }), g));
    }

    // Link / download buttons
    if (p.links && p.links.length) {
      detail.append(
        el("section", { className: "block button-row" },
          ...p.links.map((l) => el("a", { className: "button", href: asset(l.href), textContent: l.label })))
      );
    }
  }
}

/* ---------- Footer ---------- */
const year = document.getElementById("year");
if (year) year.textContent = new Date().getFullYear();
