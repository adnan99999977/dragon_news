import { TbJewishStar } from "react-icons/tb";
import { IoShareSocialOutline } from "react-icons/io5";
import { Link } from "react-router";
import { FaStar, FaRegStar } from "react-icons/fa";
import { HiEye } from "react-icons/hi";

const NewsItem = ({ news }) => {
  const date = new Date(news.author.published_date);
  const formattedEN = date.toLocaleString("en-GB", {
    timeZone: "Asia/Dhaka",
    dateStyle: "medium",
    timeStyle: "short",
  });

  const RatingStars = ({ rating }) => {
    const totalStars = 5;
    const filledStars = Math.round(rating);

    return (
      <div className="flex items-center gap-1 text-yellow-500">
        {[...Array(totalStars)].map((_, index) =>
          index < filledStars ? (
            <FaStar key={index} size={18} />
          ) : (
            <FaRegStar key={index} size={18} />
          )
        )}
        <span className="ml-2 text-gray-700 text-sm">({rating})</span>
      </div>
    );
  };

  return (
    <div className="card shadow-lg hover:scale-[1.01] cursor-pointer rounded-lg overflow-hidden border border-gray-100">
      <div className="bg-gray-200 py-2 flex justify-between items-center px-3">
        <div className="flex gap-3">
          <img
            className="rounded-full w-10 h-10"
            src={news.author.img}
            alt={news.author.name}
          />
          <div className="flex flex-col">
            <p className="font-semibold">{news.author.name}</p>
            <p className="text-gray-500 text-sm">{formattedEN}</p>
          </div>
        </div>

        <div className="flex gap-3">
          <TbJewishStar size={21} color="gray" />
          <IoShareSocialOutline size={21} color="gray" />
        </div>
      </div>

      <div className="px-6 py-4">
        <h1 className="font-bold text-lg mb-3">{news.title}</h1>
        <img
          className="rounded-xl mb-3"
          src={news.image_url}
          alt={news.title}
        />
        <p className="text-gray-500 text-sm mb-3 h-24 overflow-hidden">
          {news.details}
        </p>
        <div className="border-b border-gray-200 py-2 mb-3">
          <Link to={`/newsDetails/${news.id}`} className="text-amber-500 font-semibold cursor-pointer hover:underline">
            Read More...
          </Link>
        </div>

        <div className="flex justify-between items-center">
            <div>
          <RatingStars rating={news.rating.number} />
        </div>
        <div className="flex items-center gap-2 text-gray-500">
          <HiEye size={20} /> <p>{news.total_view}</p>
        </div>
        </div>
      </div>
    </div>
  );
};

export default NewsItem;
