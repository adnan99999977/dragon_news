
import Header from "../components/Header";
import Navber from "../components/Navber"

const About = () => {
  return (
    <> 
    <Header/>
    <p className="mb-10"></p>
    <Navber/>
      <div className="min-h-screen mt-9 bg-gray-100 text-gray-800 flex flex-col items-center p-8 space-y-16">
      
      {/* Header */}
      <h1 className=" text-4xl font-bold mb-12 border-b-4 border-gray-800 pb-3">
        About Dragon News
      </h1>

      {/* Mission Section */}
      <div className="max-w-3xl bg-white rounded-xl p-10 shadow-md hover:shadow-xl transition-shadow duration-300">
        <h2 className="text-3xl font-semibold mb-6">Our Mission</h2>
        <p className="text-gray-700 text-xl leading-relaxed">
          Dragon News delivers accurate, up-to-date news with a modern, clean interface. 
          Our goal is to make news reading smooth, easy, and trustworthy for everyone. 
          We focus on quality content, reliability, and a professional experience for our readers.
        </p>
      </div>

      {/* Team Section */}
      <div className="max-w-5xl grid grid-cols-1 md:grid-cols-3 gap-8">
        {[
          { name: "Alice", role: "Editor-in-Chief" },
          { name: "Bob", role: "Lead Developer" },
          { name: "Charlie", role: "Design Head" },
        ].map((member, index) => (
          <div
            key={index}
            className="bg-white rounded-xl p-6 text-center shadow-md transform transition duration-300 hover:scale-105 hover:shadow-2xl"
          >
            <div className="w-24 h-24 mx-auto rounded-full bg-gray-800 text-white flex items-center justify-center text-xl font-bold mb-4">
              {member.name[0]}
            </div>
            <h3 className="text-xl font-semibold">{member.name}</h3>
            <p className="text-gray-600 mt-1">{member.role}</p>
          </div>
        ))}
      </div>

      {/* Footer */}
      <p className="text-gray-500 text-center text-sm mt-8">
        © 2025 Dragon News. Stay informed.
      </p>
    </div>
    </>
  
  );
};

export default About;
