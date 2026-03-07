import MoviesItem from "./moviesItem";
export default function movies({items}){
    return(
    <ul>
        {items.map((item) => (
            <MoviesItem
                key={item.id}
                title={item.title}
                duration={item.duration}
                rating={item.rating}
                year={item.year}
                genre={item.genre}
                poster={item.poster}
                />
        
        ))}
    </ul>
) }