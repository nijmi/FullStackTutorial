// Old way
function displayMovie(movie) {
    return movie.title + " (" + movie.year + ") - " + movie.genre;
}

// New way: Use template literals + destructuring
function displayMovieModern(movie) {
    const { title, year, genre } = movie;
    console.log(`${title} (${year}) - ${genre}`);
}

// Calling the functions
console.log(displayMovie({ id: 1, title: "Inception", genre: "Sci-Fi", year: 2010 }));
displayMovieModern({ id: 1, title: "Inception", genre: "Sci-Fi", year: 2010 });
