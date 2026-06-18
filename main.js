import Reveal from 'reveal.js';
import Highlight from 'reveal.js/plugin/highlight/highlight.esm.js';
import Notes from 'reveal.js/plugin/notes/notes.esm.js';
import 'reveal.js/dist/reveal.css';
import 'reveal.js/plugin/highlight/monokai.css';
import './style.css';

new Reveal({
  plugins: [Highlight, Notes],
  hash: true,
  transition: 'fade',
  transitionSpeed: 'fast',
  slideNumber: 'c/t',
  controls: false,
  progress: true,
  center: true,
}).initialize();
