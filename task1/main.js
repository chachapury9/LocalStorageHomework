const list = document.getElementById("bookmarkList");
const bookmarkURL = document.getElementById("bookmarkInput");
const addBtn = document.getElementById("addBookmarkBtn");
const form = document.getElementById("form");
const links = [];

const savedLinks = JSON.parse(localStorage.getItem("links")) || [];
links.push(...savedLinks);
renderElements(links);

import template from "bundle-text:./bookmarkTemplate.hbs";
import Handlebars from "handlebars";

function renderElements(elements) {
  list.innerHTML = "";
  const bookmarkTemplate = Handlebars.compile(template);

  elements.forEach((element, index) => {
    const item = {
      url: element,
      id: index,
    };

    const compiledItem = bookmarkTemplate(item);

    list.insertAdjacentHTML("beforeend", compiledItem);
    localStorage.setItem("links", JSON.stringify(links));
  });

  document.querySelectorAll(".delete-btn").forEach((item) => {
    item.addEventListener("click", (e) => {
      e.preventDefault();
      links.splice(e.target.parentElement.dataset.id, 1);
      renderElements(links);
    });
  });
}

form.addEventListener("submit", (e) => {
  e.preventDefault();
  links.push(bookmarkURL.value);
  console.log(links);
  renderElements(links);
});
