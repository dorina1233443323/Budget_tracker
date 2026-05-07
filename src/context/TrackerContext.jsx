/* eslint-disable react-refresh/only-export-components */
import { createContext, useContext, useEffect, useReducer } from "react";

const TrackerContext = createContext(null);
const TrackerDispatchContext = createContext(null);

function getStorageData(key, defVal){
  const data = localStorage.getItem(key);
  if(!data || data === 'undefined') return defVal;
  try{
    return JSON.parse(data)
  }catch{
    return defVal;
  }
}

const users = getStorageData("users", []);
const user = getStorageData("currUser", null);
const initialState = {
  allUsers: users,
  currUser: user || {
    username: "",
    transactions: [],
  },
};

function trackerReducer(state, action) {
  switch (action.type) {
    case "SET_USERNAME":{
      const existingUser = state.allUsers.find(user => user.username === action.username);
      if(existingUser) return {...state, currUser: existingUser};
      else{
        const newUser = { username: action.username, transactions: []}
        return {
          ...state,
          allUsers: [...state.allUsers, newUser],
          currUser: newUser,
        };
      }
    }
    case "ADD_TRANSACTION":{
      const updatedUser = {
          ...state.currUser,
          transactions: [...state.currUser.transactions, action.transaction],
        };
      const updatedUsers = state.allUsers.map(user => user.username === state.currUser.username ? updatedUser : user);
        return {
          ...state, allUsers: updatedUsers, currUser: updatedUser
        }
    }
    case 'EDIT_TRANSACTION':{
      const updatedUser = {...state.currUser, transactions: state.currUser.transactions.map(t => t.id === action.data.id ? action.data : t)}
      const updatedUsers = state.allUsers.map(user => user.username === state.currUser.username ? updatedUser : user);
      return {
          ...state, allUsers: updatedUsers, currUser: updatedUser
        }
    }
    case "DELETE_TRANSACTION":{
      const updatedUser = {
        ...state.currUser, transactions: state.currUser.transactions.filter(t => t.id !== action.id)
      }
      const updatedUsers = state.allUsers.map(user => user.username === state.currUser.username ? updatedUser : user);
      return {
          ...state, allUsers: updatedUsers, currUser: updatedUser
        }
    }
    case 'LOGOUT':
      return {...state, currUser: {username:'', transactions:[]}}
    default:
      return state;
  }
}

export function TrackerProvider({ children }) {
  const [state, dispatch] = useReducer(trackerReducer, initialState);

  useEffect(() => {
    localStorage.setItem("users", JSON.stringify(state.allUsers));
    localStorage.setItem("currUser", JSON.stringify(state.currUser));
  }, [state]);
  
  return (
    <TrackerContext value={state}>
      <TrackerDispatchContext value={dispatch}>
        {children}
      </TrackerDispatchContext>
    </TrackerContext>
  );
}

export function useTracker() {
  return useContext(TrackerContext);
}

export function useTrackerDispatch() {
  return useContext(TrackerDispatchContext);
}
