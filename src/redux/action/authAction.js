import { createUserWithEmailAndPassword, signInWithEmailAndPassword } from "firebase/auth";
import { collection, addDoc } from "firebase/firestore";
import { auth, db } from "../../firebase/firebaseConfig";

export const REGISTER_SUCCESS = "REGISTER_SUCCESS";
export const REGISTER_FAILURE = "REGISTER_FAILURE";
export const LOGIN_SUCCESS = "LOGIN_SUCCESS";
export const LOGIN_FAILURE = "LOGIN_FAILURE";
export const LOGOUT = "LOGOUT";

// Register action
export const register = ({ username, email, password, city, country }) => async (dispatch) => {
  try {
    const userCredential = await createUserWithEmailAndPassword(auth, email, password);
    const user = userCredential.user;

    // Save extra user data to Firestore
    await addDoc(collection(db, "users"), {
      uid: user.uid,
      username,
      email,
      city,
      country,
    });

    console.log("✅ User Registered:", {
      uid: user.uid,
      username,
      email,
      city,
      country,
    });

    dispatch({ type: REGISTER_SUCCESS });
  } catch (error) {
    console.error("❌ Registration Error:", error.message);
    dispatch({ type: REGISTER_FAILURE, payload: error.message });
  }
};

// Login action
export const login = (email, password) => async (dispatch) => {
  try {
    const userCredential = await signInWithEmailAndPassword(auth, email, password);
    const user = userCredential.user;

    console.log("✅ User Logged In:", {
      uid: user.uid,
      email: user.email,
    });

    dispatch({ type: LOGIN_SUCCESS });
  } catch (error) {
    console.error("❌ Login Error:", error.message);
    dispatch({ type: LOGIN_FAILURE, payload: error.message });
  }
};

// Logout action
export const logout = () => async (dispatch) => {
  try {
    await auth.signOut();
    console.log("🚪 User Logged Out");
    dispatch({ type: LOGOUT });
  } catch (error) {
    console.error("❌ Logout failed", error.message);
  }
};
