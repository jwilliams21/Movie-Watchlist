let myWatchlist = []
const watchlistFromLocalStorage = JSON.parse( localStorage.getItem("myWatchlist") )

if (watchlistFromLocalStorage) {
    myWatchlist = watchlistFromLocalStorage;
}

const searchBarEl = document.getElementById("search-bar");
const searchBtn = document.getElementById("search-btn");
const indexMainEl = document.getElementById("index-main");
const startExploring = document.getElementById("start-exploring");
const watchlistMainEl = document.getElementById("watchlist-main");
const watchlistDiv = document.getElementById("flex-center");


//Search Movie Page
if (searchBarEl && searchBtn && indexMainEl){
// Search Movie Info    
    searchBtn.addEventListener("click", function(e){
        e.preventDefault()

        fetch(`http://www.omdbapi.com/?apikey=3877c195&t=${searchBarEl.value}`)
            .then(res => res.json())
            .then(data => {
                if (data.Response === "False") {
                    const movieSearchErr = `
                        <p class="grey-text">Unable to find what you're looking for.  Please try another search.</p>                    
                    `

                    indexMainEl.innerHTML = movieSearchErr;
                } else {
                    // Create movie object
                    const movie = {
                        poster: `${data.Poster}`,
                        title: `${data.Title}`,
                        rating: `${data.Ratings[1].Value}`,
                        runTime: `${data.Runtime}`,
                        genre: `${data.Genre}`,
                        plot: `${data.Plot}`,
                        imdbId: `${data.imdbID}`
                    };

                    renderMovie(movie);
                }

                searchBarEl.value = "";

                console.log(data)
    })});
    }



    function renderMovie(movieObj) {
        indexMainEl.style.marginTop = "1.8em";
        const movieHtml = `
                <div class="movie-div">
                    <img src="${movieObj.poster}" class="movie-poster" />
                    <div class="movie-movie-div">
                        <div class="movie-title-title-div">
                            <p class="movie-title">${movieObj.title}</p>
                            <p class="movie-rating">
                                <img src="./images/rotten-tomatoes.png" class="rotten-tomato" />
                                ${movieObj.rating}
                            </p>
                        </div>
                        <div class="movie-details-details-div">
                            <p class="movie-runtime">${movieObj.runTime}</p>
                            <p class="movie-genre">${movieObj.genre}</p>
                            <button id="watchlist-btn" class="watchlist-btn">
                                <img src="./images/plus-icon.png" class="plus-icon" />
                                Watchlist
                            </button>
                        </div>
                        <p class="movie-plot grey-text">${movieObj.plot}</p>
                    </div>
                </div>
        `;

        indexMainEl.innerHTML = movieHtml;

        const watchlistBtn = document.getElementById("watchlist-btn")

        watchlistBtn.addEventListener("click", function() {
            myWatchlist.push(movieObj)
            localStorage.setItem( "myWatchlist", JSON.stringify(myWatchlist) )
            watchlistBtn.textContent = "Added!"
        })
};


// Watchlist Page
if (watchlistMainEl) { 
    displayWatchlist();
}


function displayWatchlist() {
    if (watchlistMainEl) {
        if (myWatchlist.length === 0) {
            watchlistMainEl.innerHTML = `
                <div class="flex-center">
                    <p class="grey-text">Your watchlist is looking a little empty...</p>
                    <a href="index.html" class="add-watchlist">
                        <img src="./images/plus-icon.png" class="plus-icon"/>
                        <p>Let's add some movies!</p>
                    </a>
                </div>
            `;

            return; 
        } 

        watchlistMainEl.style.marginTop = "1.8em";
        let watchlistHtml = "";

        myWatchlist.forEach(movie => {
            watchlistHtml += `
                <div class="movie-div">
                    <img src="${movie.poster}" class="movie-poster" alt="Movie Poster" />
                    <div class="movie-movie-div">
                        <div class="movie-title-title-div">
                            <p class="movie-title">${movie.title}</p>
                            <p class="movie-rating">
                                <img src="./images/rotten-tomatoes.png" class="rotten-tomato" alt="Rotten Tomatoes" />
                                ${movie.rating}
                            </p>
                        </div>
                        <div class="movie-details-details-div">
                            <p class="movie-runtime">${movie.runTime}</p>
                            <p class="movie-genre">${movie.genre}</p>
                            <button class="watchlist-btn remove-btn" data-imdbid="${movie.imdbId}">
                                <img src="./images/remove-icon.png" class="plus-icon" />
                                Remove
                            </button>
                        </div>
                        <p class="movie-plot grey-text">${movie.plot}</p>
                    </div>
                </div>
            `
        });

        watchlistMainEl.innerHTML = watchlistHtml;

        document.querySelectorAll(".remove-btn").forEach(button => {
            button.addEventListener("click", function(e) {
                const imdbIDToRemove = e.target.closest('.remove-btn').dataset.imdbid;
                removeFromWatchlist(imdbIDToRemove);
            });
        })  
    }
}

function removeFromWatchlist(imdbId) {
            myWatchlist = myWatchlist.filter(movie => movie.imdbId !== imdbId);
            localStorage.setItem("myWatchlist", JSON.stringify(myWatchlist));
            displayWatchlist();
        }


