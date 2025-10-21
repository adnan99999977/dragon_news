import { useLoaderData } from "react-router";
import Category from "./Category";

const LeftAside = () => {
  const categories = useLoaderData();


  return (
    <div className="sticky top-2 h-fit">
      <p className="font-bold mb-3">All Caterogy</p>

      <div className="flex flex-col gap-3  text-gray-500 ">
        {categories.map((item) => (
          <Category item={item} key={item.id} />
        ))}
      </div>
    </div>
  );
};

export default LeftAside;
