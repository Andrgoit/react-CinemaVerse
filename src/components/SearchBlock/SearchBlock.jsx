import { useState, useEffect } from "react";
import { useTranslation } from "react-i18next";
import { IoSearch } from "react-icons/io5";
import styles from "./SearchBlock.module.css";

export default function SearchBlock({ onchange, query }) {
  const [q, setQ] = useState();
  const { t } = useTranslation();

  const submitHandler = (e) => {
    e.preventDefault();
    const query = q.trim();

    if (!query) return;

    onchange(query);
    setQ("");
  };

  useEffect(() => {
    setQ(query || "");
  }, [query]);

  return (
    <div className={styles.wrapper}>
      <div className="container flex justify-center">
        <div className={styles.inputWrapper}>
          <span>
            <IoSearch size={22} color={`var(--color-text)`} />
          </span>
          <form onSubmit={submitHandler} className="w-full">
            <input
              type="text"
              value={q}
              className={styles.input}
              placeholder={t("searchPlaceholder")}
              onChange={(e) => setQ(e.target.value)}
            />
          </form>
        </div>
      </div>
    </div>
  );
}
