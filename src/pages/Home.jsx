import React, { useEffect, useState } from "react";
import { useLoaderData, Link } from "react-router";
import { TbJewishStar } from "react-icons/tb";
import { IoShareSocialOutline } from "react-icons/io5";
import { HiEye } from "react-icons/hi";

const Home = () => {
  const data = useLoaderData();
  const [news, setNews] = useState([]);

  useEffect(() => {
    if (data) {
      setNews(data);
    }
  }, [data]);

  return (
    <div className="grid grid-cols-1 gap-5">
      {news.map((item) => {
        const date = new Date(item.author.published_date);
        const formattedEN = date.toLocaleString("en-GB", {
          timeZone: "Asia/Dhaka",
          dateStyle: "medium",
          timeStyle: "short",
        });

        return (
          <div
            key={item.id}
            className="card shadow-lg hover:scale-[1.01] cursor-pointer rounded-lg overflow-hidden border border-gray-100"
          >
            <div className="bg-gray-200 py-2 flex justify-between items-center px-3">
              <div className="flex gap-3">
                <img
                  className="rounded-full w-10 h-10"
                  src={item.author.img}
                  alt={item.author.name}
                />
                <div className="flex flex-col">
                  <p className="font-semibold">{item.author.name}</p>
                  <p className="text-gray-500 text-sm">{formattedEN}</p>
                </div>
              </div>

              <div className="flex gap-3">
                <TbJewishStar size={21} color="gray" />
                <IoShareSocialOutline size={21} color="gray" />
              </div>
            </div>

            <div className="px-6 py-4">
              <h1 className="font-bold text-lg mb-3">{item.title}</h1>
              <img
                className="rounded-xl mb-3"
                src={item.image_url}
                alt={item.title}
              />
              <p className="text-gray-500 text-sm mb-3 h-24 overflow-hidden">
                {item.details}
              </p>
              <div className=" py-2 mb-3">
                <Link
                  to={`/newsDetails/${item.id}`}
                  className="text-amber-500 font-semibold cursor-pointer hover:underline"
                >
                  Read More...
                </Link>
              </div>
            </div>
          </div>
        );
      })}
    </div>
  );
};

export default Home;
