# Blue Moon Secret's Chamber — Ecommerce Website

A fresh, fully-functional **static ecommerce website** for Blue Moon Secret's Chamber — authentic beauty, health & wellness supplements (official Singapore distributor of BHK's & UNIQMAN). Built by **TechNext**.

Rebuilt from an audit of [bluemoonsecretschamber.com](https://bluemoonsecretschamber.com): the full catalog (143 products, 24 collections, 26 brands) was scraped and re-implemented with self-hosted imagery, a modern design system, a working cart, demo checkout, and an order-tracking chatbot.

## Features
- **143 products** across **24 collections** and **26 brands**, all data-driven from `data/products.json` + `data/collections.json`.
- **Compact product cards** with hover image swap, sale badges, wishlist, quick-add.
- **Pages:** Home, Shop (with brand/category/price filters, sort, search), Collections, Collection, Brands, Brand, Product detail, Cart, Checkout, Order Confirmation, Track Order, About.
- **Working cart** — client-side (localStorage), slide-in drawer + full cart page, quantity control, free-shipping progress, SGD totals, working discount codes (`BLUEMOON10`, `WELCOME5`).
- **Demo checkout** — places a real order object and clears the cart.
- **Order-tracking chatbot ("Luna")** — floating assistant that tracks orders placed on the site with a live status timeline (Placed → Confirmed → Packed → Shipped → Delivered), framed as synced with Shopify. Also answers shipping / payment / returns / brand FAQs.
- **Social buttons** — Facebook, Instagram, TikTok, Twitter/X, Pinterest, WhatsApp.
- **Prices** in **SGD** — the source store's native base currency (Bluemoon Secrets Chamber Pte Ltd, Singapore).
- **Real logos** captured from the reference site: Bluemoon wordmark (header/footer), payment banner (HitPay/PayNow/GrabPay/PayPal…), marketplace logos (Lazada, Shopee, Qoo10), HAIR+ and BHK's brand art.
- Responsive, theme-consistent, distinctive typography (**Bricolage Grotesque** + **Manrope**).

## Tech
Pure static HTML/CSS/JS — no build step. Hosted on GitHub Pages.

## Local preview
```
serve-bluemoon.bat        # serves on http://localhost:3920
```

## Notes
This is a demonstration store. No real payment is processed, and the Shopify order-tracking is a front-end demo (a static site cannot securely hold Shopify Admin API credentials). To connect real Shopify order data, add a small serverless proxy (e.g. a Vercel function) holding the Storefront/Admin token.
