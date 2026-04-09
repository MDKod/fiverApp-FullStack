import type {FC} from "react";
import Hero from "./hero";
import Category from "./category";
import Info from "./info";

const Home:FC = () => {
  return (
    <div className="p-5 ">
      <Hero/>
      <Category/>
      <Info/>
    </div>
  )
}

export default Home;