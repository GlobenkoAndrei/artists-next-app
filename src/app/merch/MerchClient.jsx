"use client";
import { useState } from "react";
import "./style.css";
import Main from "@/components/Main";

const FILTERS = ["all", "hoodies", "tees", "accessories"];
const ARTISTS = ["all artists", "The Weeknd", "Playboi Carti", "Kendrick Lamar"];

const badgeColor = {
   "Best Seller":    "#F63049",
   "Limited":        "#D02752",
   "New Drop":       "#8A244B",
   "Exclusive":      "#5a1a3a",
   "Tour Exclusive": "#D02752",
};

export default function MerchClient({ merch }) {
   const [activeFilter, setActiveFilter] = useState("all");
   const [activeArtist, setActiveArtist] = useState("all artists");
   const [cartItems, setCartItems] = useState({});
   const [selectedSizes, setSelectedSizes] = useState({});
   const [cartOpen, setCartOpen] = useState(false);

   const filtered = merch.filter(item => {
      const catMatch = activeFilter === "all" || item.category === activeFilter;
      const artMatch = activeArtist === "all artists" || item.artist === activeArtist;
      return catMatch && artMatch;
   });

   const handleToggleCart = (item) => {
      const size = selectedSizes[item.id] || item.sizes[0];
      const key = `${item.id}-${size}`;
      setCartItems(prev => {
         if (prev[key]) {
            const updated = { ...prev };
            delete updated[key];
            return updated;
         }
         return { ...prev, [key]: { ...item, size, cartId: key } };
      });
   };

   const cart = Object.values(cartItems);
   const total = cart.reduce((s, i) => s + i.price, 0);

   return (
      <Main padding>
         <div className="merch-page">
            <div className="merch-page__blob--1" />
            <div className="merch-page__blob--2" />
            <div className="big-title">Merch</div>

            <div className="merch-page__topbar">
               {/* Filters */}
               <div className="merch-page__filters">
                  <div className="merch-page__pill-group">
                     {FILTERS.map(f => (
                        <button
                           key={f}
                           onClick={() => setActiveFilter(f)}
                           className={`merch-pill ${activeFilter === f ? "merch-pill--active" : ""}`}
                        >{f}</button>
                     ))}
                  </div>
                  <div className="merch-page__pill-group">
                     {ARTISTS.map(a => (
                        <button
                           key={a}
                           onClick={() => setActiveArtist(a)}
                           className={`merch-pill ${activeArtist === a ? "merch-pill--artist-active" : ""}`}
                        >{a}</button>
                     ))}
                  </div>
               </div>

               <div className="merch-cart">
                  <button
                     className="merch-cart__toggle"
                     onClick={() => setCartOpen(!cartOpen)}
                  >
                     🛒 Cart
                     {cart.length > 0 && (
                        <span className="merch-cart__count">{cart.length}</span>
                     )}
                  </button>

                  {cartOpen && (
                     <div className="merch-cart__drawer">
                        <div className="merch-cart__drawer-header">
                           <span className="merch-cart__drawer-title">Your Cart</span>
                           <button
                              className="merch-cart__close"
                              onClick={() => setCartOpen(false)}
                           >✕</button>
                        </div>

                        {cart.length === 0 ? (
                           <p className="merch-cart__empty">Cart is empty.</p>
                        ) : (
                           <>
                              {cart.map(item => (
                                 <div key={item.cartId} className="merch-cart__item">
                                    <img
                                       src={item.image}
                                       alt={item.name}
                                       className="merch-cart__item-img"
                                    />
                                    <div>
                                       <div className="merch-cart__item-name">{item.name}</div>
                                       <div className="merch-cart__item-meta">{item.artist} · {item.size}</div>
                                       <div className="merch-cart__item-price">${item.price}</div>
                                    </div>
                                    <button
                                       className="merch-cart__remove"
                                       onClick={() => handleToggleCart(item)}
                                    >✕</button>
                                 </div>
                              ))}
                              <div className="merch-cart__total-row">
                                 <span className="merch-cart__total-label">Total</span>
                                 <span className="merch-cart__total-amount">${total}</span>
                              </div>
                              <button className="merch-cart__checkout">Checkout</button>
                           </>
                        )}
                     </div>
                  )}
               </div>
            </div>

            {/* Product Grid */}
            <div className="merch-page__grid">
               {filtered.map(item => {
                  const size = selectedSizes[item.id] || item.sizes[0];
                  const key = `${item.id}-${size}`;
                  const isInCart = !!cartItems[key];

                  return (
                     <div key={item.id} className="merch-card">
                        <div className="merch-card__img-box">
                           <img
                              src={item.image}
                              alt={item.name}
                              className="merch-card__img"
                           />
                           <div className="merch-card__img-gradient" />
                           {item.badge && (
                              <div
                                 className="merch-card__badge"
                                 style={{ background: badgeColor[item.badge] || "#F63049" }}
                              >{item.badge}</div>
                           )}
                           <div className="merch-card__artist-tag">{item.artist}</div>
                        </div>

                        <div className="merch-card__body">
                           <div className="merch-card__name">{item.name}</div>

                           <div className="merch-card__sizes">
                              {item.sizes.map(sz => (
                                 <button
                                    key={sz}
                                    onClick={() => setSelectedSizes(p => ({ ...p, [item.id]: sz }))}
                                    className={`merch-card__size-btn ${size === sz ? "merch-card__size-btn--active" : ""}`}
                                 >{sz}</button>
                              ))}
                           </div>

                           <div className="merch-card__footer">
                              <span className="merch-card__price">${item.price}</span>
                              <button
                                 onClick={() => handleToggleCart(item)}
                                 className={`merch-card__add-btn ${isInCart ? "merch-card__add-btn--added" : ""}`}
                              >{isInCart ? "✓ Remove" : "+ Add to Cart"}</button>
                           </div>
                        </div>
                     </div>
                  );
               })}
            </div>

            <p className="merch-page__footer-note">
               OFFICIAL MERCH · SHIPS WORLDWIDE · AUTHENTIC ARTIST MERCHANDISE ONLY
            </p>
         </div>
      </Main>
   );
}
