const myLibrary = [];

function Book(id, title, author, pages, readStatus) {
  if (!new.target) {
    throw new Error("Book constructor must be called with 'new'");
  }
  this.id = id;
  this.title = title;
  this.author = author;
  this.pages = pages;
  this.readStatus = readStatus;
}
function addBookToLibrary(title, author, pages, readStatus) {
  const uniqueId = crypto.randomUUID();
  const newBook = new Book(uniqueId, title, author, pages, readStatus);
  myLibrary.push(newBook);
}
addBookToLibrary("The Hobbit", "J.R.R. Tolkien", 310, "not-read");
addBookToLibrary("1984", "George Orwell", 328, "read");
addBookToLibrary("To Kill a Mockingbird", "Harper Lee", 281, "read");

function displayBooks() {
  const libraryContainer = document.getElementById("library-container");
  libraryContainer.innerHTML = "";
  const cards = document.createElement("div");
  cards.setAttribute("class", "cards");

  myLibrary.forEach((book) => {
    const card = document.createElement("div");
    card.setAttribute("class", "card");
    const id = document.createElement("p");
    id.setAttribute("class", "cardID");
    const title = document.createElement("h3");
    const author = document.createElement("p");
    const pages = document.createElement("p");
    const readStatus = document.createElement("span");
    const changeStatusButton = document.createElement("button");
    const deleteButton = document.createElement("button");
    changeStatusButton.setAttribute("class", "read-toggle");
    changeStatusButton.setAttribute("data-book-id", book.id);
    deleteButton.setAttribute("class", "delete-book");
    deleteButton.setAttribute("data-book-id", book.id);

    id.textContent = `ID: ${book.id}`;
    title.textContent = book.title;
    author.textContent = book.author;
    pages.textContent = `Pages: ${book.pages}`;
    readStatus.textContent = book.readStatus
      .replace("-", " ")
      .replace(/\b\w/g, (l) => l.toUpperCase());
    readStatus.classList.add(book.readStatus);
    changeStatusButton.textContent = "Change Read Status";
    deleteButton.textContent = "Delete Book";
    card.append(
      id,
      title,
      author,
      pages,
      readStatus,
      changeStatusButton,
      deleteButton
    );
    cards.appendChild(card);
  });
  libraryContainer.appendChild(cards);
}
displayBooks();

function createNewBook() {
  const form = document.querySelector("#book-form");
  const addButton = document.querySelector("#add-book-button");
  const cardDiv = document.querySelector("#card");

  // Initially hide the form
  cardDiv.style.display = "none";

  addButton.addEventListener("click", () => {
    cardDiv.style.display = cardDiv.style.display === "none" ? "block" : "none";
  });

  const submitButton = document.getElementById("submit");
  submitButton.addEventListener("click", (e) => {
    e.preventDefault();
    const title = document.getElementById("title").value;
    const author = document.getElementById("author").value;
    const pages = document.getElementById("pages").value;
    const readStatus = document.getElementById("read-status").value;
    addBookToLibrary(title, author, pages, readStatus);
    displayBooks();
    form.reset();
    cardDiv.style.display = "none"; // Hide form after submit
  });
}
createNewBook();

function toggleReadStatus(bookId) {
  const bookToToggle = myLibrary.find((book) => book.id === bookId);
  if (bookToToggle.readStatus === "not-read") {
    bookToToggle.readStatus = "reading";
  } else if (bookToToggle.readStatus === "reading") {
    bookToToggle.readStatus = "read";
  } else if (bookToToggle.readStatus === "read") {
    bookToToggle.readStatus = "not-read";
  }
  displayBooks();
}

document
  .getElementById("library-container")
  .addEventListener("click", (event) => {
    if (event.target.classList.contains("read-toggle")) {
      const bookId = event.target.dataset.bookId;
      toggleReadStatus(bookId);
    } else if (event.target.classList.contains("delete-book")) {
      const bookId = event.target.dataset.bookId;
      deleteBook(bookId);
    }
  });

function deleteBook(bookId) {
  myLibrary = myLibrary.filter((book) => book.id !== bookId);
  displayBooks();
}
