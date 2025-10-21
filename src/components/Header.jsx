import { format } from "date-fns";
import React from "react";

const Header = () => {
  const day = format(new Date(), "EEEE");
  const monthYear = format(new Date(), " , MMMM d , y");
  return (
    <div>
      <div className="image_slogan center-items flex-col gap-4 ">
        <img src="/assets/logo.png" alt="" />

        <p className="text-gray-500">Journalism Without Fear or Favour</p>
        <p>
          <span className="text-gray-700 font-bold">{day}</span>
          {monthYear}
        </p>
      </div>
    </div>
  );
};

export default Header;
