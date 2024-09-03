import { useState, useEffect } from "react";

const ImageSlider = () => {
  const images = [
    "https://img.freepik.com/free-photo/painting-mountain-lake-with-mountain-background_188544-9126.jpg",
    "https://piktochart.com/wp-content/uploads/2023/04/large-29.jpg",
    "https://i.pinimg.com/originals/2b/66/01/2b66016d5a1e2d230ecce59f8e673382.png",
    "https://i.pinimg.com/736x/5f/09/47/5f0947219a7f446e804e7e0055089fad.jpg",
    "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRoKMpEfmuwzKmwyl4reX0NW7-Ixgn1DCz6IvxSYpq_CQ&s",
  ];

  const [active, setActive] = useState(0);
  const [direction, setDirection] = useState("");

  useEffect(() => {
    const i = setInterval(() => {
      slideNextImage();
    }, 3000);

    return () => {
      clearInterval(i);
    };
  }, []);

  const slideNextImage = () => {
    setDirection("next");
    setTimeout(() => {
      setActive((prev) => (prev + 1) % images.length);
    }, 500);
  };

  const slidePrevImage = () => {
    setDirection("prev");
    setTimeout(() => {
      setActive((prev) => (prev - 1 < 0 ? images.length - 1 : prev - 1));
    }, 500);
  };

  return (
    <div className="relative w-[800px] h-[500px] overflow-hidden m-auto">
      <div
        className={`absolute inset-0 flex transition-transform duration-500 ${
          direction === "next" ? "-translate-x-full" : "translate-x-full"
        }`}
        style={{
          transform:
            direction === "next"
              ? `translateX(-100%)`
              : direction === "prev"
              ? `translateX(100%)`
              : "translateX(0)",
        }}
        onTransitionEnd={() => setDirection("")}
      >
        <img
          className="w-full h-full object-cover"
          src={images[active]}
          alt="current slide"
        />
      </div>

      <div
        className={`absolute inset-0 flex transition-transform duration-500 ${
          direction === "next" ? "translate-x-0" : "-translate-x-full"
        }`}
        style={{
          transform: "translateX(0)",
        }}
      >
        <img
          className="w-full h-full object-cover"
          src={
            direction === "next"
              ? images[(active + 1) % images.length]
              : images[(active - 1 + images.length) % images.length]
          }
          alt="next slide"
        />
      </div>

      <img
        onClick={slidePrevImage}
        className="absolute top-1/2 left-0 transform -translate-y-1/2 w-20 h-20 cursor-pointer z-10"
        alt="left arrow"
        src="https://cdn0.iconfinder.com/data/icons/glyphpack/26/nav-arrow-left-512.png"
      />
      <img
        onClick={slideNextImage}
        className="absolute top-1/2 right-0 transform -translate-y-1/2 w-20 h-20 cursor-pointer z-10"
        alt="right arrow"
        src="https://cdn-icons-png.flaticon.com/512/32/32213.png"
      />
    </div>
  );
};

export default ImageSlider;
