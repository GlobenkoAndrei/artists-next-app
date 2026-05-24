import Main from "@/components/Main";
import News from "@/components/news";
import SignIn from "@/components/SignIn";
import ImageSlider from "@/components/Slider";
import TopAlbums from "@/components/TopConcerts";
import { getNews, getHighlights } from "@/services/strapi";

import highlightsFallback from "@/services/highlights.json";
import newsFallback from "@/services/news.json";

export default async function Home() {
   let news = newsFallback;
   let highlights = highlightsFallback;

   try {
      const [strapiNews, strapiHighlights] = await Promise.all([
         getNews(),
         getHighlights(),
      ]);
      if (strapiNews.length) news = strapiNews;
      if (strapiHighlights.length) highlights = strapiHighlights;
   } catch (err) {
      console.warn("[Strapi] Falling back to local JSON:", err.message);
   }

   return (
      <Main padding>
         <News news={news} />
         <TopAlbums />
         <ImageSlider list={highlights} />
         <SignIn />
      </Main>
   );
}
