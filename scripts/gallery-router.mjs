import { galleries } from "./data-provider.mjs";
import { returnMatches } from "./helpers.mjs";

// return all the galleries
const handleAllGalleries = (app) => {
    app.get('/api/galleries', (req, resp) => {resp.json(galleries)});
};

// return all the galleries from the supplied country
const handleGalleriesByCountry = (app) => {
    app.get('/api/galleries/:country', (req, resp) => {

        //change the user supplied country to lower case
        const country = req.params.country.toLowerCase();
        const matches = galleries.filter(obj => obj.GalleryCountry.toLowerCase() === country);
        returnMatches(resp, matches, `No galleries from ${req.params.country} found.`);
    });
};

export {
    handleAllGalleries,
    handleGalleriesByCountry
};