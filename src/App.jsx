import { useEffect } from "react";
import { useDispatch } from "react-redux";
import { auth, onAuthStateChanged } from "@/firebaseConfig";
import { Route, Routes } from "react-router-dom";
import { lazy, Suspense } from "react";
import { ToastContainer, Bounce, toast } from "react-toastify";
import { logIn, logOut, userInitialization } from "@/redux/userSlice";
import { loadWatchList } from "@/redux/watchlistSlice";
import { loadFavoriteList } from "@/redux/favoriteSlice";

const HomePage = lazy(() => import("@/pages/HomePage/HomePage"));
const ListPage = lazy(() => import("@/pages/ListPage/ListPage"));
const SearchPage = lazy(() => import("@/pages/SearchPage/SearchPage"));
const DetailsPage = lazy(() => import("@/pages/DetailsPage/DetailsPage"));
const LibraryPage = lazy(() => import("@/pages/LibraryPage/LibraryPage"));
const NotFoundPage = lazy(() => import("@/pages/NotFoundPage/NotFoundPage"));
const Layout = lazy(() => import("@/components/Layout/Layout"));

import { PrivateRoute, Loader } from "@/components";

import { getFavoriteListFromDB, getWatchListFromDB } from "@/api";

function App() {
  const dispatch = useDispatch();

  useEffect(() => {
    onAuthStateChanged(auth, async (user) => {
      dispatch(userInitialization(false));
      if (user) {
        const { email, accessToken, uid, displayName } = user;
        await getMoviesFromDB(uid);
        dispatch(logIn({ email, accessToken, uid, displayName }));
      } else {
        dispatch(logOut());
      }
      dispatch(userInitialization(true));
    });
  }, [dispatch]);

  const getMoviesFromDB = async (uid) => {
    try {
      const favoritList = await getFavoriteListFromDB(uid);
      if (favoritList) {
        dispatch(loadFavoriteList(favoritList));
      }
    } catch (error) {
      toast.error("Failed to load favorite list");
      console.log("error getMoviesFromDB:", error.message, error.code);
    }
    try {
      const watchList = await getWatchListFromDB(uid);
      if (watchList) {
        dispatch(loadWatchList(watchList));
      }
    } catch (error) {
      toast.error("Failed to load watchlist");
      console.log("error getMoviesFromDB:", error.message, error.code);
    }
  };

  return (
    <Suspense fallback={<Loader />}>
      <Routes>
        <Route path="/" element={<Layout />}>
          <Route index element={<HomePage />} />
          <Route path="/:category" element={<ListPage />} />
          <Route path="/search" element={<SearchPage />} />
          <Route element={<PrivateRoute />}>
            <Route path="/library" element={<LibraryPage />} />
          </Route>
          <Route path="/movie/:movie_id" element={<DetailsPage />} />
          <Route path="/movie/:movie_id/similar" element={<ListPage />} />
          <Route path="*" element={<NotFoundPage />} />
        </Route>
      </Routes>
      <ToastContainer
        position="top-center"
        autoClose={3000}
        hideProgressBar
        newestOnTop={false}
        closeOnClick
        rtl={false}
        pauseOnFocusLoss
        draggable
        pauseOnHover
        theme="colored"
        transition={Bounce}
      />
    </Suspense>
  );
}

export default App;
