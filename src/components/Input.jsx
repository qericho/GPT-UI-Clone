import { IoIosAdd } from "react-icons/io";
import { CiMicrophoneOn } from "react-icons/ci";
import { RiVoiceprintFill } from "react-icons/ri";

const Input = () => {
  return (
    <div className="w-full lg:w-[800px] mx-auto h-50 pt-20 lg:px-0 px-5">
      <div className="relative">
        <span className="text-3xl absolute left-5 top-2.5">
          <IoIosAdd />
        </span>
        <input
          className="bg-[#363636] border border-gray-500 outline-none w-full px-15 py-3 rounded-full"
          type="text"
          placeholder="Ask anything"
        />
        <div
          className="flex items-center gap-x-3 text-[23px]
         absolute right-5 top-3 "
        >
          <span>
            <CiMicrophoneOn />
          </span>
          <span>
            <RiVoiceprintFill />
          </span>
        </div>
      </div>
    </div>
  );
};

export default Input;
