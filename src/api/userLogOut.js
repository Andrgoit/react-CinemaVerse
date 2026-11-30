import { auth, signOut } from "@/firebaseConfig";
import { toast } from "react-toastify";

const userLogOut = async () => {
  try {
    await signOut(auth);

    return {
      status: "OK",
    };
  } catch (error) {
    toast.error("LogOut error");
    console.log("error LogOut:", error.message, error.code);
    throw error;
  }
};

export default userLogOut;
