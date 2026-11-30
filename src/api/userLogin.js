import { auth, signInWithEmailAndPassword } from "@/firebaseConfig";
import { toast } from "react-toastify";

const userLogIn = async (email, password) => {
  try {
    const userCredential = await signInWithEmailAndPassword(
      auth,
      email,
      password,
    );
    const user = userCredential.user;

    return user;
  } catch (error) {
    toast.error("Login or password incorrect");
    console.log("error userLogIn:", error.message, error.code);
    throw error;
  }
};

export default userLogIn;
