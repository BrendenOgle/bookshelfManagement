let books = []
let html = ""
let bookList = document.getElementById("bookList")
let input = document.getElementById("input")

function addToFront(){
    let book = input.value
    books.unshift(book)
    
    html = `
        <ol>
    `
    for(let i = 0; i < books.length; i++){
        html += `
            <li>${books[i]}</li>
        `
    }

    html += `
        </ol>
    `
    bookList.innerHTML = html
}

function addToEnd(){
    let book = input.value
    books.push(book)
    
    html = `
        <ol>
    `
    for(let i = 0; i < books.length; i++){
        html += `
            <li>${books[i]}</li>
        `
    }

    html += `
        </ol>
    `
    bookList.innerHTML = html
}

function removeFromFront(){
    let book = input.value
    books.shift(book)
    
    html = `
        <ol>
    `
    for(let i = 0; i < books.length; i++){
        html += `
            <li>${books[i]}</li>
        `
    }

    html += `
        </ol>
    `
    bookList.innerHTML = html
}

function removeFromEnd(){
    let book = input.value
    books.pop(book)
    
    html = `
        <ol>
    `
    for(let i = 0; i < books.length; i++){
        html += `
            <li>${books[i]}</li>
        `
    }

    html += `
        </ol>
    `
    bookList.innerHTML = html
}