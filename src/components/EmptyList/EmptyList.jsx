import img320 from "@/assets/img/noMovies_320.webp";
import img640 from "@/assets/img/noMovies_640.webp";
import img768 from "@/assets/img/noMovies_768.webp";

import styles from "./EmptyList.module.css";

export default function EmptyList() {
  return (
    <div className="container">
      <div className={styles.imageContainer}>
        <picture>
          <source media="(min-width: 640px)" srcSet={img640} />
          <source media="(min-width: 768px)" srcSet={img768} />
          <img
            src={img320}
            alt="Page not found"
            width="320px"
            height="320px"
            loading="lazy"
          />
        </picture>
      </div>
    </div>
  );
}
