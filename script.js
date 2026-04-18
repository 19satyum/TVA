// 1. Our Movie Data (Instead of copying & pasting HTML 20 times, we use a list)
const recummended = [
    { title: "Interstellar", ID: "tt0816692", rating: "8.7", plot: "When Earth becomes uninhabitable in the future, a farmer and ex-NASA pilot, Joseph Cooper, is tasked to pilot a spacecraft, along with a team of researchers, to find a new planet for humans.", release: "2014", genre: "Sci-Fi / Space / Adventure", duration: "2h 49m", poster: "https://wallpapercat.com/w/full/5/a/0/306069-3840x2160-desktop-4k-interstellar-wallpaper.jpg" },
    { title: "Chainsaw Man - The Movie: Reze Arc", ID: "tt30472557", rating: "8.3", plot: "A direct sequel to the first season of the series 'Chainsaw Man', featuring Denji, a young man who co-exists with a chainsaw demon. Denji encounters a new romantic interest, but will his involvement place them both in danger?", release: "2025", genre: "Anime, Action, Shonen", duration: "1hr 40min", poster: "https://images6.alphacoders.com/140/1403573.png" },
    { title: "Fight Club", ID: "tt0137523", rating: "8.8", plot: "An insomniac office worker and a devil-may-care soap maker form an underground fight club that evolves into much more.", release: "1999", genre: "Dark Comedy / Psychological Thriller", duration: "2h 19m", poster: "https://images-wixmp-ed30a86b8c4ca887773594c2.wixmp.com/f/6b578b71-ad2b-4956-be0b-fcd1363594b6/dgdpzuj-375a89a9-d912-4cc4-8fef-2674797fcc98.png/v1/fill/w_1192,h_670/fight_club_wallpaper_by_jackxtyler_dgdpzuj-pre.png?token=eyJ0eXAiOiJKV1QiLCJhbGciOiJIUzI1NiJ9.eyJzdWIiOiJ1cm46YXBwOjdlMGQxODg5ODIyNjQzNzNhNWYwZDQxNWVhMGQyNmUwIiwiaXNzIjoidXJuOmFwcDo3ZTBkMTg4OTgyMjY0MzczYTVmMGQ0MTVlYTBkMjZlMCIsIm9iaiI6W1t7ImhlaWdodCI6Ijw9NzIwIiwicGF0aCI6Ii9mLzZiNTc4YjcxLWFkMmItNDk1Ni1iZTBiLWZjZDEzNjM1OTRiNi9kZ2RwenVqLTM3NWE4OWE5LWQ5MTItNGNjNC04ZmVmLTI2NzQ3OTdmY2M5OC5wbmciLCJ3aWR0aCI6Ijw9MTI4MCJ9XV0sImF1ZCI6WyJ1cm46c2VydmljZTppbWFnZS5vcGVyYXRpb25zIl19.D73UDq52WGQqNAE1SoiHiJuIh8uPK0p5KsRQYLJZzjQ" },
    { title: "Se7en", ID: "tt0114369", rating: "8.6", plot: "Two detectives, a rookie and a veteran, hunt a serial killer who uses the seven deadly sins as his motives.", release: "1995", genre: "Crime, Drama, Mystery", duration: "127 min", poster: "https://images2.alphacoders.com/635/635801.jpg" },
    { title: "La La Land", ID: "tt3783958", rating: "8.0", plot: "When Sebastian, a pianist, and Mia, an actress, follow their passion and achieve success in their respective fields, they find themselves torn between their love for each other and their careers.", release: "2016", genre: "Comedy, Drama, Music", duration: "128 min", poster: "https://images2.alphacoders.com/789/thumb-1920-789853.jpg" },
    { title: "Parasite", ID: "tt6751668", rating: "8.5", plot: "Greed and class discrimination threaten the newly formed symbiotic relationship between the wealthy Park family and the destitute Kim clan.", release: "2019", genre: "Drama, Thriller", duration: "132 min", poster: "https://images.wallpapersden.com/image/download/cho-yeo-jeong-in-parasite-movie_a25la2aUmZqaraWkpJRmbmdlrWZlbWU.jpg" },
    { title: "500 Days of Summer", ID: "tt1022603", rating: "7.6", plot: "After being dumped by the girl he believes to be his soulmate, hopeless romantic Tom Hansen reflects on their relationship to try and figure out where things went wrong and how he can win her back.", release: "2009", genre: "Drama, Romance, Comedy", duration: "1hr 35min", poster: "https://wallpapers.com/images/hd/500-days-of-summer-music-taste-dzyeuzc3mebc55zn.jpg" },
];

const action = [
    {
        "Title": "Terminator Genisys",
        "Year": "2015",
        "Rated": "PG-13",
        "Released": "01 Jul 2015",
        "Runtime": "126 min",
        "Genre": "Action, Adventure, Sci-Fi",
        "Director": "Alan Taylor",
        "Writer": "Laeta Kalogridis, Patrick Lussier, James Cameron",
        "Actors": "Arnold Schwarzenegger, Jason Clarke, Emilia Clarke",
        "Plot": "When John Connor, leader of the human resistance, sends Sgt. Kyle Reese back to 1984 to protect Sarah Connor and safeguard the future, an unexpected turn of events creates a fractured timeline.",
        "Language": "English",
        "Country": "United States, Canada",
        "Awards": "9 nominations total",
        "Poster": "https://m.media-amazon.com/images/M/MV5BMjM1NTc0NzE4OF5BMl5BanBnXkFtZTgwNDkyNjQ1NTE@._V1_SX300.jpg",
        "Ratings": [
            {
                "Source": "Internet Movie Database",
                "Value": "6.3/10"
            },
            {
                "Source": "Rotten Tomatoes",
                "Value": "26%"
            },
            {
                "Source": "Metacritic",
                "Value": "38/100"
            }
        ],
        "Metascore": "38",
        "imdbRating": "6.3",
        "imdbVotes": "305,926",
        "imdbID": "tt1340138",
        "Type": "movie",
        "DVD": "N/A",
        "BoxOffice": "$89,760,956",
        "Production": "N/A",
        "Website": "N/A",
        "Response": "True"
    },
    {
        "Title": "Mission: Impossible - Fallout",
        "Year": "2018",
        "Rated": "PG-13",
        "Released": "27 Jul 2018",
        "Runtime": "147 min",
        "Genre": "Action, Adventure, Thriller",
        "Director": "Christopher McQuarrie",
        "Writer": "Bruce Geller, Christopher McQuarrie",
        "Actors": "Tom Cruise, Henry Cavill, Ving Rhames",
        "Plot": "A group of terrorists plans to detonate three plutonium cores for a simultaneous nuclear attack on different cities. Ethan Hunt, along with his IMF team, sets out to stop the carnage.",
        "Language": "English, French",
        "Country": "United States, China, France, Norway",
        "Awards": "Nominated for 1 BAFTA Award26 wins & 41 nominations total",
        "Poster": "https://m.media-amazon.com/images/M/MV5BZmUwZTg2YmMtMmZjOS00ZDYwLWI2ZDgtZDcyY2ZmMWMwZDdlXkEyXkFqcGc@._V1_SX300.jpg",
        "Ratings": [
            {
                "Source": "Internet Movie Database",
                "Value": "7.7/10"
            },
            {
                "Source": "Rotten Tomatoes",
                "Value": "98%"
            },
            {
                "Source": "Metacritic",
                "Value": "87/100"
            }
        ],
        "Metascore": "87",
        "imdbRating": "7.7",
        "imdbVotes": "416,423",
        "imdbID": "tt4912910",
        "Type": "movie",
        "DVD": "N/A",
        "BoxOffice": "$220,159,104",
        "Production": "N/A",
        "Website": "N/A",
        "Response": "True"
    },
    {
        "Title": "The Godfather",
        "Year": "1972",
        "Rated": "R",
        "Released": "24 Mar 1972",
        "Runtime": "175 min",
        "Genre": "Crime, Drama",
        "Director": "Francis Ford Coppola",
        "Writer": "Mario Puzo, Francis Ford Coppola",
        "Actors": "Marlon Brando, Al Pacino, James Caan",
        "Plot": "The aging patriarch of an organized crime dynasty transfers control of his clandestine empire to his reluctant son.",
        "Language": "English, Italian, Latin",
        "Country": "United States",
        "Awards": "Won 3 Oscars. 31 wins & 31 nominations total",
        "Poster": "https://m.media-amazon.com/images/M/MV5BNGEwYjgwOGQtYjg5ZS00Njc1LTk2ZGEtM2QwZWQ2NjdhZTE5XkEyXkFqcGc@._V1_SX300.jpg",
        "Ratings": [
            {
                "Source": "Internet Movie Database",
                "Value": "9.2/10"
            },
            {
                "Source": "Rotten Tomatoes",
                "Value": "97%"
            },
            {
                "Source": "Metacritic",
                "Value": "100/100"
            }
        ],
        "Metascore": "100",
        "imdbRating": "9.2",
        "imdbVotes": "2,205,717",
        "imdbID": "tt0068646",
        "Type": "movie",
        "DVD": "N/A",
        "BoxOffice": "$136,381,073",
        "Production": "N/A",
        "Website": "N/A",
        "Response": "True"
    },
    {
        "Title": "The Matrix",
        "Year": "1999",
        "Rated": "R",
        "Released": "31 Mar 1999",
        "Runtime": "136 min",
        "Genre": "Action, Sci-Fi",
        "Director": "Lana Wachowski, Lilly Wachowski",
        "Writer": "Lilly Wachowski, Lana Wachowski",
        "Actors": "Keanu Reeves, Laurence Fishburne, Carrie-Anne Moss",
        "Plot": "When a beautiful stranger leads computer hacker Neo to a forbidding underworld, he discovers the shocking truth--the life he knows is the elaborate deception of an evil cyber-intelligence.",
        "Language": "English",
        "Country": "United States, Australia",
        "Awards": "Won 4 Oscars. 42 wins & 52 nominations total",
        "Poster": "https://m.media-amazon.com/images/M/MV5BN2NmN2VhMTQtMDNiOS00NDlhLTliMjgtODE2ZTY0ODQyNDRhXkEyXkFqcGc@._V1_SX300.jpg",
        "Ratings": [
            {
                "Source": "Internet Movie Database",
                "Value": "8.7/10"
            },
            {
                "Source": "Rotten Tomatoes",
                "Value": "83%"
            },
            {
                "Source": "Metacritic",
                "Value": "73/100"
            }
        ],
        "Metascore": "73",
        "imdbRating": "8.7",
        "imdbVotes": "2,228,203",
        "imdbID": "tt0133093",
        "Type": "movie",
        "DVD": "N/A",
        "BoxOffice": "$177,559,005",
        "Production": "N/A",
        "Website": "N/A",
        "Response": "True"
    },
    {
        "Title": "Extraction",
        "Year": "2020",
        "Rated": "R",
        "Released": "24 Apr 2020",
        "Runtime": "116 min",
        "Genre": "Action, Crime, Thriller",
        "Director": "Sam Hargrave",
        "Writer": "Joe Russo, Ande Parks, Anthony Russo",
        "Actors": "Chris Hemsworth, Bryon Lerum, Ryder Lerum",
        "Plot": "Tyler Rake, a fearless black market mercenary, embarks on the most deadly extraction of his career when he's enlisted to rescue the kidnapped son of an imprisoned international crime lord.",
        "Language": "English, Hindi, Bengali",
        "Country": "United States, India, Thailand, Australia, Canada, Bangladesh",
        "Awards": "4 wins & 15 nominations total",
        "Poster": "https://m.media-amazon.com/images/M/MV5BNDBhMmI3OWYtZTA2Ny00Y2RjLTliMWQtYWY5MGIwN2RlZGFjXkEyXkFqcGc@._V1_SX300.jpg",
        "Ratings": [
            {
                "Source": "Internet Movie Database",
                "Value": "6.8/10"
            },
            {
                "Source": "Rotten Tomatoes",
                "Value": "67%"
            },
            {
                "Source": "Metacritic",
                "Value": "56/100"
            }
        ],
        "Metascore": "56",
        "imdbRating": "6.8",
        "imdbVotes": "287,244",
        "imdbID": "tt8936646",
        "Type": "movie",
        "DVD": "N/A",
        "BoxOffice": "N/A",
        "Production": "N/A",
        "Website": "N/A",
        "Response": "True"
    },
    {
        "Title": "Furiosa: A Mad Max Saga",
        "Year": "2024",
        "Rated": "R",
        "Released": "24 May 2024",
        "Runtime": "148 min",
        "Genre": "Action, Adventure, Sci-Fi",
        "Director": "George Miller",
        "Writer": "George Miller, Nick Lathouris",
        "Actors": "Anya Taylor-Joy, Chris Hemsworth, Tom Burke",
        "Plot": "After being snatched from the Green Place of Many Mothers, while the tyrants Dementus and Immortan Joe fight for power and control, the young Furiosa must survive many trials as she puts together the means to find her way home.",
        "Language": "English, Romanian, Italian",
        "Country": "Australia, United States",
        "Awards": "29 wins & 128 nominations total",
        "Poster": "https://m.media-amazon.com/images/M/MV5BNTcwYWE1NTYtOWNiYy00NzY3LWIwY2MtNjJmZDkxNDNmOWE1XkEyXkFqcGc@._V1_SX300.jpg",
        "Ratings": [
            {
                "Source": "Internet Movie Database",
                "Value": "7.5/10"
            },
            {
                "Source": "Rotten Tomatoes",
                "Value": "90%"
            },
            {
                "Source": "Metacritic",
                "Value": "79/100"
            }
        ],
        "Metascore": "79",
        "imdbRating": "7.5",
        "imdbVotes": "311,953",
        "imdbID": "tt12037194",
        "Type": "movie",
        "DVD": "N/A",
        "BoxOffice": "$67,475,791",
        "Production": "N/A",
        "Website": "N/A",
        "Response": "True"
    },
    {
        "Title": "Top Gun",
        "Year": "1986",
        "Rated": "PG",
        "Released": "16 May 1986",
        "Runtime": "110 min",
        "Genre": "Action, Drama",
        "Director": "Tony Scott",
        "Writer": "Jim Cash, Jack Epps Jr., Ehud Yonay",
        "Actors": "Tom Cruise, Tim Robbins, Kelly McGillis",
        "Plot": "The Top Gun Naval Fighter Weapons School is where the best of the best train to refine their elite flying skills. When hotshot fighter pilot Maverick is sent to the school, his reckless attitude and cocky demeanor put him at odds ...",
        "Language": "English",
        "Country": "United States",
        "Awards": "Won 1 Oscar. 11 wins & 9 nominations total",
        "Poster": "https://m.media-amazon.com/images/M/MV5BZmVjNzQ3MjYtYTZiNC00Y2YzLWExZTEtMTM2ZDllNDI0MzgyXkEyXkFqcGc@._V1_SX300.jpg",
        "Ratings": [
            {
                "Source": "Internet Movie Database",
                "Value": "7.0/10"
            },
            {
                "Source": "Rotten Tomatoes",
                "Value": "59%"
            },
            {
                "Source": "Metacritic",
                "Value": "50/100"
            }
        ],
        "Metascore": "50",
        "imdbRating": "7.0",
        "imdbVotes": "546,486",
        "imdbID": "tt0092099",
        "Type": "movie",
        "DVD": "N/A",
        "BoxOffice": "$180,258,178",
        "Production": "N/A",
        "Website": "N/A",
        "Response": "True"
    },
    {
        "Title": "Train to Busan",
        "Year": "2016",
        "Rated": "Not Rated",
        "Released": "20 Jul 2016",
        "Runtime": "118 min",
        "Genre": "Action, Horror, Thriller",
        "Director": "Yeon Sang-ho",
        "Writer": "Park Joo-suk, Yeon Sang-ho",
        "Actors": "Gong Yoo, Jung Yu-mi, Ma Dong-seok",
        "Plot": "While a zombie virus breaks out in South Korea, passengers struggle to survive on the train from Seoul to Busan.",
        "Language": "Korean, English, Hawaiian",
        "Country": "South Korea",
        "Awards": "36 wins & 42 nominations total",
        "Poster": "https://m.media-amazon.com/images/M/MV5BMTkwOTQ4OTg0OV5BMl5BanBnXkFtZTgwMzQyOTM0OTE@._V1_SX300.jpg",
        "Ratings": [
            {
                "Source": "Internet Movie Database",
                "Value": "7.6/10"
            },
            {
                "Source": "Rotten Tomatoes",
                "Value": "95%"
            },
            {
                "Source": "Metacritic",
                "Value": "73/100"
            }
        ],
        "Metascore": "73",
        "imdbRating": "7.6",
        "imdbVotes": "300,921",
        "imdbID": "tt5700672",
        "Type": "movie",
        "DVD": "N/A",
        "BoxOffice": "$2,129,768",
        "Production": "N/A",
        "Website": "N/A",
        "Response": "True"
    },
    {
        "Title": "Kung Fu Panda",
        "Year": "2008",
        "Rated": "PG",
        "Released": "06 Jun 2008",
        "Runtime": "92 min",
        "Genre": "Animation, Action, Adventure",
        "Director": "Mark Osborne, John Stevenson",
        "Writer": "Jonathan Aibel, Glenn Berger, Ethan Reiff",
        "Actors": "Jack Black, Ian McShane, Angelina Jolie",
        "Plot": "To everyone's surprise, including his own, Po, an overweight, clumsy panda, is chosen as protector of the Valley of Peace. His suitability will soon be tested as the valley's arch-enemy is on his way.",
        "Language": "English, Japanese, Chinese",
        "Country": "United States, Japan, China, Russia",
        "Awards": "Nominated for 1 Oscar. 15 wins & 39 nominations total",
        "Poster": "https://m.media-amazon.com/images/M/MV5BZDU5MDNiMGItYjVmZi00NDUxLTg2OTktNGE0NzNlNzM4NzgyXkEyXkFqcGc@._V1_SX300.jpg",
        "Ratings": [
            {
                "Source": "Internet Movie Database",
                "Value": "7.6/10"
            },
            {
                "Source": "Rotten Tomatoes",
                "Value": "87%"
            },
            {
                "Source": "Metacritic",
                "Value": "74/100"
            }
        ],
        "Metascore": "74",
        "imdbRating": "7.6",
        "imdbVotes": "574,537",
        "imdbID": "tt0441773",
        "Type": "movie",
        "DVD": "N/A",
        "BoxOffice": "$216,064,546",
        "Production": "N/A",
        "Website": "N/A",
        "Response": "True"
    },
    {
        "Title": "The Dark Knight",
        "Year": "2008",
        "Rated": "PG-13",
        "Released": "18 Jul 2008",
        "Runtime": "152 min",
        "Genre": "Action, Crime, Drama",
        "Director": "Christopher Nolan",
        "Writer": "Jonathan Nolan, Christopher Nolan, David S. Goyer",
        "Actors": "Christian Bale, Heath Ledger, Aaron Eckhart",
        "Plot": "When a menace known as the Joker wreaks havoc and chaos on the people of Gotham, Batman, James Gordon and Harvey Dent must work together to put an end to the madness.",
        "Language": "English, Mandarin",
        "Country": "United States, United Kingdom",
        "Awards": "Won 2 Oscars. 163 wins & 165 nominations total",
        "Poster": "https://m.media-amazon.com/images/M/MV5BMTMxNTMwODM0NF5BMl5BanBnXkFtZTcwODAyMTk2Mw@@._V1_SX300.jpg",
        "Ratings": [
            {
                "Source": "Internet Movie Database",
                "Value": "9.1/10"
            },
            {
                "Source": "Rotten Tomatoes",
                "Value": "94%"
            },
            {
                "Source": "Metacritic",
                "Value": "85/100"
            }
        ],
        "Metascore": "85",
        "imdbRating": "9.1",
        "imdbVotes": "3,135,889",
        "imdbID": "tt0468569",
        "Type": "movie",
        "DVD": "N/A",
        "BoxOffice": "$534,987,076",
        "Production": "N/A",
        "Website": "N/A",
        "Response": "True"
    },
    {
        "Title": "The Dark Knight Rises",
        "Year": "2012",
        "Rated": "PG-13",
        "Released": "20 Jul 2012",
        "Runtime": "164 min",
        "Genre": "Action, Crime, Drama",
        "Director": "Christopher Nolan",
        "Writer": "Jonathan Nolan, Christopher Nolan, David S. Goyer",
        "Actors": "Christian Bale, Tom Hardy, Anne Hathaway",
        "Plot": "Bane, an imposing terrorist, attacks Gotham City and disrupts its eight-year-long period of peace. This forces Bruce Wayne to come out of hiding and don the cape and cowl of Batman again.",
        "Language": "English, Arabic",
        "Country": "United States, United Kingdom",
        "Awards": "Nominated for 1 BAFTA Award45 wins & 103 nominations total",
        "Poster": "https://m.media-amazon.com/images/M/MV5BMTk4ODQzNDY3Ml5BMl5BanBnXkFtZTcwODA0NTM4Nw@@._V1_SX300.jpg",
        "Ratings": [
            {
                "Source": "Internet Movie Database",
                "Value": "8.4/10"
            },
            {
                "Source": "Rotten Tomatoes",
                "Value": "87%"
            },
            {
                "Source": "Metacritic",
                "Value": "78/100"
            }
        ],
        "Metascore": "78",
        "imdbRating": "8.4",
        "imdbVotes": "1,974,176",
        "imdbID": "tt1345836",
        "Type": "movie",
        "DVD": "N/A",
        "BoxOffice": "$448,149,584",
        "Production": "N/A",
        "Website": "N/A",
        "Response": "True"
    }
];
const romance = [
    {
        "Title": "Titanic",
        "Year": "1997",
        "Rated": "PG-13",
        "Released": "19 Dec 1997",
        "Runtime": "194 min",
        "Genre": "Drama, Romance",
        "Director": "James Cameron",
        "Writer": "James Cameron",
        "Actors": "Leonardo DiCaprio, Kate Winslet, Billy Zane",
        "Plot": "A seventeen-year-old aristocrat falls in love with a kind but poor artist aboard the luxurious, ill-fated R.M.S. Titanic.",
        "Language": "English, Swedish, Italian, French",
        "Country": "United States",
        "Awards": "Won 11 Oscars. 126 wins & 84 nominations total",
        "Poster": "https://m.media-amazon.com/images/M/MV5BYzYyN2FiZmUtYWYzMy00MzViLWJkZTMtOGY1ZjgzNWMwN2YxXkEyXkFqcGc@._V1_SX300.jpg",
        "Ratings": [
            {
                "Source": "Internet Movie Database",
                "Value": "8.0/10"
            },
            {
                "Source": "Rotten Tomatoes",
                "Value": "88%"
            },
            {
                "Source": "Metacritic",
                "Value": "75/100"
            }
        ],
        "Metascore": "75",
        "imdbRating": "8.0",
        "imdbVotes": "1,383,106",
        "imdbID": "tt0120338",
        "Type": "movie",
        "DVD": "N/A",
        "BoxOffice": "$674,354,882",
        "Production": "N/A",
        "Website": "N/A",
        "Response": "True"
    },
    {
        "Title": "La La Land",
        "Year": "2016",
        "Rated": "PG-13",
        "Released": "25 Dec 2016",
        "Runtime": "128 min",
        "Genre": "Comedy, Drama, Music",
        "Director": "Damien Chazelle",
        "Writer": "Damien Chazelle",
        "Actors": "Ryan Gosling, Emma Stone, Rosemarie DeWitt",
        "Plot": "When Sebastian, a pianist, and Mia, an actress, follow their passion and achieve success in their respective fields, they find themselves torn between their love for each other and their careers.",
        "Language": "English, Cantonese",
        "Country": "United States, Hong Kong",
        "Awards": "Won 6 Oscars. 242 wins & 307 nominations total",
        "Poster": "https://m.media-amazon.com/images/M/MV5BMzUzNDM2NzM2MV5BMl5BanBnXkFtZTgwNTM3NTg4OTE@._V1_SX300.jpg",
        "Ratings": [
            {
                "Source": "Internet Movie Database",
                "Value": "8.0/10"
            },
            {
                "Source": "Rotten Tomatoes",
                "Value": "91%"
            },
            {
                "Source": "Metacritic",
                "Value": "94/100"
            }
        ],
        "Metascore": "94",
        "imdbRating": "8.0",
        "imdbVotes": "751,618",
        "imdbID": "tt3783958",
        "Type": "movie",
        "DVD": "N/A",
        "BoxOffice": "$151,101,803",
        "Production": "N/A",
        "Website": "N/A",
        "Response": "True"
    },
    {
        "Title": "The Notebook",
        "Year": "2004",
        "Rated": "PG-13",
        "Released": "25 Jun 2004",
        "Runtime": "123 min",
        "Genre": "Drama, Romance",
        "Director": "Nick Cassavetes",
        "Writer": "Jeremy Leven, Jan Sardi, Nicholas Sparks",
        "Actors": "Gena Rowlands, James Garner, Rachel McAdams",
        "Plot": "An elderly man reads to a woman with dementia the story of two young lovers whose romance is threatened by the difference in their respective social classes.",
        "Language": "English",
        "Country": "United States",
        "Awards": "12 wins & 10 nominations total",
        "Poster": "https://m.media-amazon.com/images/M/MV5BZjE0ZjgzMzYtMTAxYi00NGMzLThmZDktNzFlMzA2MWRmYWQ0XkEyXkFqcGc@._V1_SX300.jpg",
        "Ratings": [
            {
                "Source": "Internet Movie Database",
                "Value": "7.8/10"
            },
            {
                "Source": "Rotten Tomatoes",
                "Value": "54%"
            },
            {
                "Source": "Metacritic",
                "Value": "53/100"
            }
        ],
        "Metascore": "53",
        "imdbRating": "7.8",
        "imdbVotes": "680,969",
        "imdbID": "tt0332280",
        "Type": "movie",
        "DVD": "N/A",
        "BoxOffice": "$81,417,274",
        "Production": "N/A",
        "Website": "N/A",
        "Response": "True"
    },
    {
        "Title": "Five Feet Apart",
        "Year": "2019",
        "Rated": "PG-13",
        "Released": "15 Mar 2019",
        "Runtime": "116 min",
        "Genre": "Drama, Romance",
        "Director": "Justin Baldoni",
        "Writer": "Mikki Daughtry, Tobias Iaconis",
        "Actors": "Haley Lu Richardson, Cole Sprouse, Moises Arias",
        "Plot": "Stella spends most of her time in the hospital as a cystic fibrosis patient. Her life is full of routines, boundaries and self-control -- all of which get put to the test when she meets Will, a charming boy who has the same illness.",
        "Language": "English, French",
        "Country": "United States",
        "Awards": "3 wins & 8 nominations total",
        "Poster": "https://m.media-amazon.com/images/M/MV5BZDE5NTFmODMtZDUyZi00MTdkLTlmMmItMThjZmViMjIzOTcxXkEyXkFqcGc@._V1_SX300.jpg",
        "Ratings": [
            {
                "Source": "Internet Movie Database",
                "Value": "7.2/10"
            },
            {
                "Source": "Rotten Tomatoes",
                "Value": "52%"
            },
            {
                "Source": "Metacritic",
                "Value": "53/100"
            }
        ],
        "Metascore": "53",
        "imdbRating": "7.2",
        "imdbVotes": "95,803",
        "imdbID": "tt6472976",
        "Type": "movie",
        "DVD": "N/A",
        "BoxOffice": "$45,729,221",
        "Production": "N/A",
        "Website": "N/A",
        "Response": "True"
    },
    {
        "Title": "500 Days of Summer",
        "Year": "2009",
        "Rated": "PG-13",
        "Released": "07 Aug 2009",
        "Runtime": "95 min",
        "Genre": "Comedy, Drama, Romance",
        "Director": "Marc Webb",
        "Writer": "Scott Neustadter, Michael H. Weber",
        "Actors": "Zooey Deschanel, Joseph Gordon-Levitt, Geoffrey Arend",
        "Plot": "After being dumped by the girl he believes to be his soulmate, hopeless romantic Tom Hansen reflects on their relationship to try and figure out where things went wrong and how he can win her back.",
        "Language": "English, French, Swedish",
        "Country": "United States",
        "Awards": "17 wins & 58 nominations total",
        "Poster": "https://m.media-amazon.com/images/M/MV5BMTk5MjM4OTU1OV5BMl5BanBnXkFtZTcwODkzNDIzMw@@._V1_SX300.jpg",
        "Ratings": [
            {
                "Source": "Internet Movie Database",
                "Value": "7.6/10"
            },
            {
                "Source": "Rotten Tomatoes",
                "Value": "86%"
            },
            {
                "Source": "Metacritic",
                "Value": "76/100"
            }
        ],
        "Metascore": "76",
        "imdbRating": "7.6",
        "imdbVotes": "613,237",
        "imdbID": "tt1022603",
        "Type": "movie",
        "DVD": "N/A",
        "BoxOffice": "$32,391,374",
        "Production": "N/A",
        "Website": "N/A",
        "Response": "True"
    },
    {
        "Title": "Atonement",
        "Year": "2007",
        "Rated": "R",
        "Released": "11 Jan 2008",
        "Runtime": "123 min",
        "Genre": "Drama, Mystery, Romance",
        "Director": "Joe Wright",
        "Writer": "Ian McEwan, Christopher Hampton",
        "Actors": "Keira Knightley, James McAvoy, Brenda Blethyn",
        "Plot": "Thirteen-year-old fledgling writer Briony Tallis irrevocably changes the course of several lives when she accuses her older sister's lover of a crime he did not commit.",
        "Language": "English, French",
        "Country": "United Kingdom, France, United States",
        "Awards": "Won 1 Oscar. 52 wins & 150 nominations total",
        "Poster": "https://m.media-amazon.com/images/M/MV5BZmQ5ZjZlMzMtODA1ZS00NTNiLWIzOTYtOTQyYjQ2YWQxMTA1XkEyXkFqcGc@._V1_SX300.jpg",
        "Ratings": [
            {
                "Source": "Internet Movie Database",
                "Value": "7.8/10"
            },
            {
                "Source": "Rotten Tomatoes",
                "Value": "83%"
            },
            {
                "Source": "Metacritic",
                "Value": "85/100"
            }
        ],
        "Metascore": "85",
        "imdbRating": "7.8",
        "imdbVotes": "320,845",
        "imdbID": "tt0783233",
        "Type": "movie",
        "DVD": "N/A",
        "BoxOffice": "$50,927,067",
        "Production": "N/A",
        "Website": "N/A",
        "Response": "True"
    },
    { "Title": "Eternal Sunshine of the Spotless Mind", "Year": "2004", "Rated": "R", "Released": "19 Mar 2004", "Runtime": "108 min", "Genre": "Drama, Romance, Sci-Fi", "Director": "Michel Gondry", "Writer": "Charlie Kaufman, Michel Gondry, Pierre Bismuth", "Actors": "Jim Carrey, Kate Winslet, Tom Wilkinson", "Plot": "When their relationship turns sour, a couple undergoes a medical procedure to have each other erased from their memories forever.", "Language": "English", "Country": "United States", "Awards": "Won 1 Oscar. 73 wins & 111 nominations total", "Poster": "https://m.media-amazon.com/images/M/MV5BMTY4NzcwODg3Nl5BMl5BanBnXkFtZTcwNTEwOTMyMw@@._V1_SX300.jpg", "Ratings": [{ "Source": "Internet Movie Database", "Value": "8.3/10" }, { "Source": "Rotten Tomatoes", "Value": "93%" }, { "Source": "Metacritic", "Value": "89/100" }], "Metascore": "89", "imdbRating": "8.3", "imdbVotes": "1,166,070", "imdbID": "tt0338013", "Type": "movie", "DVD": "N/A", "BoxOffice": "$34,400,301", "Production": "N/A", "Website": "N/A", "Response": "True" },
    {
        "Title": "Shiddat",
        "Year": "2021",
        "Rated": "N/A",
        "Released": "01 Oct 2021",
        "Runtime": "146 min",
        "Genre": "Romance",
        "Director": "Kunal Deshmukh",
        "Writer": "Shridhar Raghavan, Dheeraj Rattan, Pooja Ladha Surti",
        "Actors": "Sunny Kaushal, Radhika Madan, Mohit Raina",
        "Plot": "A passionate love story involving two couples which highlights the contrast between a regular, mature yet egoistic husband and a unique, happy go lucky, enamored, overzealous boy chasing after the love of his life.",
        "Language": "Hindi",
        "Country": "India",
        "Awards": "1 win & 2 nominations total",
        "Poster": "https://m.media-amazon.com/images/M/MV5BZmQwYTE4MTUtZDU3ZC00M2UyLTlhZjMtOGIyMTZjZjQ3MmI5XkEyXkFqcGc@._V1_SX300.jpg",
        "Ratings": [
            {
                "Source": "Internet Movie Database",
                "Value": "7.6/10"
            }
        ],
        "Metascore": "N/A",
        "imdbRating": "7.6",
        "imdbVotes": "25,445",
        "imdbID": "tt11314148",
        "Type": "movie",
        "DVD": "N/A",
        "BoxOffice": "N/A",
        "Production": "N/A",
        "Website": "N/A",
        "Response": "True"
    },
    {
        "Title": "Kabir Singh",
        "Year": "2019",
        "Rated": "Not Rated",
        "Released": "20 Jun 2019",
        "Runtime": "173 min",
        "Genre": "Action, Drama, Romance",
        "Director": "Sandeep Reddy Vanga",
        "Writer": "Wajid Shaikh, Siddharth Singh, Sandeep Reddy Vanga",
        "Actors": "Shahid Kapoor, Kiara Advani, Nikita Dutta",
        "Plot": "An exalted but short-fused surgeon plunges into a spiral of drugs, alcohol and rage after his intense relationship with his girlfriend turbulently ends.",
        "Language": "Hindi",
        "Country": "India",
        "Awards": "19 wins & 40 nominations",
        "Poster": "https://m.media-amazon.com/images/M/MV5BNjU5ZTljMDEtNzg5Ny00OTliLWI3NmYtOTE1ZDg3NTNkMDM0XkEyXkFqcGc@._V1_SX300.jpg",
        "Ratings": [
            {
                "Source": "Internet Movie Database",
                "Value": "7.0/10"
            },
            {
                "Source": "Rotten Tomatoes",
                "Value": "23%"
            }
        ],
        "Metascore": "N/A",
        "imdbRating": "7.0",
        "imdbVotes": "42,014",
        "imdbID": "tt8983202",
        "Type": "movie",
        "DVD": "N/A",
        "BoxOffice": "N/A",
        "Production": "N/A",
        "Website": "N/A",
        "Response": "True"
    },
    {"Title":"Fifty Shades of Grey","Year":"2015","Rated":"R","Released":"13 Feb 2015","Runtime":"125 min","Genre":"Drama, Romance, Thriller","Director":"Sam Taylor-Johnson","Writer":"Kelly Marcel, E.L. James","Actors":"Dakota Johnson, Jamie Dornan, Jennifer Ehle","Plot":"Literature student Anastasia Steele's life changes forever when she meets handsome, yet tormented, billionaire Christian Grey.","Language":"English","Country":"United States","Awards":"Nominated for 1 Oscar. 9 wins & 30 nominations total","Poster":"https://m.media-amazon.com/images/M/MV5BMjE1MTM4NDAzOF5BMl5BanBnXkFtZTgwNTMwNjI0MzE@._V1_SX300.jpg","Ratings":[{"Source":"Internet Movie Database","Value":"4.2/10"},{"Source":"Rotten Tomatoes","Value":"25%"},{"Source":"Metacritic","Value":"46/100"}],"Metascore":"46","imdbRating":"4.2","imdbVotes":"354,203","imdbID":"tt2322441","Type":"movie","DVD":"N/A","BoxOffice":"$166,167,230","Production":"N/A","Website":"N/A","Response":"True"},
    {
        "Title": "The Girl Next Door",
        "Year": "2004",
        "Rated": "R",
        "Released": "09 Apr 2004",
        "Runtime": "109 min",
        "Genre": "Comedy, Drama, Romance",
        "Director": "Luke Greenfield",
        "Writer": "David Wagner, Brent Goldberg, Stuart Blumberg",
        "Actors": "Emile Hirsch, Elisha Cuthbert, Timothy Olyphant",
        "Plot": "A teenager's dreams come true when a former porn star moves in next door and they fall in love.",
        "Language": "English",
        "Country": "United States",
        "Awards": "2 wins & 4 nominations total",
        "Poster": "https://m.media-amazon.com/images/M/MV5BMTQ0ODIyMzE1N15BMl5BanBnXkFtZTcwODEwODczMw@@._V1_SX300.jpg",
        "Ratings": [
            {
                "Source": "Internet Movie Database",
                "Value": "6.7/10"
            },
            {
                "Source": "Rotten Tomatoes",
                "Value": "56%"
            },
            {
                "Source": "Metacritic",
                "Value": "47/100"
            }
        ],
        "Metascore": "47",
        "imdbRating": "6.7",
        "imdbVotes": "257,258",
        "imdbID": "tt0265208",
        "Type": "movie",
        "DVD": "N/A",
        "BoxOffice": "$14,589,444",
        "Production": "N/A",
        "Website": "N/A",
        "Response": "True"
    }
];
const thriller = [
    {
        "Title": "The Maze Runner",
        "Year": "2014",
        "Rated": "PG-13",
        "Released": "19 Sep 2014",
        "Runtime": "113 min",
        "Genre": "Action, Mystery, Sci-Fi",
        "Director": "Wes Ball",
        "Writer": "Noah Oppenheim, Grant Pierce Myers, T.S. Nowlin",
        "Actors": "Dylan O'Brien, Kaya Scodelario, Will Poulter",
        "Plot": "A teen with no memory of the outside world awakens in a gigantic maze guarded by deadly creatures, and plots a daring escape.",
        "Language": "English",
        "Country": "United States, United Kingdom",
        "Awards": "4 wins & 12 nominations total",
        "Poster": "https://m.media-amazon.com/images/M/MV5BMjUyNTA3MTAyM15BMl5BanBnXkFtZTgwOTEyMTkyMjE@._V1_SX300.jpg",
        "Ratings": [
            {
                "Source": "Internet Movie Database",
                "Value": "6.8/10"
            },
            {
                "Source": "Rotten Tomatoes",
                "Value": "66%"
            },
            {
                "Source": "Metacritic",
                "Value": "57/100"
            }
        ],
        "Metascore": "57",
        "imdbRating": "6.8",
        "imdbVotes": "557,043",
        "imdbID": "tt1790864",
        "Type": "movie",
        "DVD": "N/A",
        "BoxOffice": "$102,427,862",
        "Production": "N/A",
        "Website": "N/A",
        "Response": "True"
    },
    {
        "Title": "Final Destination: Bloodlines",
        "Year": "2025",
        "Rated": "R",
        "Released": "16 May 2025",
        "Runtime": "110 min",
        "Genre": "Horror, Thriller",
        "Director": "Zach Lipovsky, Adam B. Stein",
        "Writer": "Guy Busick, Lori Evans Taylor, Jon Watts",
        "Actors": "Kaitlyn Santa Juana, Teo Briones, Rya Kihlstedt",
        "Plot": "Plagued by a recurring violent nightmare, a college student returns home to find the one person who can break the cycle and save her family from the horrific fate that inevitably awaits them.",
        "Language": "English",
        "Country": "United States, Canada",
        "Awards": "2 wins & 7 nominations total",
        "Poster": "https://m.media-amazon.com/images/M/MV5BMzc3OWFhZWItMTE2Yy00N2NmLTg1YTktNGVlNDY0ODQ5YjNlXkEyXkFqcGc@._V1_SX300.jpg",
        "Ratings": [
            {
                "Source": "Internet Movie Database",
                "Value": "6.7/10"
            },
            {
                "Source": "Rotten Tomatoes",
                "Value": "92%"
            },
            {
                "Source": "Metacritic",
                "Value": "73/100"
            }
        ],
        "Metascore": "73",
        "imdbRating": "6.7",
        "imdbVotes": "152,230",
        "imdbID": "tt9619824",
        "Type": "movie",
        "DVD": "N/A",
        "BoxOffice": "$138,254,739",
        "Production": "N/A",
        "Website": "N/A",
        "Response": "True"
    },
    {
        "Title": "The Prestige",
        "Year": "2006",
        "Rated": "PG-13",
        "Released": "20 Oct 2006",
        "Runtime": "130 min",
        "Genre": "Drama, Mystery, Sci-Fi",
        "Director": "Christopher Nolan",
        "Writer": "Jonathan Nolan, Christopher Nolan, Christopher Priest",
        "Actors": "Christian Bale, Hugh Jackman, Scarlett Johansson",
        "Plot": "Two friends and fellow magicians become bitter enemies after a sudden tragedy. As they devote themselves to this rivalry, they make sacrifices that bring them fame but, with terrible consequences.",
        "Language": "English",
        "Country": "United Kingdom, United States",
        "Awards": "Nominated for 2 Oscars. 6 wins & 44 nominations total",
        "Poster": "https://m.media-amazon.com/images/M/MV5BMTM3MzQ5MjQ5OF5BMl5BanBnXkFtZTcwMTQ3NzMzMw@@._V1_SX300.jpg",
        "Ratings": [
            {
                "Source": "Internet Movie Database",
                "Value": "8.5/10"
            },
            {
                "Source": "Rotten Tomatoes",
                "Value": "77%"
            },
            {
                "Source": "Metacritic",
                "Value": "66/100"
            }
        ],
        "Metascore": "66",
        "imdbRating": "8.5",
        "imdbVotes": "1,573,561",
        "imdbID": "tt0482571",
        "Type": "movie",
        "DVD": "N/A",
        "BoxOffice": "$53,089,891",
        "Production": "N/A",
        "Website": "N/A",
        "Response": "True"
    },
    {
        "Title": "Shutter Island",
        "Year": "2010",
        "Rated": "R",
        "Released": "19 Feb 2010",
        "Runtime": "138 min",
        "Genre": "Drama, Mystery, Thriller",
        "Director": "Martin Scorsese",
        "Writer": "Laeta Kalogridis, Dennis Lehane",
        "Actors": "Leonardo DiCaprio, Emily Mortimer, Mark Ruffalo",
        "Plot": "Two US marshals are sent to a mental institution on an inhospitable island in order to investigate the disappearance of a patient.",
        "Language": "English, German",
        "Country": "Canada, United States",
        "Awards": "11 wins & 66 nominations total",
        "Poster": "https://m.media-amazon.com/images/M/MV5BN2FjNWExYzEtY2YzOC00YjNlLTllMTQtNmIwM2Q1YzBhOWM1XkEyXkFqcGc@._V1_SX300.jpg",
        "Ratings": [
            {
                "Source": "Internet Movie Database",
                "Value": "8.2/10"
            },
            {
                "Source": "Rotten Tomatoes",
                "Value": "69%"
            },
            {
                "Source": "Metacritic",
                "Value": "63/100"
            }
        ],
        "Metascore": "63",
        "imdbRating": "8.2",
        "imdbVotes": "1,629,567",
        "imdbID": "tt1130884",
        "Type": "movie",
        "DVD": "N/A",
        "BoxOffice": "$128,012,934",
        "Production": "N/A",
        "Website": "N/A",
        "Response": "True"
    },
    {
        "Title": "Gone Girl",
        "Year": "2014",
        "Rated": "R",
        "Released": "03 Oct 2014",
        "Runtime": "149 min",
        "Genre": "Drama, Mystery, Thriller",
        "Director": "David Fincher",
        "Writer": "Gillian Flynn",
        "Actors": "Ben Affleck, Rosamund Pike, Neil Patrick Harris",
        "Plot": "The husband of a missing woman becomes the main suspect in her disappearance.",
        "Language": "English",
        "Country": "United States",
        "Awards": "Nominated for 1 Oscar. 64 wins & 189 nominations total",
        "Poster": "https://m.media-amazon.com/images/M/MV5BMTk0MDQ3MzAzOV5BMl5BanBnXkFtZTgwNzU1NzE3MjE@._V1_SX300.jpg",
        "Ratings": [
            {
                "Source": "Internet Movie Database",
                "Value": "8.1/10"
            },
            {
                "Source": "Rotten Tomatoes",
                "Value": "88%"
            },
            {
                "Source": "Metacritic",
                "Value": "79/100"
            }
        ],
        "Metascore": "79",
        "imdbRating": "8.1",
        "imdbVotes": "1,158,661",
        "imdbID": "tt2267998",
        "Type": "movie",
        "DVD": "N/A",
        "BoxOffice": "$167,767,189",
        "Production": "N/A",
        "Website": "N/A",
        "Response": "True"
    },
    {
        "Title": "Sinners",
        "Year": "2025",
        "Rated": "R",
        "Released": "18 Apr 2025",
        "Runtime": "137 min",
        "Genre": "Action, Drama, Horror",
        "Director": "Ryan Coogler",
        "Writer": "Ryan Coogler",
        "Actors": "Michael B. Jordan, Jack O'Connell, Hailee Steinfeld",
        "Plot": "Trying to leave their troubled lives behind, twin brothers return to their hometown to start again, only to discover that an even greater evil is waiting to welcome them back.",
        "Language": "English, Chinese",
        "Country": "United States, Australia, Canada",
        "Awards": "Won 4 Oscars. 326 wins & 488 nominations total",
        "Poster": "https://m.media-amazon.com/images/M/MV5BNjIwZWY4ZDEtMmIxZS00NDA4LTg4ZGMtMzUwZTYyNzgxMzk5XkEyXkFqcGc@._V1_QL75_UX380_CR0,0,380,562_.jpg",
        "Ratings": [
            {
                "Source": "Internet Movie Database",
                "Value": "7.5/10"
            },
            {
                "Source": "Rotten Tomatoes",
                "Value": "97%"
            },
            {
                "Source": "Metacritic",
                "Value": "84/100"
            }
        ],
        "Metascore": "84",
        "imdbRating": "7.5",
        "imdbVotes": "464,552",
        "imdbID": "tt31193180",
        "Type": "movie",
        "DVD": "N/A",
        "BoxOffice": "$279,989,632",
        "Production": "N/A",
        "Website": "N/A",
        "Response": "True"
    },
    {
        "Title": "Parasite",
        "Year": "2019",
        "Rated": "R",
        "Released": "08 Nov 2019",
        "Runtime": "132 min",
        "Genre": "Drama, Thriller",
        "Director": "Bong Joon Ho",
        "Writer": "Bong Joon Ho, Han Jin-won",
        "Actors": "Song Kang-ho, Lee Sun-kyun, Cho Yeo-jeong",
        "Plot": "Greed and class discrimination threaten the newly formed symbiotic relationship between the wealthy Park family and the destitute Kim clan.",
        "Language": "Korean, English",
        "Country": "South Korea",
        "Awards": "Won 4 Oscars. 309 wins & 261 nominations total",
        "Poster": "https://m.media-amazon.com/images/M/MV5BYjk1Y2U4MjQtY2ZiNS00OWQyLWI3MmYtZWUwNmRjYWRiNWNhXkEyXkFqcGc@._V1_SX300.jpg",
        "Ratings": [
            {
                "Source": "Internet Movie Database",
                "Value": "8.5/10"
            },
            {
                "Source": "Rotten Tomatoes",
                "Value": "99%"
            },
            {
                "Source": "Metacritic",
                "Value": "97/100"
            }
        ],
        "Metascore": "97",
        "imdbRating": "8.5",
        "imdbVotes": "1,148,210",
        "imdbID": "tt6751668",
        "Type": "movie",
        "DVD": "N/A",
        "BoxOffice": "$53,847,897",
        "Production": "N/A",
        "Website": "N/A",
        "Response": "True"
    },
    {
        "Title": "Fight Club",
        "Year": "1999",
        "Rated": "R",
        "Released": "15 Oct 1999",
        "Runtime": "139 min",
        "Genre": "Crime, Drama, Thriller",
        "Director": "David Fincher",
        "Writer": "Chuck Palahniuk, Jim Uhls",
        "Actors": "Brad Pitt, Edward Norton, Meat Loaf",
        "Plot": "An insomniac office worker and a devil-may-care soap maker form an underground fight club that evolves into much more.",
        "Language": "English",
        "Country": "United States, Germany",
        "Awards": "Nominated for 1 Oscar. 12 wins & 38 nominations total",
        "Poster": "https://m.media-amazon.com/images/M/MV5BOTgyOGQ1NDItNGU3Ny00MjU3LTg2YWEtNmEyYjBiMjI1Y2M5XkEyXkFqcGc@._V1_SX300.jpg",
        "Ratings": [
            {
                "Source": "Internet Movie Database",
                "Value": "8.8/10"
            },
            {
                "Source": "Rotten Tomatoes",
                "Value": "81%"
            },
            {
                "Source": "Metacritic",
                "Value": "67/100"
            }
        ],
        "Metascore": "67",
        "imdbRating": "8.8",
        "imdbVotes": "2,567,948",
        "imdbID": "tt0137523",
        "Type": "movie",
        "DVD": "N/A",
        "BoxOffice": "$37,030,102",
        "Production": "N/A",
        "Website": "N/A",
        "Response": "True"
    },
    {
        "Title": "Terrifier",
        "Year": "2016",
        "Rated": "Unrated",
        "Released": "27 Mar 2018",
        "Runtime": "85 min",
        "Genre": "Horror",
        "Director": "Damien Leone",
        "Writer": "Damien Leone",
        "Actors": "Jenna Kanell, Samantha Scaffidi, David Howard Thornton",
        "Plot": "A maniac named Art the Clown terrorizes two friends on Halloween and everyone who gets in his way.",
        "Language": "English",
        "Country": "United States",
        "Awards": "1 win & 5 nominations total",
        "Poster": "https://m.media-amazon.com/images/M/MV5BN2M5MzJlYzctNmZhOC00MTFmLWIxZmUtN2I4NzY5MTlmNDdmXkEyXkFqcGc@._V1_SX300.jpg",
        "Ratings": [
            {
                "Source": "Internet Movie Database",
                "Value": "5.5/10"
            },
            {
                "Source": "Rotten Tomatoes",
                "Value": "63%"
            }
        ],
        "Metascore": "N/A",
        "imdbRating": "5.5",
        "imdbVotes": "90,234",
        "imdbID": "tt4281724",
        "Type": "movie",
        "DVD": "N/A",
        "BoxOffice": "$339,946",
        "Production": "N/A",
        "Website": "N/A",
        "Response": "True"
    },
    {
        "Title": "Weapons",
        "Year": "2025",
        "Rated": "R",
        "Released": "08 Aug 2025",
        "Runtime": "128 min",
        "Genre": "Horror, Mystery",
        "Director": "Zach Cregger",
        "Writer": "Zach Cregger",
        "Actors": "Julia Garner, Josh Brolin, Alden Ehrenreich",
        "Plot": "When all but one child from the same class mysteriously vanish on the same night at exactly the same time, a community is left questioning who or what is behind their disappearance.",
        "Language": "English",
        "Country": "United States",
        "Awards": "Nominated for 1 Oscar. 46 wins & 114 nominations total",
        "Poster": "https://m.media-amazon.com/images/M/MV5BNTBhNWJjZWItYzY3NS00M2NkLThmOWYtYTlmNzBmN2UxZWFjXkEyXkFqcGc@._V1_SX300.jpg",
        "Ratings": [
            {
                "Source": "Internet Movie Database",
                "Value": "7.4/10"
            },
            {
                "Source": "Rotten Tomatoes",
                "Value": "93%"
            },
            {
                "Source": "Metacritic",
                "Value": "81/100"
            }
        ],
        "Metascore": "81",
        "imdbRating": "7.4",
        "imdbVotes": "312,653",
        "imdbID": "tt26581740",
        "Type": "movie",
        "DVD": "N/A",
        "BoxOffice": "$151,572,492",
        "Production": "N/A",
        "Website": "N/A",
        "Response": "True"
    },
    {
        "Title": "Joker",
        "Year": "2019",
        "Rated": "R",
        "Released": "04 Oct 2019",
        "Runtime": "122 min",
        "Genre": "Crime, Drama, Thriller",
        "Director": "Todd Phillips",
        "Writer": "Todd Phillips, Scott Silver, Bob Kane",
        "Actors": "Joaquin Phoenix, Robert De Niro, Zazie Beetz",
        "Plot": "Arthur Fleck, a party clown and a failed stand-up comedian, leads an impoverished life with his ailing mother. However, when society shuns him and brands him as a freak, he decides to embrace the life of chaos in Gotham City.",
        "Language": "English, German",
        "Country": "United States, Canada, Australia",
        "Awards": "Won 2 Oscars. 120 wins & 246 nominations total",
        "Poster": "https://m.media-amazon.com/images/M/MV5BNzY3OWQ5NDktNWQ2OC00ZjdlLThkMmItMDhhNDk3NTFiZGU4XkEyXkFqcGc@._V1_SX300.jpg",
        "Ratings": [
            {
                "Source": "Internet Movie Database",
                "Value": "8.3/10"
            },
            {
                "Source": "Rotten Tomatoes",
                "Value": "68%"
            },
            {
                "Source": "Metacritic",
                "Value": "59/100"
            }
        ],
        "Metascore": "59",
        "imdbRating": "8.3",
        "imdbVotes": "1,675,451",
        "imdbID": "tt7286456",
        "Type": "movie",
        "DVD": "N/A",
        "BoxOffice": "$335,477,657",
        "Production": "N/A",
        "Website": "N/A",
        "Response": "True"
    },
    {
        "Title": "Dunkirk",
        "Year": "2017",
        "Rated": "PG-13",
        "Released": "21 Jul 2017",
        "Runtime": "106 min",
        "Genre": "Action, Drama, History",
        "Director": "Christopher Nolan",
        "Writer": "Christopher Nolan",
        "Actors": "Fionn Whitehead, Barry Keoghan, Mark Rylance",
        "Plot": "Allied soldiers from Belgium, the British Commonwealth and Empire, and France are surrounded by the German Army and evacuated during a fierce battle in World War II.",
        "Language": "English, French, German",
        "Country": "United Kingdom, Netherlands, France, United States",
        "Awards": "Won 3 Oscars. 68 wins & 236 nominations total",
        "Poster": "https://m.media-amazon.com/images/M/MV5BMTE0Mjg4MTMwMDZeQTJeQWpwZ15BbWU4MDAwMDQ1ODAy._V1_SX300.jpg",
        "Ratings": [
            {
                "Source": "Internet Movie Database",
                "Value": "7.8/10"
            },
            {
                "Source": "Rotten Tomatoes",
                "Value": "92%"
            },
            {
                "Source": "Metacritic",
                "Value": "94/100"
            }
        ],
        "Metascore": "94",
        "imdbRating": "7.8",
        "imdbVotes": "800,591",
        "imdbID": "tt5013056",
        "Type": "movie",
        "DVD": "N/A",
        "BoxOffice": "$189,740,665",
        "Production": "N/A",
        "Website": "N/A",
        "Response": "True"
    }
];
const philosophical = [
    {
        "Title": "The Shawshank Redemption",
        "Year": "1994",
        "Rated": "R",
        "Released": "14 Oct 1994",
        "Runtime": "142 min",
        "Genre": "Drama",
        "Director": "Frank Darabont",
        "Writer": "Stephen King, Frank Darabont",
        "Actors": "Tim Robbins, Morgan Freeman, Bob Gunton",
        "Plot": "A banker convicted of uxoricide forms a friendship over a quarter century with a hardened convict, while maintaining his innocence and trying to remain hopeful through simple compassion.",
        "Language": "English",
        "Country": "United States",
        "Awards": "Nominated for 7 Oscars. 21 wins & 42 nominations total",
        "Poster": "https://m.media-amazon.com/images/M/MV5BMDAyY2FhYjctNDc5OS00MDNlLThiMGUtY2UxYWVkNGY2ZjljXkEyXkFqcGc@._V1_SX300.jpg",
        "Ratings": [
            {
                "Source": "Internet Movie Database",
                "Value": "9.3/10"
            },
            {
                "Source": "Rotten Tomatoes",
                "Value": "89%"
            },
            {
                "Source": "Metacritic",
                "Value": "82/100"
            }
        ],
        "Metascore": "82",
        "imdbRating": "9.3",
        "imdbVotes": "3,164,324",
        "imdbID": "tt0111161",
        "Type": "movie",
        "DVD": "N/A",
        "BoxOffice": "$28,767,189",
        "Production": "N/A",
        "Website": "N/A",
        "Response": "True"
    },
    {
        "Title": "The Truman Show",
        "Year": "1998",
        "Rated": "PG",
        "Released": "05 Jun 1998",
        "Runtime": "103 min",
        "Genre": "Comedy, Drama",
        "Director": "Peter Weir",
        "Writer": "Andrew Niccol",
        "Actors": "Jim Carrey, Ed Harris, Laura Linney",
        "Plot": "An insurance salesman begins to suspect that his whole life is actually some sort of reality TV show.",
        "Language": "English",
        "Country": "United States",
        "Awards": "Nominated for 3 Oscars. 42 wins & 69 nominations total",
        "Poster": "https://m.media-amazon.com/images/M/MV5BNzA3ZjZlNzYtMTdjMy00NjMzLTk5ZGYtMTkyYzNiOGM1YmM3XkEyXkFqcGc@._V1_SX300.jpg",
        "Ratings": [
            {
                "Source": "Internet Movie Database",
                "Value": "8.2/10"
            },
            {
                "Source": "Rotten Tomatoes",
                "Value": "94%"
            },
            {
                "Source": "Metacritic",
                "Value": "90/100"
            }
        ],
        "Metascore": "90",
        "imdbRating": "8.2",
        "imdbVotes": "1,356,843",
        "imdbID": "tt0120382",
        "Type": "movie",
        "DVD": "N/A",
        "BoxOffice": "$125,618,201",
        "Production": "N/A",
        "Website": "N/A",
        "Response": "True"
    },
    {
        "Title": "Dead Poets Society",
        "Year": "1989",
        "Rated": "PG",
        "Released": "09 Jun 1989",
        "Runtime": "128 min",
        "Genre": "Comedy, Drama",
        "Director": "Peter Weir",
        "Writer": "Tom Schulman",
        "Actors": "Robin Williams, Robert Sean Leonard, Ethan Hawke",
        "Plot": "Maverick teacher John Keating returns in 1959 to the prestigious New England boys' boarding school where he was once a star student, using poetry to embolden his pupils to new heights of self-expression.",
        "Language": "English, Latin, French",
        "Country": "United States",
        "Awards": "Won 1 Oscar. 20 wins & 19 nominations total",
        "Poster": "https://m.media-amazon.com/images/M/MV5BMDYwNGVlY2ItMWYxMS00YjZiLWE5MTAtYWM5NWQ2ZWJjY2Q3XkEyXkFqcGc@._V1_SX300.jpg",
        "Ratings": [
            {
                "Source": "Internet Movie Database",
                "Value": "8.1/10"
            },
            {
                "Source": "Rotten Tomatoes",
                "Value": "85%"
            },
            {
                "Source": "Metacritic",
                "Value": "79/100"
            }
        ],
        "Metascore": "79",
        "imdbRating": "8.1",
        "imdbVotes": "643,802",
        "imdbID": "tt0097165",
        "Type": "movie",
        "DVD": "N/A",
        "BoxOffice": "$95,860,116",
        "Production": "N/A",
        "Website": "N/A",
        "Response": "True"
    },
    {
        "Title": "The Pianist",
        "Year": "2002",
        "Rated": "R",
        "Released": "28 Mar 2003",
        "Runtime": "150 min",
        "Genre": "Biography, Drama, Music",
        "Director": "Roman Polanski",
        "Writer": "Ronald Harwood, Wladyslaw Szpilman",
        "Actors": "Adrien Brody, Thomas Kretschmann, Frank Finlay",
        "Plot": "During WWII, acclaimed Polish musician Wladyslaw faces various struggles as he loses contact with his family. As the situation worsens, he hides in the ruins of Warsaw in order to survive.",
        "Language": "English, German, Russian",
        "Country": "France, Poland, Germany, United Kingdom, United States",
        "Awards": "Won 3 Oscars. 57 wins & 74 nominations total",
        "Poster": "https://m.media-amazon.com/images/M/MV5BMjEwNmEwYjgtNTk3ZC00NjljLTg5ZDctZTY3ZGQwZjRkZmQxXkEyXkFqcGc@._V1_SX300.jpg",
        "Ratings": [
            {
                "Source": "Internet Movie Database",
                "Value": "8.5/10"
            },
            {
                "Source": "Rotten Tomatoes",
                "Value": "95%"
            },
            {
                "Source": "Metacritic",
                "Value": "85/100"
            }
        ],
        "Metascore": "85",
        "imdbRating": "8.5",
        "imdbVotes": "1,002,792",
        "imdbID": "tt0253474",
        "Type": "movie",
        "DVD": "N/A",
        "BoxOffice": "$32,590,750",
        "Production": "N/A",
        "Website": "N/A",
        "Response": "True"
    },
    {
        "Title": "Good Will Hunting",
        "Year": "1997",
        "Rated": "R",
        "Released": "09 Jan 1998",
        "Runtime": "126 min",
        "Genre": "Drama, Romance",
        "Director": "Gus Van Sant",
        "Writer": "Matt Damon, Ben Affleck",
        "Actors": "Robin Williams, Matt Damon, Ben Affleck",
        "Plot": "A therapist counsels Will Hunting, a janitor with a genius IQ.",
        "Language": "English",
        "Country": "United States",
        "Awards": "Won 2 Oscars. 25 wins & 61 nominations total",
        "Poster": "https://m.media-amazon.com/images/M/MV5BNDdjZGQ5YzEtNTc2My00Mjc0LWFlMTctYzkwMzZlNzdiZWYzXkEyXkFqcGc@._V1_SX300.jpg",
        "Ratings": [
            {
                "Source": "Internet Movie Database",
                "Value": "8.3/10"
            },
            {
                "Source": "Rotten Tomatoes",
                "Value": "97%"
            },
            {
                "Source": "Metacritic",
                "Value": "71/100"
            }
        ],
        "Metascore": "71",
        "imdbRating": "8.3",
        "imdbVotes": "1,186,230",
        "imdbID": "tt0119217",
        "Type": "movie",
        "DVD": "N/A",
        "BoxOffice": "$138,433,435",
        "Production": "N/A",
        "Website": "N/A",
        "Response": "True"
    },
    {
        "Title": "Udaan",
        "Year": "2010",
        "Rated": "Not Rated",
        "Released": "16 Jul 2010",
        "Runtime": "134 min",
        "Genre": "Drama",
        "Director": "Vikramaditya Motwane",
        "Writer": "Vikramaditya Motwane, Anurag Kashyap, Devanshu Singh",
        "Actors": "Rajat Barmecha, Ronit Roy, Manjot Singh",
        "Plot": "Expelled from his school, a 16-year old boy returns home to his abusive and oppressive father.",
        "Language": "Hindi",
        "Country": "India",
        "Awards": "23 wins & 22 nominations total",
        "Poster": "https://m.media-amazon.com/images/M/MV5BNzgxMzExMzUwNV5BMl5BanBnXkFtZTcwMDc2MjUwNA@@._V1_SX300.jpg",
        "Ratings": [
            {
                "Source": "Internet Movie Database",
                "Value": "8.1/10"
            }
        ],
        "Metascore": "N/A",
        "imdbRating": "8.1",
        "imdbVotes": "48,822",
        "imdbID": "tt1639426",
        "Type": "movie",
        "DVD": "N/A",
        "BoxOffice": "$7,461",
        "Production": "N/A",
        "Website": "N/A",
        "Response": "True"
    },
    {
        "Title": "Pulp Fiction",
        "Year": "1994",
        "Rated": "R",
        "Released": "14 Oct 1994",
        "Runtime": "154 min",
        "Genre": "Crime, Drama",
        "Director": "Quentin Tarantino",
        "Writer": "Quentin Tarantino, Roger Avary",
        "Actors": "John Travolta, Uma Thurman, Samuel L. Jackson",
        "Plot": "The lives of two mob hitmen, a boxer, a gangster and his wife, and a pair of diner bandits intertwine in four tales of violence and redemption.",
        "Language": "English, Spanish, French",
        "Country": "United States",
        "Awards": "Won 1 Oscar. 69 wins & 72 nominations total",
        "Poster": "https://m.media-amazon.com/images/M/MV5BYTViYTE3ZGQtNDBlMC00ZTAyLTkyODMtZGRiZDg0MjA2YThkXkEyXkFqcGc@._V1_SX300.jpg",
        "Ratings": [
            {
                "Source": "Internet Movie Database",
                "Value": "8.8/10"
            },
            {
                "Source": "Rotten Tomatoes",
                "Value": "92%"
            },
            {
                "Source": "Metacritic",
                "Value": "95/100"
            }
        ],
        "Metascore": "95",
        "imdbRating": "8.8",
        "imdbVotes": "2,410,498",
        "imdbID": "tt0110912",
        "Type": "movie",
        "DVD": "N/A",
        "BoxOffice": "$107,928,762",
        "Production": "N/A",
        "Website": "N/A",
        "Response": "True"
    },
    {
        "Title": "The Wolf of Wall Street",
        "Year": "2013",
        "Rated": "R",
        "Released": "25 Dec 2013",
        "Runtime": "180 min",
        "Genre": "Biography, Comedy, Crime",
        "Director": "Martin Scorsese",
        "Writer": "Terence Winter, Jordan Belfort",
        "Actors": "Leonardo DiCaprio, Jonah Hill, Margot Robbie",
        "Plot": "Based on the true story of Jordan Belfort, from his rise to a wealthy stock-broker living the high life to his fall involving crime, corruption and the federal government.",
        "Language": "English, French",
        "Country": "United States",
        "Awards": "Nominated for 5 Oscars. 38 wins & 180 nominations total",
        "Poster": "https://m.media-amazon.com/images/M/MV5BMjIxMjgxNTk0MF5BMl5BanBnXkFtZTgwNjIyOTg2MDE@._V1_QL75_UX380_CR0,0,380,562_.jpg",
        "Ratings": [
            {
                "Source": "Internet Movie Database",
                "Value": "8.2/10"
            },
            {
                "Source": "Rotten Tomatoes",
                "Value": "79%"
            },
            {
                "Source": "Metacritic",
                "Value": "75/100"
            }
        ],
        "Metascore": "75",
        "imdbRating": "8.2",
        "imdbVotes": "1,781,134",
        "imdbID": "tt0993846",
        "Type": "movie",
        "DVD": "N/A",
        "BoxOffice": "$116,900,694",
        "Production": "N/A",
        "Website": "N/A",
        "Response": "True"
    },
    {
        "Title": "Whiplash",
        "Year": "2014",
        "Rated": "R",
        "Released": "15 Oct 2014",
        "Runtime": "106 min",
        "Genre": "Drama, Music",
        "Director": "Damien Chazelle",
        "Writer": "Damien Chazelle",
        "Actors": "Miles Teller, J.K. Simmons, Melissa Benoist",
        "Plot": "A promising young drummer enrolls at a cut-throat music conservatory where his dreams of greatness are mentored by an instructor who will stop at nothing to realize a student's potential.",
        "Language": "English",
        "Country": "United States",
        "Awards": "Won 3 Oscars. 100 wins & 144 nominations total",
        "Poster": "https://m.media-amazon.com/images/M/MV5BMDFjOWFkYzktYzhhMC00NmYyLTkwY2EtYjViMDhmNzg0OGFkXkEyXkFqcGc@._V1_SX300.jpg",
        "Ratings": [
            {
                "Source": "Internet Movie Database",
                "Value": "8.5/10"
            },
            {
                "Source": "Rotten Tomatoes",
                "Value": "94%"
            },
            {
                "Source": "Metacritic",
                "Value": "89/100"
            }
        ],
        "Metascore": "89",
        "imdbRating": "8.5",
        "imdbVotes": "1,134,459",
        "imdbID": "tt2582802",
        "Type": "movie",
        "DVD": "N/A",
        "BoxOffice": "$14,003,391",
        "Production": "N/A",
        "Website": "N/A",
        "Response": "True"
    },
    {
        "Title": "Slumdog Millionaire",
        "Year": "2008",
        "Rated": "R",
        "Released": "25 Dec 2008",
        "Runtime": "120 min",
        "Genre": "Crime, Drama, Romance",
        "Director": "Danny Boyle, Loveleen Tandan",
        "Writer": "Simon Beaufoy, Vikas Swarup",
        "Actors": "Dev Patel, Freida Pinto, Saurabh Shukla",
        "Plot": "When a teenager from the slums of Mumbai is interrogated about his suspicious performance on a quiz show, he revisits various events from his past to explain how he knew all the answers.",
        "Language": "English, Hindi",
        "Country": "United Kingdom, France, United States, India",
        "Awards": "Won 8 Oscars. 154 wins & 133 nominations total",
        "Poster": "https://m.media-amazon.com/images/M/MV5BMTE5ZTRkYWEtZmU5MC00NDJjLTk3NmUtZGJlYTM2MmQ3NTJkXkEyXkFqcGc@._V1_SX300.jpg",
        "Ratings": [
            {
                "Source": "Internet Movie Database",
                "Value": "8.0/10"
            },
            {
                "Source": "Rotten Tomatoes",
                "Value": "92%"
            },
            {
                "Source": "Metacritic",
                "Value": "84/100"
            }
        ],
        "Metascore": "84",
        "imdbRating": "8.0",
        "imdbVotes": "907,124",
        "imdbID": "tt1010048",
        "Type": "movie",
        "DVD": "N/A",
        "BoxOffice": "$141,319,928",
        "Production": "N/A",
        "Website": "N/A",
        "Response": "True"
    }
];
const fantasy = [
    {
        "Title": "The Lord of the Rings: The Fellowship of the Ring",
        "Year": "2001",
        "Rated": "PG-13",
        "Released": "19 Dec 2001",
        "Runtime": "178 min",
        "Genre": "Adventure, Drama, Fantasy",
        "Director": "Peter Jackson",
        "Writer": "J.R.R. Tolkien, Fran Walsh, Philippa Boyens",
        "Actors": "Elijah Wood, Ian McKellen, Orlando Bloom",
        "Plot": "A meek Hobbit from the Shire and eight companions set out on a journey to destroy the powerful One Ring and save Middle-earth from the Dark Lord Sauron.",
        "Language": "English, Sindarin",
        "Country": "New Zealand, United States, United Kingdom",
        "Awards": "Won 4 Oscars. 126 wins & 127 nominations total",
        "Poster": "https://m.media-amazon.com/images/M/MV5BNzIxMDQ2YTctNDY4MC00ZTRhLTk4ODQtMTVlOWY4NTdiYmMwXkEyXkFqcGc@._V1_SX300.jpg",
        "Ratings": [
            {
                "Source": "Internet Movie Database",
                "Value": "8.9/10"
            },
            {
                "Source": "Rotten Tomatoes",
                "Value": "91%"
            },
            {
                "Source": "Metacritic",
                "Value": "92/100"
            }
        ],
        "Metascore": "92",
        "imdbRating": "8.9",
        "imdbVotes": "2,190,837",
        "imdbID": "tt0120737",
        "Type": "movie",
        "DVD": "N/A",
        "BoxOffice": "$325,873,309",
        "Production": "N/A",
        "Website": "N/A",
        "Response": "True"
    },
    {
        "Title": "The Lord of the Rings: The Two Towers",
        "Year": "2002",
        "Rated": "PG-13",
        "Released": "18 Dec 2002",
        "Runtime": "179 min",
        "Genre": "Adventure, Drama, Fantasy",
        "Director": "Peter Jackson",
        "Writer": "J.R.R. Tolkien, Fran Walsh, Philippa Boyens",
        "Actors": "Elijah Wood, Ian McKellen, Viggo Mortensen",
        "Plot": "While Frodo and Sam edge closer to Mordor with the help of the shifty Gollum, the divided fellowship makes a stand against Sauron's new ally, Saruman, and his hordes of Isengard.",
        "Language": "English, Sindarin, Old English",
        "Country": "New Zealand, United States",
        "Awards": "Won 2 Oscars. 132 wins & 139 nominations total",
        "Poster": "https://m.media-amazon.com/images/M/MV5BMGQxMDdiOWUtYjc1Ni00YzM1LWE2NjMtZTg3Y2JkMjEzMTJjXkEyXkFqcGc@._V1_SX300.jpg",
        "Ratings": [
            {
                "Source": "Internet Movie Database",
                "Value": "8.8/10"
            },
            {
                "Source": "Rotten Tomatoes",
                "Value": "95%"
            },
            {
                "Source": "Metacritic",
                "Value": "87/100"
            }
        ],
        "Metascore": "87",
        "imdbRating": "8.8",
        "imdbVotes": "1,939,468",
        "imdbID": "tt0167261",
        "Type": "movie",
        "DVD": "N/A",
        "BoxOffice": "$350,104,956",
        "Production": "N/A",
        "Website": "N/A",
        "Response": "True"
    },
    {
        "Title": "The Lord of the Rings: The Return of the King",
        "Year": "2003",
        "Rated": "PG-13",
        "Released": "17 Dec 2003",
        "Runtime": "201 min",
        "Genre": "Adventure, Drama, Fantasy",
        "Director": "Peter Jackson",
        "Writer": "J.R.R. Tolkien, Fran Walsh, Philippa Boyens",
        "Actors": "Elijah Wood, Viggo Mortensen, Ian McKellen",
        "Plot": "Gandalf and Aragorn lead the World of Men against Sauron's army to draw his gaze from Frodo and Sam as they approach Mount Doom with the One Ring.",
        "Language": "English, Quenya, Old English, Sindarin",
        "Country": "New Zealand, United States",
        "Awards": "Won 11 Oscars. 215 wins & 124 nominations total",
        "Poster": "https://m.media-amazon.com/images/M/MV5BMTZkMjBjNWMtZGI5OC00MGU0LTk4ZTItODg2NWM3NTVmNWQ4XkEyXkFqcGc@._V1_SX300.jpg",
        "Ratings": [
            {
                "Source": "Internet Movie Database",
                "Value": "9.0/10"
            },
            {
                "Source": "Rotten Tomatoes",
                "Value": "94%"
            },
            {
                "Source": "Metacritic",
                "Value": "94/100"
            }
        ],
        "Metascore": "94",
        "imdbRating": "9.0",
        "imdbVotes": "2,142,025",
        "imdbID": "tt0167260",
        "Type": "movie",
        "DVD": "N/A",
        "BoxOffice": "$386,975,644",
        "Production": "N/A",
        "Website": "N/A",
        "Response": "True"
    },
    {
        "Title": "The Hobbit: An Unexpected Journey",
        "Year": "2012",
        "Rated": "PG-13",
        "Released": "14 Dec 2012",
        "Runtime": "169 min",
        "Genre": "Adventure, Fantasy",
        "Director": "Peter Jackson",
        "Writer": "Fran Walsh, Philippa Boyens, Peter Jackson",
        "Actors": "Martin Freeman, Ian McKellen, Richard Armitage",
        "Plot": "A reluctant Hobbit, Bilbo Baggins, sets out to the Lonely Mountain with a spirited group of dwarves to reclaim their mountain home and the gold within it from the dragon Smaug.",
        "Language": "English",
        "Country": "New Zealand, United States",
        "Awards": "Nominated for 3 Oscars. 11 wins & 76 nominations total",
        "Poster": "https://m.media-amazon.com/images/M/MV5BMTcwNTE4MTUxMl5BMl5BanBnXkFtZTcwMDIyODM4OA@@._V1_SX300.jpg",
        "Ratings": [
            {
                "Source": "Internet Movie Database",
                "Value": "7.8/10"
            },
            {
                "Source": "Rotten Tomatoes",
                "Value": "64%"
            },
            {
                "Source": "Metacritic",
                "Value": "58/100"
            }
        ],
        "Metascore": "58",
        "imdbRating": "7.8",
        "imdbVotes": "923,382",
        "imdbID": "tt0903624",
        "Type": "movie",
        "DVD": "N/A",
        "BoxOffice": "$303,030,651",
        "Production": "N/A",
        "Website": "N/A",
        "Response": "True"
    },
    {
        "Title": "The Hobbit: The Desolation of Smaug",
        "Year": "2013",
        "Rated": "PG-13",
        "Released": "13 Dec 2013",
        "Runtime": "161 min",
        "Genre": "Adventure, Fantasy",
        "Director": "Peter Jackson",
        "Writer": "Fran Walsh, Philippa Boyens, Peter Jackson",
        "Actors": "Ian McKellen, Martin Freeman, Richard Armitage",
        "Plot": "The dwarves, along with Bilbo Baggins and Gandalf the Grey, continue their quest to reclaim the Lonely Mountain, their homeland, from the dragon Smaug.",
        "Language": "English",
        "Country": "New Zealand, United States",
        "Awards": "Nominated for 3 Oscars. 19 wins & 90 nominations total",
        "Poster": "https://m.media-amazon.com/images/M/MV5BMzU0NDY0NDEzNV5BMl5BanBnXkFtZTgwOTIxNDU1MDE@._V1_SX300.jpg",
        "Ratings": [
            {
                "Source": "Internet Movie Database",
                "Value": "7.8/10"
            },
            {
                "Source": "Rotten Tomatoes",
                "Value": "74%"
            },
            {
                "Source": "Metacritic",
                "Value": "66/100"
            }
        ],
        "Metascore": "66",
        "imdbRating": "7.8",
        "imdbVotes": "749,778",
        "imdbID": "tt1170358",
        "Type": "movie",
        "DVD": "N/A",
        "BoxOffice": "$258,387,334",
        "Production": "N/A",
        "Website": "N/A",
        "Response": "True"
    },
    {
        "Title": "The Hobbit: The Battle of the Five Armies",
        "Year": "2014",
        "Rated": "R",
        "Released": "17 Dec 2014",
        "Runtime": "144 min",
        "Genre": "Adventure, Fantasy",
        "Director": "Peter Jackson",
        "Writer": "Fran Walsh, Philippa Boyens, Peter Jackson",
        "Actors": "Ian McKellen, Martin Freeman, Richard Armitage",
        "Plot": "Bilbo Baggins and company are forced to engage in a war against an array of combatants and keep the Lonely Mountain from falling into the hands of a rising darkness.",
        "Language": "English",
        "Country": "New Zealand, United States",
        "Awards": "Nominated for 1 Oscar. 8 wins & 56 nominations total",
        "Poster": "https://m.media-amazon.com/images/M/MV5BMTYzNDE3OTQ3MF5BMl5BanBnXkFtZTgwODczMTg4MjE@._V1_SX300.jpg",
        "Ratings": [
            {
                "Source": "Internet Movie Database",
                "Value": "7.4/10"
            },
            {
                "Source": "Rotten Tomatoes",
                "Value": "59%"
            },
            {
                "Source": "Metacritic",
                "Value": "59/100"
            }
        ],
        "Metascore": "59",
        "imdbRating": "7.4",
        "imdbVotes": "613,512",
        "imdbID": "tt2310332",
        "Type": "movie",
        "DVD": "N/A",
        "BoxOffice": "$255,138,261",
        "Production": "N/A",
        "Website": "N/A",
        "Response": "True"
    },
    {
        "Title": "Avatar",
        "Year": "2009",
        "Rated": "PG-13",
        "Released": "18 Dec 2009",
        "Runtime": "162 min",
        "Genre": "Action, Adventure, Fantasy",
        "Director": "James Cameron",
        "Writer": "James Cameron",
        "Actors": "Sam Worthington, Zoe Saldaña, Sigourney Weaver",
        "Plot": "A paraplegic Marine dispatched to the moon Pandora on a unique mission becomes torn between following his orders and protecting the world he feels is his home.",
        "Language": "English, Spanish",
        "Country": "United States, United Kingdom",
        "Awards": "Won 3 Oscars. 91 wins & 131 nominations total",
        "Poster": "https://m.media-amazon.com/images/M/MV5BMDEzMmQwZjctZWU2My00MWNlLWE0NjItMDJlYTRlNGJiZjcyXkEyXkFqcGc@._V1_SX300.jpg",
        "Ratings": [
            {
                "Source": "Internet Movie Database",
                "Value": "7.9/10"
            },
            {
                "Source": "Rotten Tomatoes",
                "Value": "81%"
            },
            {
                "Source": "Metacritic",
                "Value": "83/100"
            }
        ],
        "Metascore": "83",
        "imdbRating": "7.9",
        "imdbVotes": "1,486,308",
        "imdbID": "tt0499549",
        "Type": "movie",
        "DVD": "N/A",
        "BoxOffice": "$785,221,649",
        "Production": "N/A",
        "Website": "N/A",
        "Response": "True"
    },
    {
        "Title": "Avatar 2: The Way of Water. Poetic Version",
        "Year": "2022",
        "Rated": "N/A",
        "Released": "10 Nov 2022",
        "Runtime": "N/A",
        "Genre": "Short, Action, Adventure",
        "Director": "Nikolai Kurbatov",
        "Writer": "Nikolai Kurbatov",
        "Actors": "N/A",
        "Plot": "N/A",
        "Language": "Russian",
        "Country": "Russia",
        "Awards": "N/A",
        "Poster": "N/A",
        "Ratings": [],
        "Metascore": "N/A",
        "imdbRating": "N/A",
        "imdbVotes": "N/A",
        "imdbID": "tt27788293",
        "Type": "movie",
        "DVD": "N/A",
        "BoxOffice": "N/A",
        "Production": "N/A",
        "Website": "N/A",
        "Response": "True"
    },
    {
        "Title": "Terminator",
        "Year": "1991",
        "Rated": "N/A",
        "Released": "N/A",
        "Runtime": "39 min",
        "Genre": "Short, Action, Sci-Fi",
        "Director": "Ben Hernandez",
        "Writer": "James Cameron, Ben Hernandez",
        "Actors": "Loris Basso, James Callahan, Debbie Medows",
        "Plot": "A cyborg comes from the future, to kill a girl named Sarah Lee.",
        "Language": "English",
        "Country": "United States",
        "Awards": "N/A",
        "Poster": "N/A",
        "Ratings": [
            {
                "Source": "Internet Movie Database",
                "Value": "6.1/10"
            }
        ],
        "Metascore": "N/A",
        "imdbRating": "6.1",
        "imdbVotes": "42",
        "imdbID": "tt5817168",
        "Type": "movie",
        "DVD": "N/A",
        "BoxOffice": "N/A",
        "Production": "N/A",
        "Website": "N/A",
        "Response": "True"
    },
    {
        "Title": "Terminator 2: Judgment Day",
        "Year": "1991",
        "Rated": "R",
        "Released": "03 Jul 1991",
        "Runtime": "137 min",
        "Genre": "Action, Adventure, Sci-Fi",
        "Director": "James Cameron",
        "Writer": "James Cameron, William Wisher",
        "Actors": "Arnold Schwarzenegger, Linda Hamilton, Edward Furlong",
        "Plot": "A cyborg from the future, identical to the one who failed to kill Sarah Connor, must now protect her ten-year-old son John from an even more advanced and powerful cyborg.",
        "Language": "English, Spanish",
        "Country": "United States, France",
        "Awards": "Won 4 Oscars. 39 wins & 33 nominations total",
        "Poster": "https://m.media-amazon.com/images/M/MV5BNGMyMGNkMDUtMjc2Ni00NWFlLTgyODEtZTY2MzBiZTg0OWZiXkEyXkFqcGc@._V1_SX300.jpg",
        "Ratings": [
            {
                "Source": "Internet Movie Database",
                "Value": "8.6/10"
            },
            {
                "Source": "Rotten Tomatoes",
                "Value": "91%"
            },
            {
                "Source": "Metacritic",
                "Value": "75/100"
            }
        ],
        "Metascore": "75",
        "imdbRating": "8.6",
        "imdbVotes": "1,276,343",
        "imdbID": "tt0103064",
        "Type": "movie",
        "DVD": "N/A",
        "BoxOffice": "$205,881,154",
        "Production": "N/A",
        "Website": "N/A",
        "Response": "True"
    },
    {
        "Title": "Matrix",
        "Year": "1993",
        "Rated": "N/A",
        "Released": "01 Mar 1993",
        "Runtime": "60 min",
        "Genre": "Action, Drama, Fantasy",
        "Director": "N/A",
        "Writer": "Grenville Case",
        "Actors": "Nick Mancuso, Phillip Jarrett, Carrie-Anne Moss",
        "Plot": "Hitman Steven Matrix is shot, experiences afterlife, gets second chance by helping others. Wakes up, meets guides assigning cases where he aids people using unorthodox methods from past profession.",
        "Language": "English",
        "Country": "Canada",
        "Awards": "1 win total",
        "Poster": "https://m.media-amazon.com/images/M/MV5BM2JiZjU1NmQtNjg1Ni00NjA3LTk2MjMtNjYxMTgxODY0NjRhXkEyXkFqcGc@._V1_SX300.jpg",
        "Ratings": [
            {
                "Source": "Internet Movie Database",
                "Value": "7.2/10"
            }
        ],
        "Metascore": "N/A",
        "imdbRating": "7.2",
        "imdbVotes": "234",
        "imdbID": "tt0106062",
        "Type": "series",
        "totalSeasons": "N/A",
        "Response": "True"
    },
    {
        "Title": "Frankenstein",
        "Year": "2025",
        "Rated": "R",
        "Released": "07 Nov 2025",
        "Runtime": "149 min",
        "Genre": "Drama, Fantasy, Horror",
        "Director": "Guillermo del Toro",
        "Writer": "Guillermo del Toro, Mary Shelley",
        "Actors": "Oscar Isaac, Jacob Elordi, Christoph Waltz",
        "Plot": "Dr. Victor Frankenstein, a brilliant but egotistical scientist, brings a creature to life in a monstrous experiment that ultimately leads to the undoing of both the creator and his tragic creation.",
        "Language": "English, Danish, French",
        "Country": "Mexico, United States",
        "Awards": "Nominated for 9 Oscars. 50 wins & 253 nominations total",
        "Poster": "https://m.media-amazon.com/images/M/MV5BYzYzNDYxMTQtMTU4OS00MTdlLThhMTQtZjI4NGJmMTZmNmRiXkEyXkFqcGc@._V1_SX300.jpg",
        "Ratings": [
            {
                "Source": "Internet Movie Database",
                "Value": "7.5/10"
            },
            {
                "Source": "Rotten Tomatoes",
                "Value": "85%"
            },
            {
                "Source": "Metacritic",
                "Value": "78/100"
            }
        ],
        "Metascore": "78",
        "imdbRating": "7.5",
        "imdbVotes": "257,226",
        "imdbID": "tt1312221",
        "Type": "movie",
        "DVD": "N/A",
        "BoxOffice": "N/A",
        "Production": "N/A",
        "Website": "N/A",
        "Response": "True"
    }
];
const scifi = [
    {
        "Title": "Interstellar",
        "Year": "2014",
        "Rated": "PG-13",
        "Released": "07 Nov 2014",
        "Runtime": "169 min",
        "Genre": "Adventure, Drama, Sci-Fi",
        "Director": "Christopher Nolan",
        "Writer": "Jonathan Nolan, Christopher Nolan",
        "Actors": "Matthew McConaughey, Anne Hathaway, Jessica Chastain",
        "Plot": "When Earth becomes uninhabitable in the future, a farmer and ex-NASA pilot, Joseph Cooper, is tasked to pilot a spacecraft, along with a team of researchers, to find a new planet for humans.",
        "Language": "English",
        "Country": "United States, United Kingdom, Canada",
        "Awards": "Won 1 Oscar. 45 wins & 148 nominations total",
        "Poster": "https://m.media-amazon.com/images/M/MV5BYzdjMDAxZGItMjI2My00ODA1LTlkNzItOWFjMDU5ZDJlYWY3XkEyXkFqcGc@._V1_SX300.jpg",
        "Ratings": [
            {
                "Source": "Internet Movie Database",
                "Value": "8.7/10"
            },
            {
                "Source": "Rotten Tomatoes",
                "Value": "73%"
            },
            {
                "Source": "Metacritic",
                "Value": "74/100"
            }
        ],
        "Metascore": "74",
        "imdbRating": "8.7",
        "imdbVotes": "2,472,939",
        "imdbID": "tt0816692",
        "Type": "movie",
        "DVD": "N/A",
        "BoxOffice": "$203,227,580",
        "Production": "N/A",
        "Website": "N/A",
        "Response": "True"
    },
    {
        "Title": "Blade Runner 2049",
        "Year": "2017",
        "Rated": "R",
        "Released": "06 Oct 2017",
        "Runtime": "164 min",
        "Genre": "Action, Drama, Mystery",
        "Director": "Denis Villeneuve",
        "Writer": "Hampton Fancher, Michael Green, Philip K. Dick",
        "Actors": "Harrison Ford, Ryan Gosling, Ana de Armas",
        "Plot": "Young Blade Runner K's discovery of a long-buried secret leads him to track down former Blade Runner Rick Deckard, who's been missing for thirty years.",
        "Language": "English",
        "Country": "Spain, Canada, United States",
        "Awards": "Won 2 Oscars. 100 wins & 164 nominations total",
        "Poster": "https://m.media-amazon.com/images/M/MV5BNzA1Njg4NzYxOV5BMl5BanBnXkFtZTgwODk5NjU3MzI@._V1_QL75_UX380_CR0,0,380,562_.jpg",
        "Ratings": [
            {
                "Source": "Internet Movie Database",
                "Value": "8.0/10"
            },
            {
                "Source": "Rotten Tomatoes",
                "Value": "88%"
            },
            {
                "Source": "Metacritic",
                "Value": "81/100"
            }
        ],
        "Metascore": "81",
        "imdbRating": "8.0",
        "imdbVotes": "751,317",
        "imdbID": "tt1856101",
        "Type": "movie",
        "DVD": "N/A",
        "BoxOffice": "$92,071,675",
        "Production": "N/A",
        "Website": "N/A",
        "Response": "True"
    },
    {
        "Title": "2001: A Space Odyssey",
        "Year": "1968",
        "Rated": "G",
        "Released": "12 May 1968",
        "Runtime": "149 min",
        "Genre": "Adventure, Sci-Fi",
        "Director": "Stanley Kubrick",
        "Writer": "Stanley Kubrick, Arthur C. Clarke",
        "Actors": "Keir Dullea, Gary Lockwood, William Sylvester",
        "Plot": "When a mysterious artifact is uncovered on the Moon, a spacecraft manned by two humans and one supercomputer is sent to Jupiter to find its origins.",
        "Language": "English, Russian, French",
        "Country": "United Kingdom, United States",
        "Awards": "Won 1 Oscar. 18 wins & 14 nominations total",
        "Poster": "https://m.media-amazon.com/images/M/MV5BNjU0NDFkMTQtZWY5OS00MmZhLTg3Y2QtZmJhMzMzMWYyYjc2XkEyXkFqcGc@._V1_SX300.jpg",
        "Ratings": [
            {
                "Source": "Internet Movie Database",
                "Value": "8.3/10"
            },
            {
                "Source": "Rotten Tomatoes",
                "Value": "90%"
            },
            {
                "Source": "Metacritic",
                "Value": "84/100"
            }
        ],
        "Metascore": "84",
        "imdbRating": "8.3",
        "imdbVotes": "772,787",
        "imdbID": "tt0062622",
        "Type": "movie",
        "DVD": "N/A",
        "BoxOffice": "$60,481,243",
        "Production": "N/A",
        "Website": "N/A",
        "Response": "True"
    },
    {
        "Title": "Martian",
        "Year": "2015",
        "Rated": "N/A",
        "Released": "04 May 2015",
        "Runtime": "7 min",
        "Genre": "Animation, Short",
        "Director": "Nils Skapans",
        "Writer": "Nils Skapans",
        "Actors": "N/A",
        "Plot": "A boy wins a new toy in a claw machine - an ordinary Martian doll. It turns out that things are not that simple, the boy finds himself on Mars and he has to fight with a whole bunch of the Martians.",
        "Language": "None",
        "Country": "Latvia",
        "Awards": "N/A",
        "Poster": "https://m.media-amazon.com/images/M/MV5BMTU3NDQyODgyMF5BMl5BanBnXkFtZTgwNTgwODU2MDI@._V1_SX300.jpg",
        "Ratings": [
            {
                "Source": "Internet Movie Database",
                "Value": "5.0/10"
            }
        ],
        "Metascore": "N/A",
        "imdbRating": "5.0",
        "imdbVotes": "32",
        "imdbID": "tt6221620",
        "Type": "movie",
        "DVD": "N/A",
        "BoxOffice": "N/A",
        "Production": "N/A",
        "Website": "N/A",
        "Response": "True"
    },
    {
        "Title": "Inception",
        "Year": "2010",
        "Rated": "PG-13",
        "Released": "16 Jul 2010",
        "Runtime": "148 min",
        "Genre": "Action, Adventure, Sci-Fi",
        "Director": "Christopher Nolan",
        "Writer": "Christopher Nolan",
        "Actors": "Leonardo DiCaprio, Joseph Gordon-Levitt, Elliot Page",
        "Plot": "A thief who steals corporate secrets through the use of dream-sharing technology is given the inverse task of planting an idea into the mind of a CEO, but his tragic past may doom the project and his team to disaster.",
        "Language": "English, Japanese, French",
        "Country": "United Kingdom, United States",
        "Awards": "Won 4 Oscars. 160 wins & 220 nominations total",
        "Poster": "https://m.media-amazon.com/images/M/MV5BMjAxMzY3NjcxNF5BMl5BanBnXkFtZTcwNTI5OTM0Mw@@._V1_QL75_UX380_CR0,0,380,562_.jpg",
        "Ratings": [
            {
                "Source": "Internet Movie Database",
                "Value": "8.8/10"
            },
            {
                "Source": "Rotten Tomatoes",
                "Value": "87%"
            },
            {
                "Source": "Metacritic",
                "Value": "74/100"
            }
        ],
        "Metascore": "74",
        "imdbRating": "8.8",
        "imdbVotes": "2,808,245",
        "imdbID": "tt1375666",
        "Type": "movie",
        "DVD": "N/A",
        "BoxOffice": "$292,587,330",
        "Production": "N/A",
        "Website": "N/A",
        "Response": "True"
    },
    {
        "Title": "Tenet",
        "Year": "2020",
        "Rated": "PG-13",
        "Released": "03 Sep 2020",
        "Runtime": "150 min",
        "Genre": "Action, Sci-Fi, Thriller",
        "Director": "Christopher Nolan",
        "Writer": "Christopher Nolan",
        "Actors": "John David Washington, Robert Pattinson, Elizabeth Debicki",
        "Plot": "Armed with only the word \"Tenet,\" and fighting for the survival of the entire world, CIA operative, The Protagonist, journeys through a twilight world of international espionage on a global mission that unfolds beyond real time.",
        "Language": "English",
        "Country": "United States, United Kingdom",
        "Awards": "Won 1 Oscar. 49 wins & 135 nominations total",
        "Poster": "https://m.media-amazon.com/images/M/MV5BNTIzNDIxMzktMzlkMi00MmUyLWFmMjQtZDgwMjBmOGJmNTI3XkEyXkFqcGc@._V1_SX300.jpg",
        "Ratings": [
            {
                "Source": "Internet Movie Database",
                "Value": "7.3/10"
            },
            {
                "Source": "Rotten Tomatoes",
                "Value": "70%"
            },
            {
                "Source": "Metacritic",
                "Value": "69/100"
            }
        ],
        "Metascore": "69",
        "imdbRating": "7.3",
        "imdbVotes": "679,078",
        "imdbID": "tt6723592",
        "Type": "movie",
        "DVD": "N/A",
        "BoxOffice": "$58,504,105",
        "Production": "N/A",
        "Website": "N/A",
        "Response": "True"
    },
    {
        "Title": "Star Wars: Episode IV - A New Hope",
        "Year": "1977",
        "Rated": "PG",
        "Released": "25 May 1977",
        "Runtime": "121 min",
        "Genre": "Action, Adventure, Fantasy",
        "Director": "George Lucas",
        "Writer": "George Lucas",
        "Actors": "Mark Hamill, Harrison Ford, Carrie Fisher",
        "Plot": "Luke Skywalker joins forces with a Jedi Knight, a cocky pilot, a Wookiee and two droids to save the galaxy from the Empire's world-destroying battle station, while also attempting to rescue Princess Leia from the mysterious Darth ...",
        "Language": "English",
        "Country": "United States",
        "Awards": "Won 6 Oscars. 70 wins & 31 nominations total",
        "Poster": "https://m.media-amazon.com/images/M/MV5BOGUwMDk0Y2MtNjBlNi00NmRiLTk2MWYtMGMyMDlhYmI4ZDBjXkEyXkFqcGc@._V1_SX300.jpg",
        "Ratings": [
            {
                "Source": "Internet Movie Database",
                "Value": "8.6/10"
            },
            {
                "Source": "Rotten Tomatoes",
                "Value": "94%"
            },
            {
                "Source": "Metacritic",
                "Value": "90/100"
            }
        ],
        "Metascore": "90",
        "imdbRating": "8.6",
        "imdbVotes": "1,555,851",
        "imdbID": "tt0076759",
        "Type": "movie",
        "DVD": "N/A",
        "BoxOffice": "$460,998,507",
        "Production": "N/A",
        "Website": "N/A",
        "Response": "True"
    },
    {
        "Title": "Prometheus",
        "Year": "2012",
        "Rated": "R",
        "Released": "08 Jun 2012",
        "Runtime": "124 min",
        "Genre": "Adventure, Sci-Fi",
        "Director": "Ridley Scott",
        "Writer": "Jon Spaihts, Damon Lindelof, Dan O'Bannon",
        "Actors": "Noomi Rapace, Logan Marshall-Green, Michael Fassbender",
        "Plot": "Following clues to the origin of mankind, a team finds a structure on a distant moon, but they soon realize they are not alone.",
        "Language": "English, Gaelic",
        "Country": "United Kingdom, United States",
        "Awards": "Nominated for 1 Oscar. 6 wins & 47 nominations total",
        "Poster": "https://m.media-amazon.com/images/M/MV5BMTY3NzIyNTA2NV5BMl5BanBnXkFtZTcwNzE2NjI4Nw@@._V1_SX300.jpg",
        "Ratings": [
            {
                "Source": "Internet Movie Database",
                "Value": "7.0/10"
            },
            {
                "Source": "Rotten Tomatoes",
                "Value": "73%"
            },
            {
                "Source": "Metacritic",
                "Value": "64/100"
            }
        ],
        "Metascore": "64",
        "imdbRating": "7.0",
        "imdbVotes": "691,831",
        "imdbID": "tt1446714",
        "Type": "movie",
        "DVD": "N/A",
        "BoxOffice": "$126,477,084",
        "Production": "N/A",
        "Website": "N/A",
        "Response": "True"
    },
    {
        "Title": "Predestination",
        "Year": "2014",
        "Rated": "R",
        "Released": "09 Jan 2015",
        "Runtime": "97 min",
        "Genre": "Action, Drama, Sci-Fi",
        "Director": "Michael Spierig, Peter Spierig",
        "Writer": "Michael Spierig, Peter Spierig, Robert A. Heinlein",
        "Actors": "Ethan Hawke, Sarah Snook, Noah Taylor",
        "Plot": "As his last assignment, a temporal agent is tasked to travel back in time and prevent a bomb attack in New York in 1975. The hunt, however, turns out to be beyond the bounds of possibility.",
        "Language": "English",
        "Country": "Australia, United States",
        "Awards": "13 wins & 20 nominations total",
        "Poster": "https://m.media-amazon.com/images/M/MV5BY2VhODM5OTUtZDJhMi00MTc5LThjNjYtZWY1M2NlNWU0N2NjXkEyXkFqcGc@._V1_SX300.jpg",
        "Ratings": [
            {
                "Source": "Internet Movie Database",
                "Value": "7.4/10"
            },
            {
                "Source": "Rotten Tomatoes",
                "Value": "84%"
            },
            {
                "Source": "Metacritic",
                "Value": "69/100"
            }
        ],
        "Metascore": "69",
        "imdbRating": "7.4",
        "imdbVotes": "332,362",
        "imdbID": "tt2397535",
        "Type": "movie",
        "DVD": "N/A",
        "BoxOffice": "$68,372",
        "Production": "N/A",
        "Website": "N/A",
        "Response": "True"
    },
    {
        "Title": "Dune",
        "Year": "1984",
        "Rated": "PG-13",
        "Released": "14 Dec 1984",
        "Runtime": "137 min",
        "Genre": "Action, Adventure, Sci-Fi",
        "Director": "David Lynch",
        "Writer": "Frank Herbert, David Lynch",
        "Actors": "Kyle MacLachlan, Virginia Madsen, Francesca Annis",
        "Plot": "A Duke's son leads desert warriors against the galactic emperor and his father's evil nemesis to free their desert world from the emperor's rule.",
        "Language": "English",
        "Country": "United States, Mexico",
        "Awards": "Nominated for 1 Oscar. 2 wins & 7 nominations total",
        "Poster": "https://m.media-amazon.com/images/M/MV5BMGJlMGM3NDAtOWNhMy00MWExLWI2MzEtMDQ0ZDIzZDY5ZmQ2XkEyXkFqcGc@._V1_SX300.jpg",
        "Ratings": [
            {
                "Source": "Internet Movie Database",
                "Value": "6.3/10"
            },
            {
                "Source": "Rotten Tomatoes",
                "Value": "36%"
            },
            {
                "Source": "Metacritic",
                "Value": "41/100"
            }
        ],
        "Metascore": "41",
        "imdbRating": "6.3",
        "imdbVotes": "191,067",
        "imdbID": "tt0087182",
        "Type": "movie",
        "DVD": "N/A",
        "BoxOffice": "$31,439,560",
        "Production": "N/A",
        "Website": "N/A",
        "Response": "True"
    },
    {
        "Title": "Dune: Part Two",
        "Year": "2024",
        "Rated": "PG-13",
        "Released": "01 Mar 2024",
        "Runtime": "166 min",
        "Genre": "Action, Adventure, Drama",
        "Director": "Denis Villeneuve",
        "Writer": "Denis Villeneuve, Jon Spaihts, Frank Herbert",
        "Actors": "Timothée Chalamet, Zendaya, Rebecca Ferguson",
        "Plot": "Paul Atreides unites with the Fremen while on a warpath of revenge against the conspirators who destroyed his family. Facing a choice between the love of his life and the fate of the universe, he endeavors to prevent a terrible fu...",
        "Language": "English",
        "Country": "United States, Canada, United Arab Emirates, Hungary, Italy, New Zealand, Jordan, Gambia",
        "Awards": "Won 2 Oscars. 125 wins & 376 nominations total",
        "Poster": "https://m.media-amazon.com/images/M/MV5BNTc0YmQxMjEtODI5MC00NjFiLTlkMWUtOGQ5NjFmYWUyZGJhXkEyXkFqcGc@._V1_QL75_UX380_CR0,0,380,562_.jpg",
        "Ratings": [
            {
                "Source": "Internet Movie Database",
                "Value": "8.4/10"
            },
            {
                "Source": "Rotten Tomatoes",
                "Value": "92%"
            },
            {
                "Source": "Metacritic",
                "Value": "79/100"
            }
        ],
        "Metascore": "79",
        "imdbRating": "8.4",
        "imdbVotes": "734,742",
        "imdbID": "tt15239678",
        "Type": "movie",
        "DVD": "N/A",
        "BoxOffice": "$282,144,358",
        "Production": "N/A",
        "Website": "N/A",
        "Response": "True"
    }
];
const rRated = [
    {
        "Title": "Animal",
        "Year": "2023",
        "Rated": "Not Rated",
        "Released": "01 Dec 2023",
        "Runtime": "204 min",
        "Genre": "Action, Crime, Drama",
        "Director": "Sandeep Reddy Vanga",
        "Writer": "Suresh Bandaru, Saurabh Gupta, Pranay Reddy Vanga",
        "Actors": "Ranbir Kapoor, Anil Kapoor, Bobby Deol",
        "Plot": "The hardened son of a powerful industrialist returns home after years abroad and vows to take bloody revenge on those threatening his father's life.",
        "Language": "Hindi",
        "Country": "India",
        "Awards": "41 wins & 59 nominations total",
        "Poster": "https://m.media-amazon.com/images/M/MV5BZThmNDg1NjUtNWJhMC00YjA3LWJiMjItNmM4ZDQ5ZGZiN2Y2XkEyXkFqcGc@._V1_SX300.jpg",
        "Ratings": [
            {
                "Source": "Internet Movie Database",
                "Value": "6.2/10"
            },
            {
                "Source": "Rotten Tomatoes",
                "Value": "26%"
            },
            {
                "Source": "Metacritic",
                "Value": "33/100"
            }
        ],
        "Metascore": "33",
        "imdbRating": "6.2",
        "imdbVotes": "111,191",
        "imdbID": "tt13751694",
        "Type": "movie",
        "DVD": "N/A",
        "BoxOffice": "$15,004,482",
        "Production": "N/A",
        "Website": "N/A",
        "Response": "True"
    },
    {
        "Title": "Dhurandhar",
        "Year": "2025",
        "Rated": "N/A",
        "Released": "05 Dec 2025",
        "Runtime": "214 min",
        "Genre": "Action, Adventure, Crime",
        "Director": "Aditya Dhar",
        "Writer": "Aditya Dhar, Ojas Gautam, Shivkumar V. Panicker",
        "Actors": "Ranveer Singh, Akshaye Khanna, Sanjay Dutt",
        "Plot": "A mysterious traveler slips into the heart of Karachi's underbelly and rises through its ranks with lethal precision, only to tear the notorious ISI-Underworld nexus apart from within.",
        "Language": "Hindi",
        "Country": "India",
        "Awards": "15 wins & 15 nominations total",
        "Poster": "https://m.media-amazon.com/images/M/MV5BMzFiNTVkZjYtM2I3Yi00MGNjLWEyYTAtMGViNGExZmMzMGMzXkEyXkFqcGc@._V1_SX300.jpg",
        "Ratings": [
            {
                "Source": "Internet Movie Database",
                "Value": "8.3/10"
            }
        ],
        "Metascore": "N/A",
        "imdbRating": "8.3",
        "imdbVotes": "118,730",
        "imdbID": "tt33014583",
        "Type": "movie",
        "DVD": "N/A",
        "BoxOffice": "$19,702,994",
        "Production": "N/A",
        "Website": "N/A",
        "Response": "True"
    },
    {
        "Title": "Dhurandhar The Revenge",
        "Year": "2026",
        "Rated": "N/A",
        "Released": "19 Mar 2026",
        "Runtime": "230 min",
        "Genre": "Action, Crime, Thriller",
        "Director": "Aditya Dhar",
        "Writer": "Aditya Dhar",
        "Actors": "Ranveer Singh, Akshaye Khanna, Sanjay Dutt",
        "Plot": "Jaskirat Singh Rangi descends deeper into his alias as Hamza Ali Mazari, rising through Karachi's criminal hierarchy to claim the feared title \"Sher-e-Baloch\" while balancing loyalty, betrayal, and survival in a ruthless underworld.",
        "Language": "Hindi",
        "Country": "India",
        "Awards": "N/A",
        "Poster": "https://m.media-amazon.com/images/M/MV5BNzdkNjAxNWMtNWY3My00NTI1LTg2YWQtOGI3MDA0NzdhMjEyXkEyXkFqcGc@._V1_QL75_UY562_CR24,0,380,562_.jpg",
        "Ratings": [
            {
                "Source": "Internet Movie Database",
                "Value": "8.5/10"
            }
        ],
        "Metascore": "N/A",
        "imdbRating": "8.5",
        "imdbVotes": "45,701",
        "imdbID": "tt39139925",
        "Type": "movie",
        "DVD": "N/A",
        "BoxOffice": "$27,415,192",
        "Production": "N/A",
        "Website": "N/A",
        "Response": "True"
    },
    {
        "Title": "Ragini MMS",
        "Year": "2011",
        "Rated": "Not Rated",
        "Released": "13 May 2011",
        "Runtime": "93 min",
        "Genre": "Drama, Horror, Mystery",
        "Director": "Pavan Kirpalani",
        "Writer": "Vaspar Dandiwala, Pavan Kirpalani, Virag Mishra",
        "Actors": "Kainaz Motivala, Rajkummar Rao, Rajat Kaul",
        "Plot": "Out to relax and have fun at a farmhouse, a couple experience horror at the hands of an unknown entity.",
        "Language": "Hindi, Marathi, English",
        "Country": "India",
        "Awards": "5 nominations",
        "Poster": "https://m.media-amazon.com/images/M/MV5BYmUyY2QxNjYtMjg3ZC00M2Q1LTlhZDItMWYyNjhmOTBhMzljXkEyXkFqcGc@._V1_SX300.jpg",
        "Ratings": [
            {
                "Source": "Internet Movie Database",
                "Value": "5.1/10"
            }
        ],
        "Metascore": "N/A",
        "imdbRating": "5.1",
        "imdbVotes": "2,893",
        "imdbID": "tt1890513",
        "Type": "movie",
        "DVD": "N/A",
        "BoxOffice": "N/A",
        "Production": "N/A",
        "Website": "N/A",
        "Response": "True"
    },
    {
        "Title": "Murder 2",
        "Year": "2011",
        "Rated": "Not Rated",
        "Released": "08 Jul 2011",
        "Runtime": "127 min",
        "Genre": "Action, Crime, Drama",
        "Director": "Mohit Suri",
        "Writer": "Mahesh Bhatt, Shagufta Rafique",
        "Actors": "Emraan Hashmi, Jacqueline Fernandez, Prashant Narayanan",
        "Plot": "An ex-cop is hired by a pimp to find missing call girls and the man responsible behind their abduction.",
        "Language": "Hindi, English",
        "Country": "India",
        "Awards": "1 win & 12 nominations",
        "Poster": "https://m.media-amazon.com/images/M/MV5BYWRlMWMwMDItODVjYS00MTAxLTg4NmEtMmFjZGRiZGE1YmI3XkEyXkFqcGc@._V1_SX300.jpg",
        "Ratings": [
            {
                "Source": "Internet Movie Database",
                "Value": "6.3/10"
            }
        ],
        "Metascore": "N/A",
        "imdbRating": "6.3",
        "imdbVotes": "7,945",
        "imdbID": "tt1918965",
        "Type": "movie",
        "DVD": "N/A",
        "BoxOffice": "$59,000",
        "Production": "N/A",
        "Website": "N/A",
        "Response": "True"
    },
    {"Title":"Fifty Shades of Grey","Year":"2015","Rated":"R","Released":"13 Feb 2015","Runtime":"125 min","Genre":"Drama, Romance, Thriller","Director":"Sam Taylor-Johnson","Writer":"Kelly Marcel, E.L. James","Actors":"Dakota Johnson, Jamie Dornan, Jennifer Ehle","Plot":"Literature student Anastasia Steele's life changes forever when she meets handsome, yet tormented, billionaire Christian Grey.","Language":"English","Country":"United States","Awards":"Nominated for 1 Oscar. 9 wins & 30 nominations total","Poster":"https://m.media-amazon.com/images/M/MV5BMjE1MTM4NDAzOF5BMl5BanBnXkFtZTgwNTMwNjI0MzE@._V1_SX300.jpg","Ratings":[{"Source":"Internet Movie Database","Value":"4.2/10"},{"Source":"Rotten Tomatoes","Value":"25%"},{"Source":"Metacritic","Value":"46/100"}],"Metascore":"46","imdbRating":"4.2","imdbVotes":"354,203","imdbID":"tt2322441","Type":"movie","DVD":"N/A","BoxOffice":"$166,167,230","Production":"N/A","Website":"N/A","Response":"True"},
    {
        "Title": "Call Me by Your Name",
        "Year": "2017",
        "Rated": "R",
        "Released": "19 Jan 2018",
        "Runtime": "132 min",
        "Genre": "Drama, Romance",
        "Director": "Luca Guadagnino",
        "Writer": "James Ivory, André Aciman",
        "Actors": "Timothée Chalamet, Armie Hammer, Michael Stuhlbarg",
        "Plot": "In the summer of 1983, 17-year-old Elio is spending the days with his family at their villa in Lombardy, Italy. He soon meets 24-year-old Oliver, an intern working for Elio's father. They discover the heady beauty of awakening des...",
        "Language": "English, Italian, French, German, Hebrew",
        "Country": "Brazil, France, Italy, United States",
        "Awards": "Won 1 Oscar. 107 wins & 263 nominations total",
        "Poster": "https://m.media-amazon.com/images/M/MV5BNDk3NTEwNjc0MV5BMl5BanBnXkFtZTgwNzYxNTMwMzI@._V1_SX300.jpg",
        "Ratings": [
            {
                "Source": "Internet Movie Database",
                "Value": "7.8/10"
            },
            {
                "Source": "Rotten Tomatoes",
                "Value": "95%"
            },
            {
                "Source": "Metacritic",
                "Value": "94/100"
            }
        ],
        "Metascore": "94",
        "imdbRating": "7.8",
        "imdbVotes": "351,228",
        "imdbID": "tt5726616",
        "Type": "movie",
        "DVD": "N/A",
        "BoxOffice": "$18,095,701",
        "Production": "N/A",
        "Website": "N/A",
        "Response": "True"
    },
    {
        "Title": "The Dreamers",
        "Year": "2003",
        "Rated": "NC-17",
        "Released": "20 Feb 2004",
        "Runtime": "115 min",
        "Genre": "Drama, Romance",
        "Director": "Bernardo Bertolucci",
        "Writer": "Gilbert Adair",
        "Actors": "Michael Pitt, Louis Garrel, Eva Green",
        "Plot": "In 1968 Paris, film-loving twins Theo and Isabelle befriend American student Matthew during student protests. While their parents travel, they pull him into a month of sensual exploration, until reality intrudes.",
        "Language": "English, French",
        "Country": "United Kingdom, France, Italy, United States",
        "Awards": "2 wins & 11 nominations total",
        "Poster": "https://m.media-amazon.com/images/M/MV5BZmY0Y2YwZTgtZDE2Ny00ZmYzLWFhOTItNDFhZjhjMjAzNWVhXkEyXkFqcGc@._V1_SX300.jpg",
        "Ratings": [
            {
                "Source": "Internet Movie Database",
                "Value": "7.1/10"
            },
            {
                "Source": "Rotten Tomatoes",
                "Value": "59%"
            },
            {
                "Source": "Metacritic",
                "Value": "63/100"
            }
        ],
        "Metascore": "63",
        "imdbRating": "7.1",
        "imdbVotes": "140,589",
        "imdbID": "tt0309987",
        "Type": "movie",
        "DVD": "N/A",
        "BoxOffice": "$2,532,228",
        "Production": "N/A",
        "Website": "N/A",
        "Response": "True"
    },
    {
        "Title": "Nymphomaniac: Vol. II",
        "Year": "2013",
        "Rated": "Not Rated",
        "Released": "20 Mar 2014",
        "Runtime": "124 min",
        "Genre": "Drama",
        "Director": "Lars von Trier",
        "Writer": "Lars von Trier",
        "Actors": "Charlotte Gainsbourg, Stellan Skarsgård, Willem Dafoe",
        "Plot": "The continuation of Joe's sexually dictated life delves into the darker aspects of her adulthood, obsessions and what led to her being in Seligman's care.",
        "Language": "English",
        "Country": "Denmark, Germany, Belgium, United Kingdom, France, Sweden",
        "Awards": "14 wins & 31 nominations total",
        "Poster": "https://m.media-amazon.com/images/M/MV5BZDFlZGEwNzUtZWY2OS00MWE0LWEwMjEtMmUwZDQzZWRlYWRkXkEyXkFqcGc@._V1_SX300.jpg",
        "Ratings": [
            {
                "Source": "Internet Movie Database",
                "Value": "6.6/10"
            },
            {
                "Source": "Rotten Tomatoes",
                "Value": "59%"
            },
            {
                "Source": "Metacritic",
                "Value": "61/100"
            }
        ],
        "Metascore": "61",
        "imdbRating": "6.6",
        "imdbVotes": "103,131",
        "imdbID": "tt2382009",
        "Type": "movie",
        "DVD": "N/A",
        "BoxOffice": "$327,167",
        "Production": "N/A",
        "Website": "N/A",
        "Response": "True"
    },
    {
        "Title": "Gangs of Wasseypur",
        "Year": "2012",
        "Rated": "Not Rated",
        "Released": "22 Jun 2012",
        "Runtime": "321 min",
        "Genre": "Action, Comedy, Crime",
        "Director": "Anurag Kashyap",
        "Writer": "Akhilesh Jaiswal, Anurag Kashyap, Sachin K. Ladia",
        "Actors": "Manoj Bajpayee, Nawazuddin Siddiqui, Tigmanshu Dhulia",
        "Plot": "A clash between Sultan and Shahid Khan leads to the expulsion of Khan from Wasseypur, and ignites a deadly blood feud spanning three generations.",
        "Language": "Hindi",
        "Country": "India, France",
        "Awards": "18 wins & 65 nominations total",
        "Poster": "https://m.media-amazon.com/images/M/MV5BMTc5NjY4MjUwNF5BMl5BanBnXkFtZTgwODM3NzM5MzE@._V1_SX300.jpg",
        "Ratings": [
            {
                "Source": "Internet Movie Database",
                "Value": "8.2/10"
            },
            {
                "Source": "Rotten Tomatoes",
                "Value": "94%"
            },
            {
                "Source": "Metacritic",
                "Value": "89/100"
            }
        ],
        "Metascore": "89",
        "imdbRating": "8.2",
        "imdbVotes": "109,282",
        "imdbID": "tt1954470",
        "Type": "movie",
        "DVD": "N/A",
        "BoxOffice": "N/A",
        "Production": "N/A",
        "Website": "N/A",
        "Response": "True"
    },
    {
        "Title": "Hate Story",
        "Year": "2012",
        "Rated": "Not Rated",
        "Released": "20 Apr 2012",
        "Runtime": "140 min",
        "Genre": "Drama, Thriller",
        "Director": "Vivek Agnihotri",
        "Writer": "Vikram Bhatt, Rohit Malhotra",
        "Actors": "Nikhil Dwivedi, Gulshan Devaiah, Paoli Dam",
        "Plot": "After a powerful businessman has her baby forcefully aborted, Kaavya Krishna uses her body as a sexual weapon to destroy his empire, brick by brick.",
        "Language": "Hindi",
        "Country": "India",
        "Awards": "1 win total",
        "Poster": "https://m.media-amazon.com/images/M/MV5BOTY1ZWRkZjItZDk4Yy00NjUzLWE2ZjQtNDNlY2E0Yzk1NjJlXkEyXkFqcGc@._V1_SX300.jpg",
        "Ratings": [
            {
                "Source": "Internet Movie Database",
                "Value": "5.3/10"
            }
        ],
        "Metascore": "N/A",
        "imdbRating": "5.3",
        "imdbVotes": "4,067",
        "imdbID": "tt2309987",
        "Type": "movie",
        "DVD": "N/A",
        "BoxOffice": "N/A",
        "Production": "N/A",
        "Website": "N/A",
        "Response": "True"
    }
]


// 1. Our Movie Data (Instead of copying & pasting HTML 20 times, we use a list)



// 2. A Function to create the HTML for a single movie card
function createHeroCardHTML(movie) {
    return `
            <div class="infoImage" style = "background-image:linear-gradient(to top, var(--bg-main) 5%, rgba(0,0,0,0)) ,linear-gradient(to right, rgba(0,0,0,0.5) 25%, rgba(0,0,0,0) 100%),url('${movie.poster}');">
                
                <div class="infoUnderImg">
                    <div class="badge">TVA RECOMMENDED</div>
                
                        <div style="color: var(--text-muted); font-size: 14px; margin-bottom: 10px;">
                            <span style="color: var(--accent);">★ ${movie.rating}</span> • ${movie.release} • ${movie.duration} • ${movie.genre}
                        </div>
            
                        <h1 class="hero-title">${movie.title}</h1>
                        <p class="hero-desc">${movie.plot}</p>
            
                        <div style="display: flex; gap: 12px;">
                            <button class="btn-play" onclick="handleCardClick('${movie.ID}')">▶ Play Now</button>
                            <button class="btn-info">+ My List</button>
                        </div>
                
                            
                    </div>
                </div>
                
            </div>
        `;
}



// 2. A Function to create the HTML for a single movie card
function createCardHTML(movie) {
    return `
            <div class="card-home" onclick="handleCardClick('${movie.imdbID}')">
                <div class="card-img-home" style = "background-image: url('${movie.Poster}'); background-size:cover;
        background-position:center;
        background-repeat:no-repeat;">
                    <!--<span style="background: rgba(0,0,0,0.6); color: #887D77; font-size: 11px; padding: 2px 6px; border-radius: 4px;">
                        ${movie.Genre}
                    </span>-->
                </div>
                <div class="card-title-home">${movie.Title}</div>
                <div class="card-year-home">${movie.Year}</div>
            </div>
        `;
}

function createResultCard(movie) {
    return `
        <div class="movie-card" onclick="handleCardClick('${movie.imdbID}')">
            <div class="card-poster">
                <div class="poster-placeholder">
                    <img src="${movie.Poster}" />
                </div>
                <div class="play-overlay">
                    <svg viewBox="0 0 24 24"><path d="M8 5v14l11-7z"/></svg>
                </div>
            </div>

            <div class="card-info">
                <h3 class="card-title">${movie.Title}</h3>
                <div class="card-meta">
                    <span>${movie.Year}</span>
                </div>
            </div>
        </div>
    `;
}

// 3. Grab the containers from our HTML
const trendingContainer = document.getElementById('trending-container');
const newContainer = document.getElementById('new-container');
const recommendedContainer = document.querySelector('.slides');
const heroContainer = document.querySelector('.hero');

recummended.forEach((element, index) => {
    const slide = document.createElement("div");
    slide.classList.add("slide");
    if (index === 0) {
        slide.classList.add("active"); // 👈 THIS
    }
    slide.innerHTML = createHeroCardHTML(element);
    recommendedContainer.appendChild(slide);

});

const slides = document.querySelectorAll(".slide");
let current = 0;
function showSlide(index) {
    slides[current].classList.remove("active");

    current = (index + slides.length) % slides.length;

    slides[current].classList.add("active");
}
setInterval(() => {
    showSlide(current + 1);
}, 6000);

function searchNopen(movInfo) {

    const s = reqOMDBid(movInfo);
    closeResults();
    openMoviePageDetails(s);
}

function openMoviePageDetails(parsed) {
    // const page = document.getElementsByClassName('Page')[0];
    const page = document.querySelector('.Page');
    // const iframe = document.getElementById("watchPageShit");


    page.classList.add("active");

    // function updateIframe() {
    //     const doc = iframe.contentDocument;
    //     if (!doc) return;

    document.getElementById("titleName").innerText = parsed.title;
    document.getElementById("summary").innerText = parsed.plot;
    document.getElementById("posterImg").src = parsed.poster;
    document.getElementById("director").innerText = parsed.director;
    document.getElementById("writer").innerText = parsed.writer;
    document.getElementById("released").innerText = parsed.released;
    document.getElementById("actors").innerText = parsed.actors;
    document.getElementById("runtime").innerText = parsed.runtime;
    document.getElementById("language").innerText = parsed.language;
    document.getElementById("rating").innerText = `★ ${parsed.imdbrating}/10`;
    document.getElementById("rated").innerText = parsed.rated;
    document.getElementById("genre").innerText = parsed.genre;
    document.getElementById("playbtn").onclick = () => openVideo(parsed.id);


    // }

    // // remove old handler to avoid stacking issues
    // iframe.onload = () => {
    //     requestAnimationFrame(updateIframe);
    // };

    // // if already loaded, run immediately
    // if (iframe.contentDocument?.readyState === "complete") {
    //     requestAnimationFrame(updateIframe);
    // }
}



// 4. Loop through our lists and insert the HTML into the page


// const tContainer = document.getElementById('t-container');
// recommended.forEach(movie => {
//     tContainer.innerHTML += createCardHTML(movie);
// });

const actionContainer = document.getElementById('action-container');
action.forEach(element => {
    actionContainer.innerHTML += createCardHTML(element);
});
const romanceContainer = document.getElementById('romance-container');
romance.forEach(element => {
    romanceContainer.innerHTML += createCardHTML(element);
});
const thrillerContainer = document.getElementById('thriller-container');
thriller.forEach(element => {
    thrillerContainer.innerHTML += createCardHTML(element);
});
const philosophicalContainer = document.getElementById('philosophical-container');
philosophical.forEach(element => {
    philosophicalContainer.innerHTML += createCardHTML(element);
});
const fantasyContainer = document.getElementById('fantasy-container');
fantasy.forEach(element => {
    fantasyContainer.innerHTML += createCardHTML(element);
});
const scifiContainer = document.getElementById('scifi-container');
scifi.forEach(element => {
    scifiContainer.innerHTML += createCardHTML(element);
});
const rRatedContainer = document.getElementById('rRated-container');
rRated.forEach(element => {
    rRatedContainer.innerHTML += createCardHTML(element);
});



// newMovies.forEach(movie => {
//     newContainer.innerHTML += createCardHTML(movie);
// });

// when the form is submitted loop through all the search results and put it in the fuckass grid
const el = document.querySelector(".row-wrapper");

console.log("scrollWidth:", el.scrollWidth);
console.log("clientWidth:", el.clientWidth);
async function putsearchresults(e) {
    e.preventDefault(); // stops page reload
    destroyResults();
    const qoery = document.getElementById("searchInput").value.trim();
    const data = await reqOMDBname(qoery);
    document.getElementById('valShit').value = qoery;


    if (!data.Search) {
        // document.getElementById("er").innerText = "No Results Found - Check for Spelling Errors, retard"
        console.log("No results found");
        return;
    }

    const page = document.getElementsByClassName('searchResult')[0];
    // const iframe = document.getElementById("resultPageShit");
    page.classList.add("active");


    data.Search.forEach(element => {
        document.getElementById("mov-grid").innerHTML += createResultCard(element);
        console.log(element);
    });
    document.getElementById("num").innerText = `(${Object.Search(data).lenght});`;

}

function changeSearchInput(e) {
    document.getElementById('searchInput').value = document.getElementById('valShit').value;
    putsearchresults(e);
}

// 5. Functions to handle the overlay
function openSearch(parsed) {
    document.getElementById('modal-title').innerText = parsed.title;
    document.getElementById('modal-desc').innerText = parsed.plot;
    document.getElementById('postershit').src = parsed.poster;
    document.getElementById('postershit').src = parsed.poster;
    // const videoFrame = document.getElementById('video-frame');
    // videoFrame.src = `https://streamimdb.me/embed/${parsed.id}/`;

    document.getElementById('search-overlay').style.display = 'flex';
}

function closeSearch() {
    // document.getElementById('search-overlay').style.display = 'none';
    document.getElementsByClassName('Page')[0].classList.remove("active");

}
function closeResults() {
    // document.getElementById('search-overlay').style.display = 'none';
    document.getElementsByClassName('searchResult')[0].classList.remove("active");
    destroyResults();


}

function destroyResults() {
    // const iframe = document.getElementById("resultPageShit");

    const tryClear = () => {
        // const doc = iframe.contentDocument;
        const grid = document.getElementById("mov-grid");

        if (grid) grid.innerHTML = "";
    };

    // try immediately
    tryClear();

    // fallback if iframe still loading
    // iframe.addEventListener("load", tryClear, { once: true });
}

async function reqOMDBname(movieName) {
    const url = `http://www.omdbapi.com/?apikey=728bf48b&s=${movieName}&plot=full&type=movie`;
    const response = await fetch(url)
    const data = await response.json();
    console.log(data);
    console.log(data['Search'][0]);
    console.log(data['Search'][1]);
    console.log(data['Search'][2]);
    // console.log(data);
    return data;

}

async function reqOMDBid(movieID) {
    const url = `http://www.omdbapi.com/?apikey=728bf48b&i=${movieID}&plot=full`;
    // const url = 'http://www.omdbapi.com/?apikey=728bf48b&i=tt0364569';
    const response = await fetch(url)
    const data = await response.json();
    return data;
    // console.log(data);

}

function parseMovie(data) {
    return {
        title: data.Title,
        year: data.Year,
        plot: data.Plot,
        genre: data.Genre,
        imdbrating: data.imdbRating,
        poster: data.Poster,
        id: data.imdbID,
        director: data.Director,
        writer: data.Writer,
        actors: data.Actors,
        runtime: data.Runtime,
        language: data.Language,
        country: data.Country,
        awards: data.Awards,
        boxOffice: data.BoxOffice,
        production: data.Production,
        released: data.Released,
        runtime: data.Runtime,
        rated: data.Rated,


    };
}

async function handleCardClick(id) {
    const rawData = await reqOMDBid(id);   // wait for API
    const parsedData = parseMovie(rawData); // process it
    // openSearch(parsedData); // now pass correct data
    openMoviePageDetails(parsedData);

}

function openVideo(movieid) {

    const videoFrame = document.getElementById('video-frame');
    videoFrame.src = `https://streamimdb.me/embed/${movieid}/`;

    // document.getElementById('search-overlay').style.display = 'flex';
    document.getElementById('video-overlay').style.display = 'flex';
}

function closeVideo() {
    const videoFrame = document.getElementById('video-frame');
    videoFrame.src = "";
    document.getElementById('video-overlay').style.display = 'none';
    document.getElementById('search-overlay').style.display = 'none';
}

async function handleSearch(e) {
    e.preventDefault(); // stops page reload

    const query = document.getElementById("searchInput").value.trim();
    const rawData = await reqOMDBname(query);   // ✅ wait for API
    const parsedData = parseMovie(rawData);
    openSearch(parsedData);
    console.log(query);

}
