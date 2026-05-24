

const STRAPI_URL = process.env.NEXT_PUBLIC_STRAPI_URL || "";

async function strapiGet(endpoint, params = {}) {
   // If no Strapi URL is configured, skip the request entirely
   if (!STRAPI_URL) return { data: [] };

   const url = new URL(`${STRAPI_URL}/api/${endpoint}`);
   url.searchParams.set("populate", "*");
   Object.entries(params).forEach(([key, value]) => {
      url.searchParams.set(key, value);
   });

   const res = await fetch(url.toString(), {
      headers: { "Content-Type": "application/json" },
   });

   if (!res.ok) {
      throw new Error(`Strapi fetch failed: ${res.status} ${res.statusText}`);
   }

   return res.json();
}

// ─── Image URL helper ─────────────────────────────────────────────────────────

export function strapiImageUrl(imageField) {
   if (!imageField?.data) return null;
   const url = imageField.data.attributes.url;
   if (url.startsWith("http")) return url;
   return `${STRAPI_URL}${url}`;
}

// ─── Flatten helpers ──────────────────────────────────────────────────────────

function flattenItem(item) {
   if (!item) return null;
   return {
      id: item.id,
      ...item.attributes,
   };
}

function flattenList(response) {
   if (!response?.data) return [];
   return response.data.map(flattenItem);
}

// ─── Artists ──────────────────────────────────────────────────────────────────

export async function getArtists() {
   const data = await strapiGet("artists");
   return flattenList(data).map(artist => ({
      ...artist,
      passport: strapiImageUrl(artist.passport) || artist.passport,
      passport_background: strapiImageUrl(artist.passport_background) || artist.passport_background,
   }));
}

export async function getArtistBySlug(slug) {
   const data = await strapiGet("artists", {
      "filters[artist][$eq]": slug,
   });
   const list = flattenList(data);
   const artist = list[0] || null;
   if (!artist) return null;
   return {
      ...artist,
      passport: strapiImageUrl(artist.passport) || artist.passport,
      passport_background: strapiImageUrl(artist.passport_background) || artist.passport_background,
   };
}

// ─── Merch ────────────────────────────────────────────────────────────────────

export async function getMerch() {
   const data = await strapiGet("merches");
   return flattenList(data).map(item => ({
      ...item,
      image: strapiImageUrl(item.image) || item.image,
   }));
}

// ─── News ─────────────────────────────────────────────────────────────────────

export async function getNews() {
   const data = await strapiGet("news-items");
   return flattenList(data).map(item => ({
      ...item,
      image: strapiImageUrl(item.image) || item.image,
   }));
}

// ─── Albums ───────────────────────────────────────────────────────────────────
export async function getAlbums(artistSlug = null) {
   const params = artistSlug
      ? { "filters[artist][$eq]": artistSlug }
      : {};
   const data = await strapiGet("albums", params);
   return flattenList(data).map(album => ({
      ...album,
      album_image: strapiImageUrl(album.album_image) || album.album_image,
   }));
}

// ─── Top Songs ────────────────────────────────────────────────────────────────

export async function getTopSongs(artistSlug = null) {
   const params = artistSlug
      ? { "filters[artist][$eq]": artistSlug }
      : {};
   const data = await strapiGet("top-songs", params);
   return flattenList(data);
}

// ─── Highlights (slider images) ───────────────────────────────────────────────

export async function getHighlights() {
   const data = await strapiGet("highlights");
   return flattenList(data).map(item => ({
      ...item,
      image: strapiImageUrl(item.image) || item.image,
   }));
}

export async function getArtistImages(artistSlug = null) {
   const params = artistSlug
      ? { "filters[artist][$eq]": artistSlug }
      : {};
   const data = await strapiGet("artist-images", params);
   return flattenList(data).map(item => ({
      ...item,
      image: strapiImageUrl(item.image) || item.image,
   }));
}
