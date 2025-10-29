
import { useState } from "react";
import { CiMail } from "react-icons/ci";
import { LuEye, LuEyeClosed } from "react-icons/lu";
import { TbLockPassword } from "react-icons/tb";
import { Icon } from "@iconify/react";

export default function Form() {
  const [showPassword, setShowPassword] = useState<boolean>(false);
  return (
    <>
      <div className="flex flex-col ">
        <div className="relative my-[4px] ">
          <label
            htmlFor="small-input"
            className="block mb-2 text-[16px] font-medium text-[#5D5E6C] dark:text-white"
          >
            Email Address
          </label>
          <div className="icon absolute top-[55%]  ms-1">
            <CiMail className="text-[25px] text-[#2E2E34] " />
          </div>
          {/*   <input
            type="text"
            id="small-input"
            placeholder={` email@address.com`}
            className="block w-full p-2
             placeholder:text-[#B8B9C1]
             placeholder:text-[16px]
             placeholder:font-Montserrat
             placeholder:font-medium
             placeholder:m-[100px]
             text-[16px]
             ps-10
             px-2
              text-[#393941] outline-none focus:outline-none focus:border-none  border-none  rounded-lg  bg-[#F7F7F8] "
          /> */}
          <input
            type="text"
            id="small-input"
            placeholder="email@address.com"
            className="block w-full p-2
    placeholder:text-[#B8B9C1]
    placeholder:text-[16px]
    placeholder:font-Montserrat
    placeholder:font-medium
    text-[16px]
    ps-10

    
    text-[#393941]
    outline-none focus:outline-none border-none
    rounded-lg bg-[#F7F7F8]"
          />
        </div>
        <div className="relative my-[4px] ">
          <label
            htmlFor="small-input"
            className="block mb-2 text-[16px] font-medium text-[#5D5E6C] dark:text-white"
          >
            Password
          </label>
          <div className="icon absolute top-[55%] ms-1">
            <TbLockPassword className="text-[25px] me-2 text-[#2E2E34]" />
          </div>
          <div
            onClick={() => {
              setShowPassword(!showPassword);
            }}
            className="icon absolute top-[55%] right-[5%] ms-4"
          >
            {showPassword ? (
              <LuEye className="text-[25px] hover:cursor-pointer text-[#2E2E34]" />
            ) : (
              <LuEyeClosed className="text-[25px] hover:cursor-pointer  text-[#2E2E34]" />
            )}
          </div>
          <input
            type={showPassword ? "text" : "password"}
            id="small-input"
            className="block w-full p-2
             placeholder:text-[#B8B9C1]
             placeholder:text-[16px]
             placeholder:font-Montserrat
             placeholder:font-medium
             placeholder:m-[100px]
             text-[16px]
             ps-10
             outline-none focus:outline-none focus:border-none  border-none
              text-[#393941] border  border-gray-300 rounded-lg  bg-[#F7F7F8] "
          />
        </div>
        <div className="mt-[24px]">
          <div className=" flex justify-end">
            <p className="text-[16px] hover:underline hover:cursor-pointer text-[#002F31] font-Montserrat font-medium">
              Forget Password?
            </p>
          </div>
          <div className=" flex justify-start">
            <div className="flex items-center mb-4">
              <input
                id="default-checkbox"
                type="checkbox"
                className="w-[20px] h-[20px]  accent-[#BFE437]     text-[#2E2E34]     focus:outline-none focus:border-none focus:ring-0"
              />
              <label
                htmlFor="default-checkbox"
                className="ms-2 text-[16px] font-medium font-Montserrat"
              >
                Remember Me
              </label>
            </div>
          </div>
        </div>
        <div
          className="
          mt-[24px]
          flex
          flex-col
"
        >
          <button className="w-full bg-Main h-[52px] text-[16px] font-bold font-Montserrat rounded-xl">
            Sign In
          </button>
        </div>
        <p className="text-center mt-[24px] text-[16px] text-[#2E2E34] font-Montserrat">
          Don’t have an account? <span className="text-Main">Sign Up</span>
        </p>
        <div className="flex mt-[24px] text-[#737584] justify-between items-center   ">
          <span className="h-[2px] mx-1 w-[33%] md:w-[40%] bg-[#B8B9C1]"></span>
          <span className="">Or Continue With</span>
          <span className="h-[2px] mx-1 w-[33%] md:w-[40%] bg-[#B8B9C1]"></span>
        </div>
        <div className=" mt-[12px]">
          <button className="flex w-full h-[52px] justify-center rounded-lg  items-center border-[2px] border-dashed border-Main">
            <div className="flex justify-between items-center gap-[12px]">
              <Icon icon="logos:google-icon" />
              <span className="text-[16px] font-medium">
                Sign in with Google
              </span>
            </div>
          </button>
        </div>
        <div className=" mt-[16px]">
          <button className="flex w-full h-[52px] justify-center rounded-lg  items-center border-[2px] border-dashed border-Main">
            <div className="flex justify-between items-center gap-[12px]">
              <Icon icon="ic:round-facebook" className="text-#1877F2" />
              <span className="text-[16px] font-medium">
                Sign in with Facebook
              </span>
            </div>
          </button>
        </div>
      </div>
    </>
  );
}
