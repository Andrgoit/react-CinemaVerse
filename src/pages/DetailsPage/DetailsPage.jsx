import { useState, useEffect } from "react";
import { useParams } from "react-router-dom";
import { useTranslation } from "react-i18next";
import { toast } from "react-toastify";

import {
  getMovieById,
  getMovieCast,
  getMovieReviews,
  getMovieTrailers,
  getMovieGenres,
  getSimilarMovies,
} from "@/api";

import {
  Section,
  MovieDetails,
  SwiperComponent,
  CaseSwiperComponent,
  OverviewsSwiperComponent,
  TrailersSwiperComponent,
  BreadcrumbNavigation,
} from "@/components";

export default function DetailsPage() {
  const [movieDitails, setMovieDitails] = useState(null);
  const [movieCast, setMovieCast] = useState([]);
  const [movieTrailers, setMovieTrailers] = useState([]);
  const [movieReviews, setMovieReviews] = useState([]);
  const [similarMovies, setSimilarMovies] = useState([]);
  const [genres, setGenres] = useState([]);
  const { t, i18n } = useTranslation();

  const { movie_id } = useParams();
  const lang = i18n.language;
  const page = 1;

  const fetchMovieDitails = async (movie_id, lang) => {
    try {
      const { data } = await getMovieById(movie_id, lang);
      setMovieDitails(data);
    } catch (error) {
      toast.error("Movie Ditails failed");
      console.log("error fetchMovieDitails:", error.message);
      setMovieDitails(null);
    }
  };

  const fetchMovieCast = async (movie_id, lang) => {
    try {
      const { data } = await getMovieCast(movie_id, lang);
      setMovieCast(data.cast.slice(0, 10));
    } catch (error) {
      console.log("error fetchMovieCast:", error.message);
      setMovieCast([]);
    }
  };

  const fetchMovieReviews = async (movie_id, lang, page) => {
    try {
      const { data } = await getMovieReviews(movie_id, lang, page);
      setMovieReviews(data.results);
    } catch (error) {
      console.log("error fetchMovieReviews:", error.message);
      setMovieReviews([]);
    }
  };

  const fetchMovieTrailers = async (movie_id, lang) => {
    try {
      const { data } = await getMovieTrailers(movie_id, lang);
      setMovieTrailers(data.results.slice(0, 10));
    } catch (error) {
      console.log("error fetchMovieTrailers:", error.message);
      setMovieTrailers([]);
    }
  };

  const fetchSimilarMovies = async (movie_id, lang, page) => {
    try {
      const { data } = await getSimilarMovies(movie_id, lang, page);
      setSimilarMovies(data.results);
    } catch (error) {
      console.log("error fetchSimilarMovies:", error.message);
      setSimilarMovies([]);
    }
  };

  const fetchMovieGenres = async (lang) => {
    try {
      const { data } = await getMovieGenres(lang);
      setGenres(data.genres);
    } catch (error) {
      console.log("error fetchMovieGenres:", error.message);
      setGenres([]);
    }
  };

  useEffect(() => {
    fetchMovieDitails(movie_id, lang);
    fetchMovieCast(movie_id, lang);
    fetchMovieReviews(movie_id, lang, page);
    fetchMovieTrailers(movie_id, lang);
    fetchSimilarMovies(movie_id, lang, page);
    fetchMovieGenres(lang);
  }, [lang, movie_id]);

  return (
    <div className="container flex flex-col gap-8">
      <BreadcrumbNavigation />
      {movieDitails && <MovieDetails movieDitails={movieDitails} />}
      {movieTrailers.length > 0 && (
        <Section title={t("section.title.trailers")}>
          <TrailersSwiperComponent movieTrailers={movieTrailers} />
        </Section>
      )}
      {movieReviews.length > 0 && (
        <Section title={t("section.title.reviews")}>
          <OverviewsSwiperComponent movieReviews={movieReviews} />
        </Section>
      )}

      {movieCast.length > 0 && (
        <Section title="Top Cast">
          <CaseSwiperComponent movieCast={movieCast} />
        </Section>
      )}
      {similarMovies.length > 0 && (
        <Section
          title={t("section.title.similar")}
          link={`/movie/${movie_id}/similar?page=1`}
        >
          <SwiperComponent movies={similarMovies} genres={genres} />
        </Section>
      )}
    </div>
  );
}
