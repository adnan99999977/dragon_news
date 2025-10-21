import React from "react";
import Header from "../components/Header";
import Navber from "../components/Navber";

const Career= () => {
  const jobs = [
    { title: "Frontend Developer", location: "Dhaka, Bangladesh" },
    { title: "Backend Developer", location: "Remote" },
    { title: "UI/UX Designer", location: "Dhaka, Bangladesh" },
    { title: "Content Writer", location: "Remote" },
    { title: "DevOps Engineer", location: "Dhaka, Bangladesh" },
    { title: "Mobile App Developer", location: "Remote" },
    { title: "Data Analyst", location: "Dhaka, Bangladesh" },
    { title: "Digital Marketing Specialist", location: "Remote" },
    { title: "QA Engineer", location: "Dhaka, Bangladesh" },
    { title: "Social Media Manager", location: "Remote" },
    { title: "Graphic Designer", location: "Dhaka, Bangladesh" },
    { title: "Product Manager", location: "Remote" },
  ];

  return (
    <>
     <Header/>
    <p className="mb-10"></p>
    <Navber/>
    <div className="min-h-screen mt-13 bg-gray-50 p-8">
      <div className="max-w-7xl mx-auto">
        <h1 className="text-4xl sm:text-5xl font-bold text-center text-gray-800 mb-12">
          Join the Dragon News Team
        </h1>

        <p className="text-center text-gray-600 text-lg mb-16">
          Explore exciting career opportunities and grow with us!
        </p>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
          {jobs.map((job, idx) => (
            <div
              key={idx}
              className="bg-white rounded-xl shadow-md p-6 hover:shadow-xl transition-shadow duration-500 hover:translate-y-[-5px] transform cursor-pointer"
            >
              <h2 className="text-xl font-semibold mb-2 text-gray-800">
                {job.title}
              </h2>
              <p className="text-gray-500 mb-4">{job.location}</p>
              <button className="bg-indigo-600 text-white px-4 py-2 rounded-full hover:bg-indigo-700 transition-colors">
                Apply Now
              </button>
            </div>
          ))}
        </div>

        <div className="mt-20 text-center text-gray-600">
          <p className="italic">
            Don’t see your role? Send your resume at{" "}
            <span className="text-indigo-600 font-semibold">
              careers@dragonnews.com
            </span>
          </p>
        </div>
      </div>
    </div>
    </>
  );
};

export default Career;
