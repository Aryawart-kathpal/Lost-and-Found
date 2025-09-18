import { toast } from "react-toastify";
import { ChatsList,MessageBox } from "../components"
import { customFetch } from "../utils"
import { Link, redirect } from "react-router-dom";
import { useState } from "react";

export const loader = async()=>{

  const toastId = toast.loading('Fetching user details...');

  try {
    const response = await customFetch.get('/users/current');
    // console.log(response.data.user);

    toast.update(toastId,{render:'User details fetched!',type:'success',isLoading:false,autoClose:2000});

    return {user : response.data.user}
  } catch (error) {
      const errorMessage = error.response.data.msg;
      toast.update(toastId,{render:errorMessage,type:'error',isLoading:false,autoClose:2000});
      return redirect('/login');
  }
}

const Messages = () => {

  const [currUserId,setCurrUserId] = useState(null);
  const [name,setName] = useState(null);
  const [profileImage,setProfileImage] = useState(null);

  const [isOpen,setIsOpen] = useState(false);

  return (
    <>
      <div className="flex flex-col items-center justify-center">
        <div className="max-w-6xl bg-base-300 h-screen lg:h-[90vh] lg:mt-10 w-full p-8 rounded-md grid lg:grid-cols-2 gap-2">
            {/* Users List */}
                <ChatsList setCurrUserId={setCurrUserId} setName={setName} setProfileImage={setProfileImage} isOpen={isOpen} setIsOpen = {setIsOpen} />
            {/* Message box */}
                <MessageBox currUserId={currUserId} name={name} profileImage={profileImage} isOpen={isOpen} setIsOpen={setIsOpen}/>
        </div>
      </div>
    </>
  )
}
export default Messages