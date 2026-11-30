import { getAuth, updateProfile } from "firebase/auth";
const auth = getAuth();

const updateUserInfo = async (displayName) => {
  try {
    await updateProfile(auth.currentUser, { displayName });
    return {
      status: "OK",
    };
  } catch (error) {
    console.log("error updateUserInfo:", error);
    throw error;
  }
};

export default updateUserInfo;
