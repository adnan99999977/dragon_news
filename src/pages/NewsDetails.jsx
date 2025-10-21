import React, { useEffect, useState } from "react";
import { useLoaderData, useParams } from "react-router";
import Header from "../components/Header";
import RightAside from "../components/RightAside";
import { Link } from "react-router";
import { MdOutlineKeyboardDoubleArrowLeft } from "react-icons/md";

const NewsDetails = () => {
  const { id } = useParams();
  const data = useLoaderData();
  const [newsDetails, setNewsDetails] = useState(null);

  useEffect(() => {
  if (data && id) {
    const findData = data.find(item => String(item.id) === String(id));
    setNewsDetails(findData);
  }
}, [id, data]);


  if (!newsDetails) return <p className="text-center mt-5">Loading...</p>;

  return (
    <>
      <Header />
      <h1 className="text-2xl mt-10  mb-3">Dragon News</h1>
      <div className="grid grid-cols-12 gap-6">
        <div className="col-span-9 border border-gray-200 rounded-xl">
          <div className="p-6">
            <img
              src={newsDetails.image_url}
              alt={newsDetails.title}
              className="rounded mb-4 w-full object-cover"
            />
            <h1 className="text-2xl font-bold mb-3">{newsDetails.title}</h1>
            <p>{newsDetails.details}</p>

            <div className="btn hover:scale-102 fle mt-5 mb-2 bg-secondary px-10 py-1 text-white">
              <div>
                <MdOutlineKeyboardDoubleArrowLeft size={25} />

              </div>
              <div><Link to={"/"}>
                All news in this category
              </Link></div>
            </div>
          </div>
        </div>
        <div className="col-span-3 mt-10">
          <RightAside />
        </div>
      </div>
    </>
  );
};

export default NewsDetails;
