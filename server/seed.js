import 'dotenv/config';
import mongoose from 'mongoose';
import Lesson from './models/Lesson.js';
import Quiz from './models/Quiz.js';

const H = (value) => ({ type: 'heading', value });
const T = (value) => ({ type: 'text', value });
const C = (lang, value) => ({ type: 'code', lang, value });
const Q = (question, options, answer) => ({ question, options, answer });

const lessons = [
  // ---------- HTML ----------
  {
    subject: 'html', slug: 'html-intro', title: 'HTML Introduction',
    content: [
      T('HTML (HyperText Markup Language) describes the structure of a web page. A page is built from elements, and most elements are written with an opening tag and a closing tag.'),
      H('A minimal page'),
      C('html', '<!DOCTYPE html>\n<html>\n  <head>\n    <title>My first page</title>\n  </head>\n  <body>\n    <h1>Hello, World!</h1>\n    <p>This is a paragraph.</p>\n  </body>\n</html>'),
      T('The `<!DOCTYPE html>` declaration comes first. Everything the visitor sees goes inside `<body>`, while `<head>` holds information about the page, such as its title.'),
    ],
    example: { html: '<h1>Hello, World!</h1>\n<p>This is my first web page.</p>', css: '', js: '' },
    quiz: [
      Q('What does HTML stand for?', ['HyperText Markup Language', 'High Transfer Markup Logic', 'HyperTool Multi Language', 'Home Text Markup Level'], 0),
      Q('Which element contains everything visible on the page?', ['<head>', '<body>', '<title>', '<meta>'], 1),
      Q('Which declaration must appear first in an HTML5 document?', ['<html>', '<!DOCTYPE html>', '<head>', '<start>'], 1),
    ],
  },
  {
    subject: 'html', slug: 'html-headings-links', title: 'HTML Headings and Links',
    content: [
      T('Headings run from `<h1>` (most important) to `<h6>` (least important). Use one `<h1>` per page and keep the order logical.'),
      C('html', '<h1>Main title</h1>\n<h2>Section</h2>\n<h3>Sub-section</h3>'),
      H('Links'),
      T('Links use the `<a>` tag. The `href` attribute holds the destination.'),
      C('html', '<a href="https://developer.mozilla.org">Visit MDN</a>'),
    ],
    example: { html: '<h1>My Links</h1>\n<h2>Useful sites</h2>\n<a href="https://developer.mozilla.org" target="_blank">Visit MDN</a>', css: '', js: '' },
    quiz: [
      Q('Which tag creates the largest heading?', ['<h6>', '<heading>', '<h1>', '<head>'], 2),
      Q('Which attribute holds the destination of a link?', ['src', 'href', 'link', 'url'], 1),
      Q('Which tag creates a hyperlink?', ['<a>', '<link>', '<href>', '<url>'], 0),
    ],
  },
  {
    subject: 'html', slug: 'html-lists', title: 'HTML Lists',
    content: [
      T('Use `<ul>` for an unordered (bulleted) list and `<ol>` for an ordered (numbered) list. Each item is an `<li>`.'),
      C('html', '<ul>\n  <li>HTML</li>\n  <li>CSS</li>\n</ul>\n\n<ol>\n  <li>Learn</li>\n  <li>Practise</li>\n</ol>'),
    ],
    example: { html: '<h2>Study plan</h2>\n<ol>\n  <li>Learn HTML</li>\n  <li>Learn CSS</li>\n  <li>Learn JavaScript</li>\n</ol>', css: '', js: '' },
    quiz: [
      Q('Which tag makes a numbered list?', ['<ul>', '<ol>', '<li>', '<dl>'], 1),
      Q('Which tag defines one list item?', ['<item>', '<list>', '<li>', '<ul>'], 2),
      Q('Which tag makes a bulleted list?', ['<ul>', '<ol>', '<nl>', '<bl>'], 0),
    ],
  },

  // ---------- CSS ----------
  {
    subject: 'css', slug: 'css-intro', title: 'CSS Introduction',
    content: [
      T('CSS (Cascading Style Sheets) controls how HTML looks: colours, fonts, spacing and layout. A rule has a selector and a block of property: value declarations.'),
      C('css', 'h1 {\n  color: tomato;\n  font-size: 32px;\n}'),
      T('Here `h1` is the selector, `color` is a property and `tomato` is its value.'),
    ],
    example: { html: '<h1>Styled heading</h1>\n<p>Edit the CSS tab to change me.</p>', css: 'h1 {\n  color: tomato;\n}\n\np {\n  font-family: Georgia, serif;\n}', js: '' },
    quiz: [
      Q('What does CSS stand for?', ['Cascading Style Sheets', 'Computer Style Syntax', 'Creative Style System', 'Coded Style Sheets'], 0),
      Q('In "h1 { color: red; }", what is "color"?', ['A selector', 'A property', 'A value', 'A tag'], 1),
      Q('Which property changes text colour?', ['font-color', 'text-style', 'color', 'fg'], 2),
    ],
  },
  {
    subject: 'css', slug: 'css-selectors', title: 'CSS Selectors',
    content: [
      T('Selectors pick which elements a rule applies to. The three you will use most are element, class and id selectors.'),
      C('css', 'p { color: gray; }          /* every <p> */\n.note { color: blue; }     /* class="note" */\n#intro { color: green; }   /* id="intro" */'),
      T('Classes can be reused on many elements. An id should be unique on the page.'),
    ],
    example: { html: '<p>Plain paragraph</p>\n<p class="note">A note</p>\n<p id="intro">The intro</p>', css: 'p { color: gray; }\n.note { color: royalblue; }\n#intro { color: seagreen; font-weight: bold; }', js: '' },
    quiz: [
      Q('How do you select an element with class="box"?', ['#box', '.box', 'box', '*box'], 1),
      Q('Which symbol selects an element by id?', ['.', '#', '&', '@'], 1),
      Q('Which selector targets every <p> element?', ['.p', '#p', 'p', '<p>'], 2),
    ],
  },
  {
    subject: 'css', slug: 'css-box-model', title: 'CSS Box Model',
    content: [
      T('Every element is a box made of four layers, from inside to outside: content, padding, border and margin.'),
      C('css', '.card {\n  padding: 16px;\n  border: 2px solid black;\n  margin: 24px;\n}'),
      T('Padding is space inside the border. Margin is space outside it.'),
    ],
    example: { html: '<div class="card">I am a box</div>', css: '.card {\n  padding: 16px;\n  border: 2px solid black;\n  margin: 24px;\n  background: lightyellow;\n}', js: '' },
    quiz: [
      Q('Which layer is closest to the content?', ['Margin', 'Border', 'Padding', 'Outline'], 2),
      Q('Which property adds space outside the border?', ['padding', 'margin', 'spacing', 'gap'], 1),
      Q('Which is NOT part of the box model?', ['Border', 'Padding', 'Margin', 'Selector'], 3),
    ],
  },

  // ---------- JavaScript ----------
  {
    subject: 'js', slug: 'js-intro', title: 'JavaScript Introduction',
    content: [
      T('JavaScript makes pages interactive. It can read and change the page (the DOM), react to clicks and talk to servers.'),
      C('js', 'document.getElementById("demo").textContent = "Hello from JavaScript!";'),
      T('This finds the element with id `demo` and replaces its text.'),
    ],
    example: { html: '<p id="demo">Original text</p>', css: '', js: 'document.getElementById("demo").textContent = "Hello from JavaScript!";' },
    quiz: [
      Q('What is JavaScript mainly used for on web pages?', ['Interactivity', 'Page structure', 'Colours only', 'Database storage'], 0),
      Q('Which method finds an element by its id?', ['querySelectorAll', 'getElementById', 'findId', 'getElement'], 1),
      Q('Which property changes the text of an element?', ['textContent', 'innerStyle', 'value()', 'setText'], 0),
    ],
  },
  {
    subject: 'js', slug: 'js-variables', title: 'JavaScript Variables',
    content: [
      T('Variables store values. Use `const` for values that never get reassigned and `let` for values that change. Avoid `var` in new code.'),
      C('js', 'const name = "Anupam";\nlet score = 0;\nscore = score + 10;\nconsole.log(name, score);'),
    ],
    example: { html: '<p id="out"></p>', css: '', js: 'const name = "Student";\nlet score = 0;\nscore = score + 10;\ndocument.getElementById("out").textContent = name + " scored " + score;' },
    quiz: [
      Q('Which keyword declares a variable that cannot be reassigned?', ['let', 'var', 'const', 'set'], 2),
      Q('Which keyword declares a variable that can change?', ['let', 'const', 'fixed', 'static'], 0),
      Q('What does console.log() do?', ['Prints a value to the console', 'Creates a log file', 'Reloads the page', 'Shows an alert'], 0),
    ],
  },
  {
    subject: 'js', slug: 'js-functions', title: 'JavaScript Functions and Events',
    content: [
      T('A function is a reusable block of code. Events let you run a function when something happens, like a click.'),
      C('js', 'function greet(name) {\n  return "Hello, " + name + "!";\n}\n\ndocument.getElementById("btn").addEventListener("click", () => {\n  alert(greet("World"));\n});'),
    ],
    example: { html: '<button id="btn">Click me</button>\n<p id="out"></p>', css: 'button { padding: 8px 16px; }', js: 'function greet(name) {\n  return "Hello, " + name + "!";\n}\n\ndocument.getElementById("btn").addEventListener("click", () => {\n  document.getElementById("out").textContent = greet("World");\n});' },
    quiz: [
      Q('Which keyword defines a function?', ['func', 'function', 'def', 'method'], 1),
      Q('Which method runs code when a click happens?', ['addEventListener', 'onTap', 'listen', 'runOnClick'], 0),
      Q('What does "return" do in a function?', ['Sends a value back to the caller', 'Restarts the function', 'Deletes the function', 'Logs to console'], 0),
    ],
  },
];

await mongoose.connect(process.env.MONGO_URI);
await Promise.all([Lesson.deleteMany(), Quiz.deleteMany()]);

const counters = {};
for (const { quiz, ...data } of lessons) {
  counters[data.subject] = (counters[data.subject] || 0) + 1;
  const lesson = await Lesson.create({ ...data, order: counters[data.subject] });
  await Quiz.create({ lesson: lesson._id, questions: quiz });
}

console.log(`Seeded ${lessons.length} lessons with quizzes`);
await mongoose.disconnect();
