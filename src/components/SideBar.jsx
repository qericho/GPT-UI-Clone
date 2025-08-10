import Logo from "../assets/img/chatgpt.png";
import { BsLayoutSidebarReverse } from "react-icons/bs";
import { BsPencilSquare } from "react-icons/bs";
import { BsSearch } from "react-icons/bs";
import { MdOutlinePhotoLibrary } from "react-icons/md";
import { MdOutlineVideoLibrary } from "react-icons/md";
import { HiViewGrid } from "react-icons/hi";
import { useContext } from "react";
import { SideBarContext } from "../context/SideBarContext";

const SideBar = () => {
  const { open, handleOpen } = useContext(SideBarContext);
  return (
    <>
      <div
        className={` ${open && " flex flex-col items-center"} w-full h-full`}
      >
        <div
          className={`flex items-center ${
            open ? " justify-center" : "justify-between"
          }`}
        >
          {!open && (
            <div className="w-[30px] py-1 px-1 hover:bg-white/10 cursor-pointer rounded">
              <img className="w-full object-cover" src={Logo} alt="logo" />
            </div>
          )}
          <div
            onClick={handleOpen}
            className="py-1 px-1 hover:bg-white/10 cursor-pointer rounded"
          >
            <span className="text-[18px] cursor-pointer">
              <BsLayoutSidebarReverse />
            </span>
          </div>
        </div>
        {/* ---------- */}
        <div className="flex flex-col gap-y-2 my-10">
          <div className="flex items-center gap-5 py-2 px-1 hover:bg-white/10 cursor-pointer rounded">
            <span className="text-[20px]">
              <BsPencilSquare />
            </span>
            {!open && <span className="text-[15px]">Note</span>}
          </div>
          <div className="flex items-center gap-5 py-2 px-1 hover:bg-white/10 cursor-pointer rounded">
            <span className="text-[20px]">
              <BsSearch />
            </span>
            {!open && <span className="text-[15px]">Search Chat</span>}
          </div>
          <div className="flex items-center gap-5 py-2 px-1 hover:bg-white/10 cursor-pointer rounded">
            <span className="text-[20px]">
              <MdOutlinePhotoLibrary />
            </span>
            {!open && <span className="text-[15px]">Library</span>}
          </div>
        </div>
        {/* ---------- */}
        <div className="flex flex-col gap-2 my-10">
          <div className="flex items-center gap-5 py-2 px-1 hover:bg-white/10 cursor-pointer rounded">
            <span className="text-[20px]">
              <MdOutlineVideoLibrary />
            </span>
            {!open && <span className="text-[15px]">Sora</span>}
          </div>
          <div className="flex items-center gap-5 py-2 px-1 hover:bg-white/10 cursor-pointer rounded">
            <span className="text-[20px]">
              <HiViewGrid />
            </span>
            {!open && <span className="text-[15px]">GPTs</span>}
          </div>
        </div>
        {/* ---------- */}
        {open ? (
          " "
        ) : (
          <div className="flex flex-col gap-y-2 h-[380px] overflow-hidden">
            <span className="text-gray-300 px-1">Chats</span>
            <ul className="overflow-y-auto">
              <li className="w-full py-2 px-1 hover:bg-white/10 cursor-pointer rounded">
                What is Html?
              </li>
              <li className="w-full py-2 px-1 hover:bg-white/10 cursor-pointer rounded">
                What is Love??
              </li>
            </ul>
          </div>
        )}
      </div>
    </>
  );
};

export default SideBar;
