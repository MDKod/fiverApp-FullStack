import type {FC} from "react";


interface Props{
    message?:string;
    refetch?:()=>void;
}

const Error:FC<Props> = ({message, refetch}) => {
  return <div className="warning bg-red-500/70">
    <p className="font-semibold">{message || "Bir hata oluştu"}</p>
    <p className="my-5">Lütfen daha sonra tekrar deneyiniz</p>
    {refetch && (
      <button onClick={refetch} className="border rounded-md py-1 px-2">
        Tekrar Dene
      </button>
    )}
  </div>
  
}

export default Error;