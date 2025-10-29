

import Logo from "../../assets/Logo.png";
import Form from "./Form/Form.js";
export default function LeftView() {
  return (
    <div className="flex flex-col">
      <div className=" flex justify-between items-center">
        {/* Brand Name and Drop Down  */}
        <div className="flex justify-between gap-2 items-center">
          <div className="">
            <img src={Logo} alt="Logo" />
          </div>
          <div className=" text-[23px] font-bold font-Montserrat">
            Brand Name{" "}
          </div>
        </div>
        <div className="">drop down</div>
      </div>
      {/*Headings */}
      <div className="flex flex-col">
        <span className="text-[20px] font-Montserrat font-medium mt-[24px]">
          Log In
        </span>
        <h1 className="text-[46px] font-Montserrat font-bold">
          Hi! Welcome back,
        </h1>
        <p className="text-[33px] font-Montserrat font-light">
          We’ve been missed
        </p>
      </div>
      <Form />
    </div>
  );
}
