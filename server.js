import express from 'express';
import { handleAllArtists, handleArtistsByCountry } from './scripts/artist-router.mjs';
import { handleAllGalleries, handleGalleriesByCountry } from './scripts/gallery-router.mjs';
import { handleAllPaintings, handleSinglePainting, handlePaintingsByGallery, handlePaintingsByArtist, handlePaintingsByColor, handlePaintingsByTitle, handlePaintingsByYear } from './scripts/painting-router.mjs';

// create an express app
const app = express();

//set up route handling for artists
handleAllArtists(app);
handleArtistsByCountry(app);

// set up route handling for galleries
handleAllGalleries(app);
handleGalleriesByCountry(app);

// set up route handling for paintings
handleAllPaintings(app);
handleSinglePainting(app);
handlePaintingsByGallery(app);
handlePaintingsByArtist(app);
handlePaintingsByColor(app);
handlePaintingsByTitle(app);
handlePaintingsByYear(app);

// use express to listen to port
let port = process.env.PORT;
app.listen(port, () => {
    console.log("Server running at port= " + port);
});