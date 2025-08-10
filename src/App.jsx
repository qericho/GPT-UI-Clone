import { useContext } from "react";
import { SideBarContext } from "./context/SideBarContext";
import SideBar from "./components/SideBar";
import Input from "./components/Input";
import Chat from "./components/chat";

const App = () => {
  const { open } = useContext(SideBarContext);
  return (
    <div>
      {/* CONTAINER */}
      <div className="w-full h-screen flex items-center ">
        {/* SIDE BAR */}
        <div
          className={`${
            open ? "w-[50px]" : "flex-1/5 bg-black/20 border-none "
          } hidden lg:flex h-screen bg-[#212121] p-4 border-r-gray-600 border-r`}
        >
          <SideBar />
        </div>
        {/* MAIN CONTENT */}
        <div className="w-full h-screen relative">
          <div className="w-full absolute bottom-0 left-1/2 -translate-x-1/2">
            <Input />
          </div>
          <div className="w-full lg:w-[800px] h-screen mx-auto">
            <Chat />
          </div>
        </div>
      </div>
    </div>
  );
};

export default App;
