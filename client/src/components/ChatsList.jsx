import { FaSearch } from "react-icons/fa"
import { useLoaderData } from "react-router-dom"
import { IoIosArrowBack } from "react-icons/io";
import { Link } from "react-router-dom";

const ChatsList = ({setCurrUserId,setName,setProfileImage,isOpen,setIsOpen}) => {

    const {user} = useLoaderData();
    const {friends} = user;

    const handleUserClick = (friend) =>{
        setCurrUserId(friend._id);
        setName(friend.name);
        setProfileImage(friend.profileImage);
        setIsOpen(true);
    }

  return (
    <div className={`pt-2 flex flex-col justify-center items-center h-full ${isOpen && 'hidden lg:flex'}`}>
        <div className="flex items-center justify-center gap-4 bg-base-100 rounded-lg p-2 w-full">
            <Link to='/' className="btn btn-ghost btn-sm justify-self-start"><IoIosArrowBack/></Link>
            <p className="text-2xl font-medium">Chat</p>
            <label className="input input-bordered flex items-center gap-2 max-w-sm">
                <input type="text" name="search" className="grow"/>
                <FaSearch/>
            </label>
        </div>

        {/* Onclick pe kuch data ke saath uss particular user ka data fetch kar de */}
        <div className="mt-2 flex flex-col items-start justify-start w-full bg-base-100 rounded-lg p-2 h-full overflow-y-auto">
            {friends.map((friend)=>{
                const {name,profileImage} = friend;
                return(
                    <div className="flex font-medium items-center gap-2 border-b border-b-base-300 h-14 w-full hover:bg-base-200 duration-300 hover:cursor-pointer " onClick={()=>handleUserClick(friend)} key={friend._id}>
                        <img src={profileImage} alt={name} className="w-12 h-12 rounded-full"/>
                        <p className="text-xl">{name}</p>
                    </div>
                )
            })}
        </div>

    </div>
  )
}
export default ChatsList