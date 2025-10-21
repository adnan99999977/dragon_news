import { Outlet } from "react-router";
import Header from "../components/Header";
import Latest from "../components/Latest";
import Navber from "../components/Navber";
import LeftAside from "../components/LeftAside";
import RightAside from "../components/RightAside";

const HomeLayout = () => {
  return (
    <div className="min-h-screen">
      {/* Header section */}
      <header>
        <Header />
      </header>

      {/* Latest section */}
      <Latest />

      {/* Navbar */}
      <nav>
        <Navber />
      </nav>

      {/* Main content area */}
      <main className="grid grid-cols-12 mt-10 gap-5 px-5">
        {/* Left Aside */}
        <aside className="col-span-3 px-2">
          <div className="sticky top-5">
            <LeftAside />
          </div>
        </aside>

        {/* Middle Content */}
        <div className="col-span-6 overflow-hidden">
          <Outlet />
        </div>

        {/* Right Aside */}
        <aside className="col-span-3 px-2">
          <div className="sticky top-5">
            <RightAside />
          </div>
        </aside>
      </main>
    </div>
  );
};

export default HomeLayout;
