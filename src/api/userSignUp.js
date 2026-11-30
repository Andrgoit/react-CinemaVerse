import { auth, createUserWithEmailAndPassword } from "@/firebaseConfig";
import { toast } from "react-toastify";

const userSignUp = async (email, password) => {
  try {
    const userCredential = await createUserWithEmailAndPassword(
      auth,
      email,
      password,
    );
    const user = userCredential.user;
    return user;
  } catch (error) {
    toast.error(error.message);
    console.log("error userSignUp:", error.message, error.code);
    throw error;
  }
};

export default userSignUp;
