# COMP 3612(A3): Node-Based Web API
## Overview
This project is an API for querying art data: artists, paintings, and galleries. Paintings can be searched by ID, gallery, artist, year range, title, or dominant color. Artists and galleries can be searched by country. All the data is returned in JSON format.

![Node.js](https://img.shields.io/badge/Node.js-24.14.1-339933?logo=nodedotjs&logoColor=white)
![Express](https://img.shields.io/badge/Express-5.3.0-blue?logo=express&logoColor=white)
[![Deployed on Vercel](https://img.shields.io/badge/Deployed%20on-Vercel-black?logo=vercel&logoColor=white)](https://comp-3612-assign3.vercel.app/api/paintings)

## API Routes
| Route | Description |
|---|---|
| `/api/paintings` | Returns all paintings |
| `/api/painting/:id` | Returns the painting whose id matches the provided id |
| `/api/painting/gallery/:id` | Returns the paintings whose gallery id matches the provided id |
| `/api/painting/artist/:id` | Returns the paintings whose artist id matches the provided id |
| `/api/painting/year/:min/:max` | Returns the paintings whose yearOfWork is between the two values (includes both the min and max year) |
| `/api/painting/title/:text` | Returns the paintings whose title contains the text (case insensitive) |
| `/api/painting/color/:name` | Returns the paintings with a dominant color of that name (case insensitive) |
| `/api/artists` | Returns all artists |
| `/api/artists/:country` | Returns the artists from the specified country (case insensitive) |
| `/api/galleries` | Returns all galleries |
| `/api/galleries/:country` | Returns the galleries from the specified country (case insensitive) |

## Test Links
- [/api/paintings](https://comp-3612-assign3.vercel.app/api/paintings)
- [/api/painting/433](https://comp-3612-assign3.vercel.app/api/painting/433)
- [/api/painting/43374534856](https://comp-3612-assign3.vercel.app/api/painting/43374534856)
- [/api/painting/gallery/7](https://comp-3612-assign3.vercel.app/api/painting/gallery/7)
- [/api/painting/gallery/43374534856](https://comp-3612-assign3.vercel.app/api/painting/gallery/43374534856)
- [/api/painting/artist/106](https://comp-3612-assign3.vercel.app/api/painting/artist/106)
- [/api/painting/artist/43374534856](https://comp-3612-assign3.vercel.app/api/painting/artist/43374534856)
- [/api/painting/year/1850/1900](https://comp-3612-assign3.vercel.app/api/painting/year/1850/1900)
- [/api/painting/year/2200/2400](https://comp-3612-assign3.vercel.app/api/painting/year/2200/2400)
- [/api/painting/title/self](https://comp-3612-assign3.vercel.app/api/painting/title/self)
- [/api/painting/title/dfjkghdfkgh](https://comp-3612-assign3.vercel.app/api/painting/title/dfjkghdfkgh)
- [/api/painting/color/NAPA](https://comp-3612-assign3.vercel.app/api/painting/color/NAPA)
- [/api/painting/color/coffee%20bean](https://comp-3612-assign3.vercel.app/api/painting/color/coffee%20bean)
- [/api/painting/color/kcvhvxchbkcj](https://comp-3612-assign3.vercel.app/api/painting/color/kcvhvxchbkcj)
- [/api/artists](https://comp-3612-assign3.vercel.app/api/artists)
- [/api/artists/Netherlands](https://comp-3612-assign3.vercel.app/api/artists/Netherlands)
- [/api/artists/sdfjjsdf](https://comp-3612-assign3.vercel.app/api/artists/sdfjjsdf)
- [/api/galleries](https://comp-3612-assign3.vercel.app/api/galleries)
- [/api/galleries/france](https://comp-3612-assign3.vercel.app/api/galleries/france)
- [/api/galleries/kcvhvxchbkcj](https://comp-3612-assign3.vercel.app/api/galleries/kcvhvxchbkcj)

## Project Files
| File | Description |
|---|---|
| `server.js` | Starts the server and sets up the routes. |
| `scripts/data-provider.mjs` | Reads the JSON data files. |
| `scripts/helpers.mjs` | Helper functions that return matches or a JSON error message. |
| `scripts/artist-router.mjs` | Handles the artist routes. |
| `scripts/gallery-router.mjs` | Handles the gallery routes. |
| `scripts/painting-router.mjs` | Handles the painting routes. |
| `config.env` | Port and data file names. |
