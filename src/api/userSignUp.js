import { auth, createUserWithEmailAndPassword } from "@/firebaseConfig";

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
    console.log("error userSignUp:", error.message, error.code);
    throw error;
  }
};

export default userSignUp;
