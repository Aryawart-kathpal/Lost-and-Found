import {RouterProvider,createBrowserRouter}  from "react-router-dom";
import { HomeLayout,Error, Landing, Login, Register,VerifyEmail,ResetPassword,About,Items,Contact, Profile, SingleItem,Logout,Google,Messages} from "./pages";
import { ErrorElement,ProfileItems,Resolved } from "./components";

//loaders
import { loader as verifyEmailLoader } from "./pages/VerifyEmail";
import { loader as resetPasswordLoader } from "./pages/ResetPassword";
import {loader as landingLoader} from "./pages/Landing";
import { loader as singleItemLoader } from "./pages/SingleItem";
import { loader as itemsLoader } from "./pages/Items";
import {loader as profileLoader} from "./pages/Profile";
import { loader as resolvedLoader } from "./components/Resolved";
import {loader as logoutLoader} from "./pages/Logout";
import {loader as googleLoader} from "./pages/Google";
import { loader as messagesLoader } from "./pages/Messages";

//actions
import {action as loginAction} from "./pages/Login";
import {action as registerAction} from "./pages/Register";
import { action as resetPasswordAction } from "./pages/ResetPassword";
import { action as profileAction } from "./components/ProfileCard";

import { store } from "./store";

const router = createBrowserRouter([
  {
    path:'/',
    element:<HomeLayout/>,
    errorElement:<Error/>,
    children:[
      {
        index:true,
        element:<Landing/>,
        errorElement: <ErrorElement/>,
        loader:landingLoader,
      },
      {
        path:'/about',
        element:<About/>,
        errorElement:<ErrorElement/>,
      },
      {
        path:'/items',
        element:<Items/>,
        errorElement:<ErrorElement/>,
        loader:itemsLoader,
      },
      {
        path:'/contact',
        element:<Contact/>,
        errorElement:<ErrorElement/>, 
      },
      {
        path:'/items/:id',
        element:<SingleItem/>,
        loader:singleItemLoader,
        errorElement:<ErrorElement/>
      },
    ]
  },
  {
    path:'/login',
    element:<Login/>,
    errorElement:<Error/>,
    action:loginAction(store),
  },
  {
    path:'/logout',
    element:<Logout/>,
    loader:logoutLoader(store),
  },
  {
    path:'register',
    element:<Register/>,
    errorElement:<Error/>,
    action:registerAction,
  },
  {
    path:'/reset-password',
    element:<ResetPassword/>,
    errorElement:<Error/>,
    loader:resetPasswordLoader,
    action:resetPasswordAction,
  },
  {
    path:'verify-email',
    element:<VerifyEmail/>,
    errorElement:<Error/>,
    loader:verifyEmailLoader,
  },
  {
    path : '/profile',
    element : <Profile/>,
    errorElement:<Error/>,
    loader:profileLoader(store),
    children:[
      {
        index:true,
        element:<Resolved/>,
        errorElement:<ErrorElement/>,
        loader:resolvedLoader(store),
      },
      {
        path:'/profile/items',
        element:<ProfileItems/>,
        errorElement:<ErrorElement/>,
        loader:profileLoader(store),
        action:profileAction,
      },
    ]
  },
  {
    path:'/google',
    element:<Google/>,
    loader:googleLoader(store),
  },
  {
    path:'/messages',
    element:<Messages/>,
    loader : messagesLoader,
  }
]);

function App() {
  return(
    <>
      <RouterProvider router={router}/>
    </>
  )
}

export default App
