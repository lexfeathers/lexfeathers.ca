const MovieCards = document?.querySelectorAll(".card-movie");

document.addEventListener("DOMContentLoaded", function () {
	fetchmovies();
});

function fetchmovies() {
	if (MovieCards == null) return;

	MovieCards?.forEach((movieCard) => {
		let movieTitle = movieCard.querySelector(".movie-title")?.textContent;
		let releaseYear = movieCard.querySelector(".release-year")?.textContent;

		fetch(`http://www.omdbapi.com/?t=${movieTitle}&apikey=f647e3a3`)
			.then((response) => response.json())
			.then((data) => {
				showMovies(data, movieCard);
			})
			.catch((error) => {
				console.error("Error fetching movies:", error);
			});
	});
}

function showMovies(movie: any, movieCard: Element) {
	const poster = movieCard.querySelector(".movie-poster");
	poster?.setAttribute(
		"src",
		movie.Poster != "N/A" && movie.Poster != undefined
			? (movie.Poster as string)
			: "/assets/images/placeholder.png",
	);
}
