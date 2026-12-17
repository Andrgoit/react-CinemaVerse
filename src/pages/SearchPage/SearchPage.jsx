import { useEffect, useState, useRef } from "react";
import { useSearchParams } from "react-router-dom";
import { useTranslation } from "react-i18next";

import {
  BreadcrumbNavigation,
  MoviesList,
  PaginationComponent,
  SearchBlock,
} from "@/components";

import { getMovieByQuery, getMovieGenres } from "@/api";

export default function SearchPage() {
  const [movies, setMovies] = useState([]);
  const [genres, setGenres] = useState([]);

  const [searchParams, setSearchParams] = useSearchParams();
  const query = searchParams.get("query") || "";
  const page = Number(searchParams.get("page") || 1);
  const { total_pages } = movies;
  const listRef = useRef(null);

  const { i18n } = useTranslation();
  const lang = i18n.language;

  const pageChanger = (page) => {
    setSearchParams((prev) => {
      const params = new URLSearchParams(prev);
      params.set("page", page);
      return params;
    });
  };

  const inputHandler = (value) => {
    setSearchParams({ query: value, page: 1 });
  };

  useEffect(() => {
    listRef.current?.scrollIntoView({
      behavior: "smooth",
      block: "start",
    });
  }, [page]);

  useEffect(() => {
    fetchMovieGenres(lang);
  }, [lang]);

  useEffect(() => {
    if (query.length > 0) {
      fetchMovieByQuery(query, page, lang);
    }
  }, [query, page, lang]);

  const fetchMovieGenres = async (lang) => {
    try {
      const { data } = await getMovieGenres(lang);
      setGenres(data.genres);
    } catch (error) {
      setGenres([]);
      console.log("error", error.message);
    }
  };

  const fetchMovieByQuery = async (query, page, lang) => {
    try {
      const { data } = await getMovieByQuery(query, page, lang);
      setMovies(data);
    } catch (error) {
      setMovies([]);
      console.log("error", error.message);
    }
  };

  return (
    <section>
      <div className="container flex flex-col gap-8" ref={listRef}>
        <SearchBlock query={query} onchange={inputHandler} />
        <BreadcrumbNavigation />
        <MoviesList movies={movies.results} genres={genres} />
        <PaginationComponent
          page={page}
          total_pages={total_pages}
          pageChanger={pageChanger}
        />
      </div>
    </section>
  );
}
