import type { FC } from "react";
import { Navigate, Outlet } from "react-router-dom";
import { useProfile } from "../../service/auth";
import Loader from "../loader";

const Protect:FC = () => {
    //Oturumu açık olan kullanıcı verisini al
    const {user, isLoading}= useProfile();

    //Kullanıcı verisi yükleniyorsa loader bas
    if (isLoading) return <Loader/>

    //Sayfaya girmeye izin verme ve login sayfasına yönlendir
    if (!user || !user.isSeller) return <Navigate to="/login" replace/>

    //Kullanıcı satıcı hesabındaysa sayfayı göster
  return <Outlet/>
  
}

export default Protect;