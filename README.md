# Api Promis

A small vanilla JavaScript practice project that fetches data from the JSONPlaceholder API using Promises with the Fetch API, and renders users and their posts in the DOM.

![HTML5](https://img.shields.io/badge/HTML5-E34F26?style=flat-square&logo=html5&logoColor=white)
![CSS3](https://img.shields.io/badge/CSS3-1572B6?style=flat-square&logo=css3&logoColor=white)
![JavaScript](https://img.shields.io/badge/JavaScript-ES6-F7DF1E?style=flat-square&logo=javascript&logoColor=black)
![Bootstrap](https://img.shields.io/badge/Bootstrap-7952B3?style=flat-square&logo=bootstrap&logoColor=white)
![Axios](https://img.shields.io/badge/Axios-5A29E4?style=flat-square&logo=axios&logoColor=white)

## Features

- Fetches users from `jsonplaceholder.typicode.com/users` and renders them (username and email) as clickable cards
- Loads and displays the selected user's posts (title and body) on click
- Promise chains with `fetch`, plus a commented older `XMLHttpRequest` version for comparison
- Axios loaded from a CDN for experimenting with HTTP calls

## Tech Stack

- HTML5, CSS3, vanilla JavaScript (ES6)
- Bootstrap (local CSS), Axios (CDN)
- JSONPlaceholder public API

## Getting Started

No build step. Clone the repo and open `index.html` in your browser (an internet connection is needed for the API and CDN).

## Project Structure

```text
index.html
css/       bootstrap.min.css, style.css
js/        main.js
webfonts/
```

## Author

**Kyrillos Ibrahim** - Front-End Developer (Angular)

- GitHub: [@kyrillosibrahim](https://github.com/kyrillosibrahim)
- LinkedIn: [Kyrillos Ibrahim](https://www.linkedin.com/in/kyrillos-ibrahim-259217255/)
