import { useEffect, useState } from "react";
import { useLoaderData, useParams } from "react-router";
import NewsItem from "./NewsItem";

const CategoryNews = () => {
  const { id } = useParams();
  const data = useLoaderData();
  const [categoryNews, SetCategoryNews] = useState([]);

  useEffect(() => {
    if (id == "0") {
      SetCategoryNews(data);
      return;
    } else if (id == "1") {
      const filterData = data.filter(
        (item) => item.others.is_today_pick == true
      );
      SetCategoryNews(filterData);
      return;
    } else {
      const filterData = data.filter((item) => item.category_id == id);
      SetCategoryNews(filterData);
    }

  }, [data, id]);

  return (
    <div>
      <p className="font-bold mb-4">Total <span className="text-secondary">{categoryNews.length}</span> News Found</p>
      <div className="grid grid-cols-1 gap-5 ">
        {
          categoryNews.map(news=> <NewsItem news={news} key={news.id}/>)
        }

      </div>
    </div>
  
  );
};

export default CategoryNews;
