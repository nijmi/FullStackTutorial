/* // A. Simple greeting
function greet(name) {
return "Hello " + name;
}
// B. Callback inside an array method
let movies = ["Kantara", "Spirited Away"];
movies.forEach(function(movie) {
console.log("Movie: " + movie);
});


//arrow function
const greet = (name) => "Hello " + name;
let movies = ["Kantara", "Spirited Away"];
movies.forEach(movie => console.log("Movie: " + movie));
*/
const movie = {
  title: "The Shawshank Redemption",
  year: 1994,

  getInfo: function() {
    return `${this.title} (${this.year})`;
  },

  delayedInfo: function() {
    setTimeout(() => {
      console.log(`${this.title} was released in ${this.year}`);
    }, 1000);
  }
};

movie.delayedInfo();