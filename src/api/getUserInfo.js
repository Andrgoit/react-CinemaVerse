import { auth, onAuthStateChanged } from "@/firebaseConfig";

const getUserInfo = async () => {
  try {
    const userCredential = await onAuthStateChanged(auth, async (user) => {
      if (user) {
        const token = user.getIdToken();
        return { uid: user.uid, token };
      } else {
        throw new Error("User isn't logined");
      }
    });

    console.log("Пользователь залогинен");

    return userCredential;
  } catch (error) {
    console.log("error getUserInfo:", error.message, error.code);
    throw error;
  }
};

export default getUserInfo;
