import { Navigate } from "react-router";
import { useTracker } from "../context/TrackerContext";

export function ProtectedRoute({children}){
    const state = useTracker();
    const currUser = state.currUser;
    if(!currUser.username){
        return <Navigate to='/' replace/>
    }
    return children
}

export default ProtectedRoute