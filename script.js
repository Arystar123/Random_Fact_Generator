let quote = document.getElementById("quote");
let author = document.getElementById("author");
let btn = document.getElementById("btn");

const url = "https://dummyjson.com/quotes/random";

let getQuote = () => {
  btn.disabled = true;

  quote.classList.add("fade-out");
  author.classList.add("fade-out");

  setTimeout(() => {
    fetch(url)
      .then((data) => data.json())
      .then((item) => {
        quote.innerText = item.quote;
        author.innerText = item.author;
      })
      .catch((error) => {
        console.log(error);
        quote.innerText = "Unable to fetch quote!";
        author.innerText = "";
      })
      .finally(() => {
        quote.classList.remove("fade-out");
        author.classList.remove("fade-out");

        btn.disabled = false;
      });
  }, 250);
};

window.addEventListener("load", getQuote);
btn.addEventListener("click", getQuote);
