import { redirect } from "react-router-dom";
import { toast } from "react-toastify";
import { loginUser } from "../features/userSlice";


export const loader = (store)=> async({request})=>{
    const userString = new URL(request.url).searchParams.get('user');
    // console.log(userString);
    console.log(userString);
    if(!userString){
        toast.error('Something went wrong');
        return redirect('/login');
    }

    // const user = JSON.parse(decodeURIComponent(userString));

    const user = JSON.parse(userString);
    // console.log(user);
    console.log((user));
    store.dispatch(loginUser({user}));
    toast.success("Successfully Logged In");

    return redirect('/');
}

const Google = () => {
  return (
    <div>Google</div>
  )
}
export default Google