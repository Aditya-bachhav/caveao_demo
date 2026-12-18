# CAVE Air-Orienter

An independent CAVE Air-Orienter concept by Arceaus, built with React, TypeScript and Vite. Booking and checkout are simulations. The demo does not store form submissions, send orders or charge customers.

## Deploy on Vercel

In [Vercel's project importer](https://vercel.com/new), select `Aditya-bachhav/caveao_demo`. Use the repository root and the `main` branch. The project requires no environment variables.

| Setting   | Value           |
| --------- | --------------- |
| Framework | Vite            |
| Node.js   | 24.x            |
| Install   | `npm ci`        |
| Build     | `npm run build` |
| Output    | `dist`          |

`vercel.json` configures the build and caching. Vite gives scripts, styles and fonts content hashes for long-term caching. Images use stable URLs and revalidate after one hour. Section links use fragments such as `/#compare` and work without route rewrites.

The demo asks search engines to skip indexing. For a private presentation, configure [Deployment Protection](https://vercel.com/docs/deployment-protection) for the URLs being shared and check access in a signed-out browser. Repository visibility is managed separately on GitHub.

## Link previews

`index.html` includes static Open Graph and X card tags for `https://caveao.vercel.app/`. If the production domain changes, update the canonical, page and image URLs together. Link previews require public access to the page and images.

The 1200 × 630 JPEG in `public/share` keeps both the unit and logo inside a centered square. The X card uses a separate 1200 × 600 design. When changing either image, use a new filename and update the matching URLs in the HTML to avoid stale image caches.

## Present

Run `npm ci` and `npm run dev` to open [the local preview](http://localhost:5173/). For a standalone copy, run `npm run offline`, then open `CAVE-offline.html` from the parent folder in Chrome or Edge. It contains the app, images and fonts. External contact, map, policy and social links still need their respective services.

1. Use **Explore technology** and scroll through the airflow chapters. Desktop visitors can also select each chapter.
2. Swipe the room photo or use the arrow controls. The living room is an illustrative design study.
3. Open **Savings**. Compare 150 W with 180 W, then reset. The default example gives ₹2,880 versus ₹288 for 30 days, a monthly difference of ₹2,592 and an annual difference of ₹15,552 over 180 days.
4. Use sample details in **Book a demo**. Review the date and time, then finish the preview. Use **Buy now** to change quantity. Neither flow sends, charges or persists anything.

## Run and build

Use Node 24 and npm in the folder containing `package.json`.

| Command                         | Purpose                                                             |
| ------------------------------- | ------------------------------------------------------------------- |
| `npm ci`                        | Install the exact versions in the lockfile                          |
| `npm run dev`                   | Start Vite on port 5173                                             |
| `npm run dev -- --host 0.0.0.0` | Start with LAN access on trusted Wi-Fi                              |
| `npm run build`                 | Type-check and build into `dist`                                    |
| `npm run preview`               | Serve the production build                                          |
| `npm run offline`               | Rebuild and write the standalone HTML one folder above this project |

The offline build uses a separate `.offline-dist` directory. The production build preloads the responsive hero image and primary fonts. Small screens and visitors who prefer reduced motion skip the desktop animation bundle.

## Sources and confirmation

Product data, reviews, contact information, comparison rows and calculator defaults are in `src/data.ts`. Photography, logo and collaborator marks are local WebP copies from [CAVE](https://caveao.com/). The hero and first gallery image are illustrative AI compositions based on CAVE’s original product photograph. The detail crop, engineering, purchase and menu views use the original unit image. The remaining room images are from CAVE. Airflow paths are conceptual.

- [Product page](https://caveao.com/air-orienter) lists ₹18,999. Confirm current price, delivery and installation charges before launch.
- [Homepage](https://caveao.com/) uses 150 W in the calculator and approximately 180 W for comparison. Confirm rated and typical power, measured airflow, water consumption, connection requirements and performance by climate. The calculator compares electricity costs only.
- The homepage booking form describes a ₹24 fee credited toward an order and confirmation within 24 hours. Confirm the demo length, credit conditions, service area and appointment availability. Time slots express preferences only.
- [Support](https://caveao.com/faqs) and [contact information](https://caveao.com/contact) inform the FAQ and footer. The published contact page number is used for WhatsApp. Some booking links on the original site use other numbers. Confirm the preferred routing and demo location.
- Confirm permissions for all images, attributed excerpts and the stated FIST – IIT Patna and KLE-CTIE Hubballi collaborations before any public use.

## Checks

Chrome testing covered 320×568, 360×800, 390×844, 412×915, 768×1024, 1024×768, 1366×768, 1440×900 and 1920×1080. Checks included responsive controls, simulated touch, keyboard operation, invalid and valid forms, totals, navigation, scrolling, calculator resets and reloads. Browser emulation does not establish behaviour on every physical phone.
