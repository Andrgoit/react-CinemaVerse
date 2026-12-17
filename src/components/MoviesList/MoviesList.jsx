import { Link } from "react-router-dom";
import { EmptyList } from "@/components";

import noPoster from "@/assets/img/noPhoto.svg";
import imgSizes from "@/data/imgSizes";
import contentBaseURL from "@/data/baseURLs";
import styles from "./MoviesList.module.css";

export default function MoviesList({ movies = [], genres = [] }) {
  const imageBaseURL = contentBaseURL.posterImg;
  const posterSize = imgSizes.posterSizes.w342;

  const elements = movies.map((movie) => {
    const { id, poster_path, title, genre_ids = [] } = movie;

    // ------------------------------------
    const normalizedGenres = genres
      .map((genre) => (genre_ids.includes(genre.id) ? genre.name : null))
      .filter(Boolean);

    const genreElement = normalizedGenres.map((name) => (
      <span key={name} className={styles.genres}>
        {name}
      </span>
    ));
    // ------------------------------------

    return (
      <li className={styles.card} key={id}>
        <Link to={`/movie/${id}`} className={styles.link}>
          <div className={styles.cardImageWrapper}>
            <img
              src={
                poster_path
                  ? `${imageBaseURL}${posterSize}${poster_path}`
                  : noPoster
              }
              alt={`${title} poster image`}
              className={styles.cardImage}
              loading="lazy"
            />
          </div>
          <div className={styles.cardFooter}>
            <h3 className={styles.cardTitle}>{title}</h3>
            <div className={styles.genresWrapper}>{genreElement}</div>
          </div>
        </Link>
      </li>
    );
  });

  return movies.length === 0 ? (
    <EmptyList />
  ) : (
    <ul className={styles.cardList}>{elements}</ul>
  );
}
