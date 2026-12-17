
// Make an element draggable
function dragElement(book) {

    let startX, startY;
    let originalParent;
    let originalNextSibling;
    let originalStyle;

    book.onpointerdown = function(e) {

        e.preventDefault();

        // Remember the book's original shelf position
        originalParent = book.parentElement;
        originalNextSibling = book.nextSibling;
        originalStyle = book.getAttribute("style");

        // Remember where the book is on the screen
        let rect = book.getBoundingClientRect();

        startX = e.clientX;
        startY = e.clientY;

        // Move the book outside the bookshelf
        // so it can appear above the reading table
        document.body.appendChild(book);

        book.style.position = "fixed";
       book.style.width = "120px";
       book.style.height = "180px";
        book.style.left = rect.left + "px";
        book.style.top = rect.top + "px";
        book.style.bottom = "auto";
        book.style.margin = "0";
        book.style.zIndex = "9999";

        // Show the front cover
        book.querySelector(".book-spine").style.display = "none";
        book.querySelector(".book-cover").style.display = "block";

        document.onpointermove = moveBook;
        document.onpointerup = dropBook;
    };


    function moveBook(e) {

        let rect = book.getBoundingClientRect();

        book.style.left =
            (rect.left + e.clientX - startX) + "px";

        book.style.top =
            (rect.top + e.clientY - startY) + "px";

        startX = e.clientX;
        startY = e.clientY;
    }


    function dropBook() {

        document.onpointermove = null;
        document.onpointerup = null;

        let bookPosition = book.getBoundingClientRect();

        let table = document.getElementById("reading-table");
        let tablePosition = table.getBoundingClientRect();

        // Check whether the book overlaps the reading table
        let reachedTable =
            bookPosition.left < tablePosition.right &&
            bookPosition.right > tablePosition.left &&
            bookPosition.top < tablePosition.bottom &&
            bookPosition.bottom > tablePosition.top;

        if (reachedTable) {

            // Navigate to the author's page
            window.location.href = book.dataset.page;

        } else {

            // Return the book to its original shelf
            if (originalNextSibling) {
                originalParent.insertBefore(book, originalNextSibling);
            } else {
                originalParent.appendChild(book);
            }

            // Restore original styling
            if (originalStyle === null) {
                book.removeAttribute("style");
            } else {
                book.setAttribute("style", originalStyle);
            }

            // Show the spine again
            book.querySelector(".book-spine").style.display = "block";
            book.querySelector(".book-cover").style.display = "none";
        }
    }
}


// Make all 24 books draggable

for (let i = 1; i <= 24; i++) {

    let book = document.getElementById("book" + i);

    if (book) {
        dragElement(book);
    }
}


