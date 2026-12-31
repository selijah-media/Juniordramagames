/* =====================================================================
   EXTENSION TASKS: this is the only file you edit to add extra work.

   1. Upload your PDF, Word, PowerPoint, image or MP4 to the folder
      media/extension   (short lowercase names with hyphens, no spaces)
   2. Copy the EXAMPLE below, paste it at the top of the list under
      "MY TASKS", and change the words inside the quote marks.
   3. Delete any line you don't need. Keep the comma after each line.

   EXAMPLE
   {
     group: "Mask",
     title: "Design a mask",
     about: "Design a neutral mask and explain your choices.",
     files: [ { name: "Task sheet", file: "design-a-mask.pdf" } ],
     links: [ { name: "Website name", url: "https://www.example.com" } ],
     video: "https://www.youtube.com/watch?v=XXXXXXXXXXX",
   },

   Extra settings some tasks use:
     view:  a picture of the document, shown on the page
     write: a Word document students download and type into
     slides: how many slides are in a slideshow
     viewOnly: true   shows it on the page with no download button
   YouTube addresses under links open in a pop-up video viewer.
   ===================================================================== */

/* MY TASKS */
window.EXTENSION_TASKS = [
 {
  group: "Costume",
  title: "Costume and props design",
  about: "Design costumes and props for a play set in Melbourne in the year 3000.",
  files: [ { name: "Task sheet", file: "costume-and-props.pdf", view: "costume-and-props.webp" } ],
 },
 {
  group: "Improvisation",
  title: "Improvisation and imagination",
  about: "Choose one of three scene ideas and turn it into a two minute performance.",
  files: [ { name: "Task sheet", file: "improvisation-and-imagination.pdf", view: "improvisation-and-imagination.webp" } ],
 },
 {
  group: "Improvisation",
  title: "50 improvisation lines",
  about: "Pick a card and use the line somewhere in your scene.",
  files: [ { name: "Line cards", file: "improv-lines.pdf", view: "improv-lines.webp" } ],
 },
 {
  group: "Improvisation",
  title: "Thank God You’re Here script",
  about: "Write a script for a scene where one performer has no idea what is coming. Read the Formula 1 Driver example to see how it is set out.",
  files: [ { name: "Task sheet and example script", file: "thank-god-youre-here.pdf", view: "thank-god-youre-here.webp" } ],
  video: "https://www.youtube.com/watch?v=quIKiy9bJpg",
  videoName: "Example from Thank God You’re Here",
 },
 {
  group: "Mime",
  title: "Mime performance",
  about: "Use the mime techniques you know to tell a story without words.",
  files: [ { name: "Task sheet", file: "mime-performance.pdf", view: "mime-performance.webp" } ],
 },
 {
  group: "Mime",
  title: "Famous mime artists",
  about: "Research two famous mime artists and present what you find.",
  files: [ { name: "Task sheet", file: "mime-research.pdf", view: "mime-research.webp" } ],
 },
 {
  group: "Mime",
  title: "The Return of Mr Bean",
  about: "Watch the episode, then answer the questions about physical comedy.",
  files: [ { name: "Question sheet", file: "mr-bean-activity.pdf", view: "mr-bean-activity.webp", write: "mr-bean-activity.docx" } ],
  video: "https://www.youtube.com/watch?v=YtfQLyy43Xg",
  videoName: "The Return of Mr Bean",
 },
 {
  group: "Musical Theatre",
  title: "Musical history timeline",
  about: "Use the slides to answer the questions, then build a timeline of musical theatre.",
  files: [
   { name: "Timeline worksheet", file: "musical-timeline.pdf", view: "musical-timeline.webp", write: "musical-timeline.docx" },
   { name: "Introduction to musical theatre slides", file: "musical-theatre-slides.pdf", view: "musical-theatre-slides", slides: 82,
     videos: { 3: "kO3OoJsUmmA", 16: "TW3-3Xy0kCo", 17: "XqE-mGI5OaM", 50: "x6D8PAGelN8", 51: "6QoELNjcc9w", 53: "HI0x0KYChq4", 55: "drnBMAEA3AM", 57: "rCXSA_biSw4", 59: "7oKPYe53h78", 61: "xp4Fym1KImY", 63: "e-OG0EyJyV8", 65: "ewOAsUWQJvo", 67: "yW3Brk5El8Y", 69: "47D8ZJUMI8k", 71: "yE07FbWmew8", 73: "nvxKROfe05I", 76: "JYrc-kWEccg", 79: "jU77vmVuYys", 81: "amgPXKrFZVg" } },
  ],
  links: [ { name: "The same slides in Google Slides", url: "https://docs.google.com/presentation/d/18mIy0QCQ740tvBsDclmKO0djXdVrGtnSFnNQrmudKDg/edit?usp=sharing" } ],
 },
 {
  group: "Non-Naturalism",
  title: "Non-naturalistic scenes",
  about: "Choose a scene idea and perform it in a non-naturalistic style.",
  files: [ { name: "Task sheet", file: "non-naturalistic-scenes.pdf", view: "non-naturalistic-scenes.webp" } ],
 },
 {
  group: "Non-Naturalism",
  title: "Silent Character Secrets",
  about: "Write a monologue that reveals what a character is keeping to themselves.",
  files: [ { name: "Task sheet", file: "silent-character-secrets.pdf", view: "silent-character-secrets.webp" } ],
 },
 {
  group: "Performance Styles",
  title: "Performance styles research",
  about: "In a group, research a theatre style and present it to the class.",
  files: [ { name: "Task sheet", file: "performance-styles.pdf", view: "performance-styles.webp" } ],
 },
 {
  group: "Playmaking",
  title: "Movie in 60 seconds",
  about: "Retell a whole movie in one minute. Watch the examples first.",
  files: [ { name: "Task sheet", file: "movie-in-60-seconds.pdf", view: "movie-in-60-seconds.webp" } ],
  links: [
   { name: "Forrest Gump", url: "https://www.youtube.com/watch?v=nOvgJ0TxdfI" },
   { name: "Rocky", url: "https://www.youtube.com/watch?v=ZzVeUOII0oM" },
   { name: "Up", url: "https://www.youtube.com/watch?v=NxyaYTP_Sgs" },
   { name: "Toy Story", url: "https://www.youtube.com/watch?v=qbwycXpWgZI" },
  ],
 },
 {
  group: "Playmaking",
  title: "Movie in 90 seconds",
  about: "Plan, rehearse and present a movie in a minute and a half.",
  files: [ { name: "Task sheet", file: "movie-in-90-seconds.pdf", view: "movie-in-90-seconds.webp" } ],
 },
 {
  group: "Playmaking",
  title: "Scene ideas",
  about: "Choose a scenario to develop, rehearse and refine.",
  files: [ { name: "Scene ideas", file: "scene-ideas.pdf", view: "scene-ideas.webp" } ],
 },
 {
  group: "Playmaking",
  title: "Scenes for pairs",
  about: "Scenarios for two performers.",
  files: [ { name: "Scenes for pairs", file: "scenes-for-pairs.pdf", view: "scenes-for-pairs.webp" } ],
 },
 {
  group: "Script Detective",
  title: "Dana and Lee: given circumstances",
  about: "Read the script, then hunt for clues about who, what, when, where and why.",
  files: [
   { name: "Given circumstances worksheet", file: "given-circumstances.pdf", view: "given-circumstances.webp", write: "given-circumstances.docx" },
   { name: "Dana and Lee script", file: "dana-and-lee-script.pdf", view: "dana-and-lee-script.webp", write: "dana-and-lee-script.docx" },
  ],
 },
 {
  group: "Scriptwriting",
  title: "Finish the script",
  about: "Learn how a script is set out, then choose a scene and write the rest in your own document.",
  files: [
   { name: "Finish the script", view: "finish-the-script.webp", viewOnly: true },
   { name: "Conventions of scriptwriting slides", file: "scriptwriting-slides.pdf", view: "scriptwriting-slides", slides: 13, viewOnly: true },
  ],
  links: [ { name: "Celtx scriptwriting website", url: "https://www.celtx.com/" } ],
 },
 {
  group: "Scriptwriting",
  title: "Survival stories",
  about: "Write a script about a group of people who have to survive together.",
  files: [
   { name: "Task sheet", file: "survival-stories.pdf", view: "survival-stories.webp" },
   { name: "Conventions of scriptwriting slides", file: "scriptwriting-slides.pdf", view: "scriptwriting-slides", slides: 13 },
  ],
  links: [ { name: "Celtx scriptwriting website", url: "https://www.celtx.com/" } ],
 },
 {
  group: "Soundscape",
  title: "Create a soundscape",
  about: "Tell a story using only sounds you make yourselves. Listen to the example first.",
  files: [
   { name: "Creating soundscapes slides", file: "soundscape-slides.pdf", view: "soundscape-slides", slides: 5 },
   { name: "Example soundscape", file: "soundscape-example.mp4" },
  ],
 },
 {
  group: "Tableaux",
  title: "Creating freeze frames",
  about: "Tell a story in three freeze frames, then explain your choices.",
  files: [ { name: "Task sheet and questions", file: "freeze-frames.pdf", view: "freeze-frames.webp", write: "freeze-frames.docx" } ],
 },
];
