import { useEffect, useState } from "react";

const images = [
  "/image1.jpg",
  "/image2.jpg",
  "/image3.jpg",
];

export default function ImageSlider() {
  const [index, setIndex] = useState(0);

  useEffect(() => {
    const interval = setInterval(
      () => setIndex((prev) => (prev + 1) % images.length),
      3000
    );
    return () => clearInterval(interval);
  }, []);

  return (
    <div className="h-full w-full relative">
      <img
        src={images[index]}
        alt="slider"
        className="w-full h-full object-cover transition-all duration-700"
      />
    </div>
  );
}