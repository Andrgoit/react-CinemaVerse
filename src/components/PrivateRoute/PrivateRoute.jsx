import { Outlet, Navigate } from "react-router-dom";
import { useSelector } from "react-redux";
import { Loader } from "@/components";

export default function PrivateRoute() {
  const isLogined = useSelector((state) => state.user.user.uid);
  const isInitialized = useSelector((state) => state.user.isInitialized);

  if (!isInitialized) {
    return <Loader />;
  }

  if (!isLogined) {
    return <Navigate to="/" />;
  }

  return <Outlet />;
}
