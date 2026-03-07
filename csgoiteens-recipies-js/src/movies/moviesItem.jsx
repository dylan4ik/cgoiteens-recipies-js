import PropTypes from "prop-types";
export default function MoviesItem({
    title,
    duration,
    rating,
    year,
    genre,
    poster

}) {
    return(
        <li>
           <h2>[title]</h2>
           <img src={poster} alt="poster" />
           <p>Duraion: {duration}</p>
           <p>Rating: {rating}</p>
           <p>Year: {year}</p>
           <p>Genre: {genre}</p>
        </li>
    )
}