"use client";

import { Coffee, Home, MapPin, Search, ShoppingBag, User } from "lucide-react";
import { useSite } from "./SiteProvider";

/** CSS-built phone showing the live Digital Menu product ("Nile Café"). */
export function PhoneMockup() {
  const { content, lang } = useSite();
  const p = content.hero.phone;
  const dir = lang === "ar" ? "rtl" : "ltr";

  return (
    <div className="phone" role="img" aria-label={`${p.brand} — ${p.promoTitle}`}>
      <div className="phone-btn phone-btn--power" aria-hidden="true" />
      <div className="phone-btn phone-btn--vol1" aria-hidden="true" />
      <div className="phone-btn phone-btn--vol2" aria-hidden="true" />
      <div className="phone-frame">
        <div className="phone-screen" dir={dir}>
          <div className="ph-status" dir="ltr">
            <span>9:41</span>
            <span className="ph-island" />
            <span className="ph-status-icons">
              <i className="ph-signal"><b /><b /><b /><b /></i>
              <i className="ph-wifi" />
              <i className="ph-battery" />
            </span>
          </div>

          <div className="ph-head">
            <div className="ph-brand">
              <span className="ph-logo">N</span>
              <div className="ph-brand-text">
                <strong>{p.brand}</strong>
                <small>
                  <MapPin size={10} strokeWidth={2.4} />
                  {p.location}
                </small>
              </div>
            </div>
            <span className="ph-cart">
              <ShoppingBag size={15} strokeWidth={2.2} />
              <i>2</i>
            </span>
          </div>

          <div className="ph-search">
            <Search size={14} strokeWidth={2.2} />
            <span>{p.search}</span>
          </div>

          <div className="ph-cats">
            {p.categories.map((c, i) => (
              <span key={c} className={i === 0 ? "is-on" : ""}>
                {c}
              </span>
            ))}
          </div>

          <div className="ph-promo">
            <div className="ph-promo-copy">
              <span className="ph-tag">{p.promoTag}</span>
              <h4>{p.promoTitle}</h4>
              <p>{p.promoSub}</p>
              <div className="ph-price-row">
                <strong>{p.promoPrice}</strong>
                <span className="ph-add">+</span>
              </div>
            </div>
            <div className="ph-promo-art" aria-hidden="true">
              <span className="ph-promo-blob" />
              <span className="ph-promo-emoji">🌯</span>
              <span className="ph-promo-sticker">-50%</span>
            </div>
          </div>

          <div className="ph-popular">
            <span>{p.popularTitle}</span>
            <small>{lang === "ar" ? "شوف الكل" : "See all"}</small>
          </div>

          <div className="ph-products">
            {p.products.map((item, i) => (
              <div className="ph-product" key={item.name}>
                <span className={`ph-product-art art-${i}`}>{item.emoji}</span>
                <div className="ph-product-copy">
                  <strong>{item.name}</strong>
                  <small>★ 4.{8 - i} · 15 min</small>
                </div>
                <div className="ph-product-side">
                  <span>{item.price}</span>
                  <i>+</i>
                </div>
              </div>
            ))}
          </div>

          <div className="ph-tabbar">
            {[Home, Coffee, ShoppingBag, User].map((Icon, i) => (
              <span key={i} className={i === 0 ? "is-on" : ""}>
                <Icon size={16} strokeWidth={2.1} />
                <small>{p.nav[i]}</small>
              </span>
            ))}
          </div>
          <div className="ph-home-bar" />
        </div>
      </div>
    </div>
  );
}
