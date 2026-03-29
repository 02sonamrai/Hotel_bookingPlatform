import React from "react";

const Title = ({ title, subTitle, align, font }) => {
  return (
    <div className={`flex flex-col justify-center items-center text-center ${align==="left" && "md:items-start md:text-left"}`}>
      <h1 className='{`text-4xl text-gray-600 md:text-[40px] ${font || "playfair"}`}'>
        {title}
      </h1>
      <p className="text-sm  md:text-base text-gray-700 max-w-150 mt-4">
        {subTitle}
      </p>
    </div>
    // <div className='flex flex-col justify-center items-center '>
    //   <h1 className='text-4xl md:text-[40px] font-semibold'>{title}</h1>
    //   <p className='text-sm  md:text-base text-gray-500 max-w-150 mt-4'>{subTitle}</p>
    // </div>
  );
};

export default Title;
