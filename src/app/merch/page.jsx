import MerchClient from "./MerchClient";
import { getMerch } from "@/services/strapi";
import merchFallback from "@/services/merch.json";

export default async function MerchPage() {
   let merch = merchFallback;

   try {
      const strapiMerch = await getMerch();
      if (strapiMerch.length) merch = strapiMerch;
   } catch (err) {
      console.warn("[Strapi] Falling back to local JSON:", err.message);
   }
   console.log(merch);

   return (
      <MerchClient merch={merch} />
   );
}