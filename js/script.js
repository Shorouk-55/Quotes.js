const quote=[
    {
      output:'“Be yourself; everyone else is already taken.”',
      author:"― Oscar Wilde"
    },
    {
      output:'“So many books, so little time.”',
      author:"― Frank Zappa"
    },
    {
      output:'“A room without books is like a body without a soul.”',
      author:"― Marcus Tullius Cicero"
    },
    {
      output:'“You only live once, but if you do it right, once is enough.”',
      author:"― Mae West"
    },
    {
      output:'“Without music, life would be a mistake.”',
      author:"― Friedrich Nietzsche"
    },
    {
      output:'“It is better to be hated for what you are than to be loved for what you are not.”',
      author:"― Andre Gide"
    },
    {
      output:'“Live as if you were to die tomorrow. Learn as if you were to live forever.”',
      author:"― Mahatma Gandhi"
    },
    {
      output:'“We accept the love we think we deserve.”',
      author:"― Stephen Chbosky"
    },
];
const button = document.getElementById("showQuote");
const output = document.getElementById("output");
const author = document.getElementById("author");
button.addEventListener("click", function() {
  let randomIndex = Math.floor(Math.random() * quote.length);
  let selectedQuote = quote[randomIndex];
  output.textContent = `"${selectedQuote.output}"`;
  author.textContent = `- ${selectedQuote.author}`;
});