import { getDatabase, ref, set } from "firebase/database";

const addToWatchlist = async (uid, movie) => {
  const db = getDatabase();

  try {
    await set(
      ref(db, `cinemaverse/v1/users/${uid}/watchList/${movie.id}`),
      movie,
    );

    return {
      status: "OK",
      movie,
    };
  } catch (error) {
    console.log("error addToWatchlist:", error);
    throw error;
  }
};

export default addToWatchlist;
