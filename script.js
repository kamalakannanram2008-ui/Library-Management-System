let books = JSON.parse(
    localStorage.getItem("books")
) || [];

function displayBooks() {
    let list = document.getElementById("bookList");

    list.innerHTML = "";

    books.forEach((book, index) => {
        list.innerHTML += `
            <tr>
                <td>${book.id}</td>
                <td>${book.name}</td>
                <td>${book.author}</td>
                <td>
                    <button onclick="deleteBook(${index})">
                        Delete
                    </button>
                </td>
            </tr>
        `;
    });
}

function addBook() {
    let name = document.getElementById("bookName").value.trim();
    let author = document.getElementById("author").value.trim();
    let id = document.getElementById("bookId").value.trim();

    if (!name || !author || !id) {
        alert("Please fill all fields!");
        return;
    }

    if (books.some(book => book.id === id)) {
        alert("Book ID already exists!");
        return;
    }

    books.push({id, name, author});

    localStorage.setItem("books", JSON.stringify(books));

    document.getElementById("bookName").value = "";
    document.getElementById("author").value = "";
    document.getElementById("bookId").value = "";

    displayBooks();
}

function deleteBook(index) {
    books.splice(index, 1);

    localStorage.setItem("books", JSON.stringify(books));

    displayBooks();
}

displayBooks();
