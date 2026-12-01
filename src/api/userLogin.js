import { auth, signInWithEmailAndPassword } from "@/firebaseConfig";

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
    console.log("error userLogIn:", error.message, error.code);
    throw error;
  }
};

export default userLogIn;
