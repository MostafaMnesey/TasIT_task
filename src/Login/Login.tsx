

import LeftView from "./LeftView/LeftView.jsx";
import RightView from "./RightView/RightView.js";

export default function Login() {
  return (
    <>
      <div className=" cont h-[98vh]  w-full ">
        <div className="grid grid-cols-1 lg:grid-cols-2">
          <div className=" p-[30px] md:p-[80px]">
            <LeftView />
          </div>
          <div className="m-2 flex">
            <RightView />
          </div>
        </div>
      </div>
    </>
  );
}
