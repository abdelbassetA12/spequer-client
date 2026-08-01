import { BrowserRouter, Routes, Route } from "react-router-dom";
 
import { useAuth } from "./context/AuthContext";
import Auth from "./pages/Auth";
import Home from "./pages/Home";
 
import SellerLayout from "./layouts/SellerLayout";
 

 
import Navbar from './components/Navbar';

 

import Settings from "./pages/Settings";
import NotFound from "./pages/NotFound";

import { Toaster } from "react-hot-toast";

import Verified from "./pages/Verified";
import ForgotPassword from "./pages/ForgotPassword";
 
 
 




  
 
import LearnLanguages from "./pages/LearnLanguages";
import LessonsList from "./pages/LessonsList";
import EditLesson from "./pages/admin/EditLesson";
import AddLesson from "./pages/admin/AddLesson";


 



export default function App() {
   const { user } = useAuth();
  return (
    <BrowserRouter>
      {!user && <Navbar />}
      
      
         
    
        <Routes>
          
      

          <Route path="/auth" element={ <Auth  />} />
             <Route
  path="/verify"
  element={<Verified/>}
/>

<Route
  path="/forgot-password"
  element={<ForgotPassword />}
/>

   
 



        
         

        
       
       
         <Route path="/LessonsList" element={ user ? ( <SellerLayout><LessonsList /></SellerLayout>   ) : (  <Home />  ) }/>
          <Route path="/" element={ user ? ( <SellerLayout><LearnLanguages /></SellerLayout>   ) : (  <Home />  ) }/>
           

<Route path="/admin/lessons/add" element={ <SellerLayout><AddLesson /></SellerLayout>} />

<Route path="/admin/lessons/edit/:day" element={ <SellerLayout><EditLesson /></SellerLayout>} />

 

 <Route
  path="/settings"
  element={
    user ? (
    
       <SellerLayout><Settings /></SellerLayout>  
     
    ) : (
      <Home />
    )
  }
/>
         
         


        

         
         
   
          
         
           

         
      



          
         
<Route path="*" element={<NotFound />} />
        
         
         
         
          


        </Routes>
        <Toaster position="top-right" reverseOrder={false} />
    
    </BrowserRouter>
  );
}
