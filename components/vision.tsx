const Vision = () => {
  return (
    <section id="vision" className="py-20 md:py-24 px-6 bg-gray-50">
      <h2 className="mb-12 md:mr-7 sectionTitleSM  lg:text-6xl font-bold">
        الرؤية والرسالة
      </h2>
      <div className="flex flex-col md:flex-row justify-center items-center w-full  gap-4">
        <div
          id="vision_item"
          className="relative w-10/12 md:w-1/3 h-72 md:h-80 border-4 border-dotted border-[#e64c4d] rounded-4xl"
        >
          <div
            className="absolute inset-0 h-[40%] top-[-4px] right-[-4px] left-[-4px] bg-[#e64c4d] z-10 rounded-4xl flex items-start pt-4 justify-center text-white 
          font-bold text-lg"
          >
            الرؤية
          </div>
          <div
            className="absolute inset-0 text-center bg-white w-[80%] h-[75%] shadow-[19px_22px_39px_-21px_rgba(0,0,0,0.95)] shadow-black left-0 right-0 translate-x-[-13%] translate-y-[-40%]  top-1/2  z-20 rounded-full flex items-center justify-center text-black
            text-lg md:text-base lg:text-lg font-bold"
          >
            أن نكون رواد التجارة والاستثمار في العراق والمنطقة
          </div>
        </div>
        <div
          id="vision_item"
          className="relative  w-10/12 md:w-1/3 h-72 md:h-80 border-4 border-dotted border-primary-color rounded-4xl"
        >
          <div
            className="absolute inset-0 h-[40%] top-[-4px] right-[-4px] left-[-4px] bg-primary-color z-10 rounded-4xl flex items-start pt-4 justify-center text-white 
          font-bold text-lg"
          >
            الرسالة
          </div>
          <div
            className="absolute inset-0 text-center bg-white w-[80%] h-[75%] shadow-[19px_22px_39px_-21px_rgba(0,0,0,0.95)] shadow-black left-0 right-0 translate-x-[-13%] translate-y-[-40%]  top-1/2  z-20 rounded-full flex items-center justify-center text-black
                     text-base md:text-base lg:text-lg  font-bold"
          >
            تقديم خدمات عالية الجودة من خلال فريق محترف وشراكات استراتيجية طويلة
            الأمد{" "}
          </div>
        </div>
      </div>
    </section>
  );
};

export default Vision;
