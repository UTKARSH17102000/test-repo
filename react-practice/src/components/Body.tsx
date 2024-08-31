import { useEffect, useState } from "react";
import Shimmer from "./Shimmer";
import { MemeCard } from "./MemeCard";

const Body = () => {
  const [memes, setMemes] = useState<any[]>([]);
  const [showShimmer, setShowShimmer] = useState(false);

  useEffect(() => {
    fetchMemes();

    window.addEventListener("scroll", handleScroll);

    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const handleScroll = () => {
    //scrollY - how much I have scrolled
    // innerHeight - heigh of the window(visible setion)
    // document.body.scrollHeight - total height of the web page
    if (
      window.VisualViewport &&
      window.scrollY + window.outerHeight >= document.body.scrollHeight
    ) {
      console.log("called");
      fetchMemes();
    }
  };

  const fetchMemes = async () => {
    console.log("called");
    setShowShimmer(true);
    const data = await fetch("https://meme-api.com/gimme/20");
    const json = await data.json();

    setShowShimmer(false);
    setMemes((memes) => [...memes, ...json.memes]);
  };

  return (
    <div className="flex flex-wrap">
      {memes &&
        memes.map((meme, i) => (
          <MemeCard
            key={i}
            title={meme.title}
            author={meme.author}
            url={meme.url}
          />
        ))}

      {showShimmer && <Shimmer />}
    </div>
  );
};
export default Body;
