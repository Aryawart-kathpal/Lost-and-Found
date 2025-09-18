import { toast } from "react-toastify";
import { customFetch } from "../utils"
import { redirect } from "react-router-dom";
import { logoutUser } from "../features/userSlice";

export const loader = (store)=> async()=>{
    try {
        const response = await customFetch.delete('/auth/logout');
        store.dispatch(logoutUser());
        // toast.success(response.data.msg); already toast is there in slice
        return redirect('/');
    } catch (error) {
        const errorMessage = error?.response?.data?.msg;
        toast.error(errorMessage);
        return redirect ('/');
    }

}

const Logout = () => {
  return (
    <div>Logout</div>
  )
}
export default Logout