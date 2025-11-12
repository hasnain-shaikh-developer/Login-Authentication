// src/redux/reducers/authReducer.js
import {
  LOGIN_SUCCESS,
  LOGIN_FAILURE,
  LOGOUT,
  REGISTER_SUCCESS,
  REGISTER_FAILURE
} from "../action/authAction";

const initialState = {
  isAuthenticated: false,
  error: null,
};

const authReducer = (state = initialState, action) => {
  switch (action.type) {
    case LOGIN_SUCCESS:
    case REGISTER_SUCCESS:
      return { ...state, isAuthenticated: true, error: null };
    case LOGIN_FAILURE:
    case REGISTER_FAILURE:
      return { ...state, isAuthenticated: false, error: action.payload };
    case LOGOUT:
      return { ...state, isAuthenticated: false, error: null };
    default:
      return state;
  }
};

export default authReducer;
