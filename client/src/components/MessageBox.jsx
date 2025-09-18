import { useEffect, useRef, useState } from "react";
import { IoMdSend } from "react-icons/io";
import { useLoaderData } from "react-router-dom";
import { toast } from "react-toastify";
import { IoIosArrowBack } from "react-icons/io";
import io from "socket.io-client";
import { useSelector } from "react-redux";

const socket = io(import.meta.env.VITE_BACKEND_URL || "http://localhost:5000");

const MessageBox = ({ currUserId, name, profileImage, isOpen, setIsOpen }) => {
    const otherUserId = useSelector((state) => state.userState.user.userId);
    const [messages, setMessages] = useState([]);
    const roomId = [currUserId, otherUserId].sort().join('-');

    const messagesEndRef= useRef(null);

    useEffect(() => {
        socket.emit('joinRoom', roomId);

        socket.on('receiveMessage', ({ userId, message }) => {
            setMessages((prevMessages) => [...prevMessages, { message, status: userId === currUserId ? 'receive' : 'send', time: new Date(Date.now()) }]);
        });

        return () => {
            socket.emit('leaveRoom', roomId);
            setMessages([]);
            socket.off('receiveMessage');
        };
    }, [currUserId, roomId]);

    useEffect(()=>{
        if(messagesEndRef.current){
            messagesEndRef.current.scrollIntoView();
        }
    },[messages])


    const { user } = useLoaderData();
    const { profileImage: myProfileImage } = user;

    const handleSendMessage = (e) => {
        e.preventDefault();
        const fileInput = document.querySelector('input[name="msg"]');

        const message = fileInput.value;
        if (!message) {
            toast.error("Message can't be empty!!");
            return;
        }

        socket.emit('sendMessage', { roomId, userId: otherUserId, message });
        fileInput.value = '';
    };

    return (
        <div className={`pt-2 flex flex-col justify-center items-center h-full ${!isOpen && 'hidden lg:flex'}`}>
            <div className="flex items-center justify-start gap-4 bg-base-100 rounded-lg p-2 w-full pl-8">
                <button className="btn btn-ghost ml-[-2rem]" onClick={() => setIsOpen(false)}>
                    <IoIosArrowBack className="text-xl" />
                </button>
                <img src={profileImage} alt={name} className="w-12 h-12 rounded-full" />
                <p className="text-2xl font-medium capitalize">{name}</p>
            </div>

            <div className="mt-2 flex flex-col items-start justify-end w-full rounded-lg p-2 h-[70vh] bg-base-100 lg:h-[60vh]">
                <div className="w-full overflow-y-auto">
                    {messages.map((msg, index) => {
                        const { message, status, time } = msg;
                        return status === 'receive' ? (
                            <div className="chat chat-start" key={index}>
                                <div className="chat-image avatar">
                                    <div className="w-10 rounded-full">
                                        <img alt="Profile pic" src={profileImage} />
                                    </div>
                                </div>
                                <div className="chat-header">{name}</div>
                                <div className="chat-bubble">{message}</div>
                            </div>
                        ) : (
                            <div className="chat chat-end items-end w-full" key={index}>
                                <div className="chat-image avatar">
                                    <div className="w-10 rounded-full">
                                        <img alt="Profile pic" src={myProfileImage} />
                                    </div>
                                </div>
                                <div className="chat-header">You</div>
                                <div className="chat-bubble">{message}</div>
                            </div>
                        );
                    })}
                    <div ref={messagesEndRef} />
                </div>

            </div>

            <div className="w-full mt-4 p-4 bg-base-100 rounded-lg">
                <label className="input input-bordered w-full flex items-center justify-between gap-2">
                    <input type="text" name="msg" placeholder="Type Message" className="input-md w-full" autoComplete="off"/>
                    <button type="submit" className="btn-rounded btn btn-ghost btn-md" onClick={handleSendMessage}>
                        <IoMdSend className="text-xl" />
                    </button>
                </label>
            </div>
        </div>
    );
};

export default MessageBox;

// import { useEffect,useState } from "react";
// import { IoMdSend } from "react-icons/io";
// import { customFetch } from "../utils";
// import { useLoaderData } from "react-router-dom";
// import { toast } from "react-toastify";
// import { IoIosArrowBack } from "react-icons/io";
// import io from "socket.io-client";
// import { useSelector } from "react-redux";

// const socket = io("http://localhost:5000");

// const MessageBox = ({currUserId,name,profileImage,isOpen,setIsOpen}) => {
//     // console.log(currUserId);
//     if(!currUserId){
//         return null;
//     }

//     const otherUserId = useSelector((state)=>state.userState.user.userId);
//     console.log(otherUserId);

//     const [messages,setMessages] = useState([]);
//     const roomId = [currUserId,otherUserId].sort().join('-'); // unique room id's

//     useEffect(()=>{
//         socket.emit('joinRoom',roomId);

//         socket.on('receiveMessage',({userId,message})=>{
//             setMessages((prevMessages)=> [...prevMessages,{message,status:userId===currUserId?'receive':'send',time:new Date(Date.now())}]);
//         });

//         return ()=>{
//             socket.emit('leaveRoom',roomId);
//             setMessages([]);
//             socket.off('receiveMessage');
//         }
//     },[currUserId]);

//     const {user} = useLoaderData();
//     const {profileImage : myProfileImage} = user;

//     const handleSendMessage = (e) =>{
//         e.preventDefault();
//         const fileInput = document.querySelector('input[name="msg"]');

//         const message = fileInput.value;
//         if (!message) {
//             toast.error("Message can't be empty!!");
//             return;
//         }

//         socket.emit('sendMessage',{roomId,userId:otherUserId,message});
//         // setMessages((prevMessages)=>[...prevMessages,{message,status:'send'}]);
//         fileInput.value='';
//     }

//   return (
//     <div className={`pt-2 flex flex-col justify-center items-center h-full ${!isOpen && 'hidden lg:flex'}`}>
//         {/* Saamne vala banda */}
//         <div className="flex items-center justify-start gap-4 bg-base-100 rounded-lg p-2 w-full pl-8">
//             <button className="btn btn-ghost ml-[-2rem]" onClick={()=>setIsOpen(false)}>
//                 <IoIosArrowBack className="text-xl"/>
//             </button>
//             <img src={profileImage} alt={name} className="w-12 h-12 rounded-full"/>
//             <p className="text-2xl font-medium capitalize">{name}</p>
//         </div>

//         <div className="mt-2 flex flex-col items-start justify-end w-full bg-base-100 rounded-lg p-2 h-full overflow-y-auto">
            
//             <div className="w-full">
//                 {messages.map((msg)=>{
//                     const {message,status,time} = msg;
                    
//                     if(status === 'receive'){
//                         return(
//                             <div className="chat chat-start" key={msg._id}>
//                                 <div className="chat-image avatar">
//                                     <div className="w-10 rounded-full">
//                                     <img
//                                         alt="Tailwind CSS chat bubble component"
//                                         src={profileImage} />
//                                     </div>
//                                 </div>
//                                 <div className="chat-header">
//                                     {name}
//                                 </div>
//                                 <div className="chat-bubble">{message}</div>
//                             </div> 
//                         )
//                     }
//                     else if(status === 'send'){
//                         return(
//                             <div className="chat chat-end items-end w-full" key={msg._id}>
//                                 <div className="chat-image avatar">
//                                     <div className="w-10 rounded-full">
//                                     <img
//                                         alt="Profile pic"
//                                         src={myProfileImage} />
//                                     </div>
//                                 </div>
//                                 <div className="chat-header">
//                                     You
//                                 </div>
//                                 <div className="chat-bubble">{message}</div>
//                             </div>
//                         )
//                     }

//                 })}
//             </div>

//             <label className="input input-bordered w-full flex items-center justify-between gap-2">
//                 <input type="text" name="msg" placeholder="Type Message" className=" input-md "/>
//                 <button type="submit" className="btn-rounded btn btn-ghost btn-md" onClick={handleSendMessage}>
//                     <IoMdSend className="text-xl"/>
//                 </button>
//             </label>
                
//         </div>

//     </div>
//   )
// }
// export default MessageBox;

//  // useEffect(() => {
//     //     const fetchMessages = async () => {
//     //         const toastId = toast.loading('Fetching messages...');
//     //         try {
//     //             const response = await customFetch.post('/messages/getMessages', {
//     //                 userId: currUserId
//     //             });
//     //             // console.log(response.data.messages);
//     //             toast.update(toastId,{render:'Messages fetched successfully!!',autoClose:2000,isLoading:false,type:'success'});
//     //             setMessages(response.data.messages.messages);
//     //         } catch (error) {
//     //             const errorMessage = error.response.data.msg;
//     //             toast.update(toastId,{render:errorMessage,autoClose:2000,isLoading:false,type:'error'});
//     //         }
//     //     };
//     //     fetchMessages();
//     // }, [currUserId,isOpen]);

// // const handleSendMessage =async(e)=>{
//     //     e.preventDefault();
//     //     const fileInput = document.querySelector('input[name="msg"]');

//     //     const message = fileInput.value;
//     //     const toastId = toast.loading('Sending message...');
//     //     try {
//     //         const response = await customFetch.post('/messages/send',{
//     //             userId : currUserId,
//     //             message
//     //         });

//     //         toast.update(toastId,{render:response.data.msg,autoClose:2000,isLoading:false,type:'success'});
            
//     //     } catch (error) {
//     //         const errorMessage = error?.response?.data?.msg;
//     //         toast.update(toastId,{render : errorMessage,autoClose:1000,isLoading:false,type:'error'});
//     //     }

//     //     return;
//     // }