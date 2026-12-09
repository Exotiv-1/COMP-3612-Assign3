import { paintings } from "./data-provider.mjs";
import { returnMatches } from "./helpers.mjs";

// return all the paintings
const handleAllPaintings = (app) => {
    app.get('/api/paintings', (req, resp) => {resp.json(paintings)});
};

// return just the painting whose id matches the supplied id
const handleSinglePainting = (app) => {
    app.get('/api/painting/:id', (req, resp) => {
        const idToFind = req.params.id;
        const matches = paintings.filter(obj => obj.paintingID == idToFind);
        returnMatches(resp, matches, `Painting ${idToFind} not found.`);
    });
};

// return all the paintings whose gallery id matches the supplied id
const handlePaintingsByGallery = (app) => {
    app.get('/api/painting/gallery/:id', (req, resp) => {
        const idToFind = req.params.id;
        const matches = paintings.filter(obj => obj.gallery.galleryID == idToFind);
        returnMatches(resp, matches, `No paintings for gallery ${idToFind} found.`);
    });    
};

// return all the paintings whose artist id matches the supplied id
const handlePaintingsByArtist = (app) => {
    app.get('/api/painting/artist/:id', (req, resp) => {
        const idToFind = req.params.id;
        const matches = paintings.filter(obj => obj.artist.artistID == idToFind);
        returnMatches(resp, matches, `No paintings for artist ${idToFind} found.`);
    });    
};

// return all the paintings whose year is between the two supplied values
const handlePaintingsByYear = (app) => {
    app.get('/api/painting/year/:min/:max', (req, resp) => {
        const min = req.params.min;
        const max = req.params.max;
        const matches = paintings.filter(obj => obj.yearOfWork >= min && obj.yearOfWork <= max);
        returnMatches(resp, matches, `No paintings between the years ${min} and ${max} found.`);
    });    
};

// return all the paintings whose title contains the supplied text
const handlePaintingsByTitle = (app) => {
    app.get('/api/painting/title/:text', (req, resp) => {
        const text = req.params.text.toLowerCase();
        const matches = paintings.filter(obj => obj.title.toLowerCase().includes(text));
        returnMatches(resp, matches, `No painting titles contain ${req.params.text}.`);
    });    
};

// return all the paintings that have the dominant color with the supplied name
const handlePaintingsByColor = (app) => {
    app.get('/api/painting/color/:name', (req, resp) => {
        const name = req.params.name.toLowerCase();
        const matches = paintings.filter(obj => {
            const matchingColors = obj.details.annotation.dominantColors.filter(c => c.name.toLowerCase() === name);
            return matchingColors.length > 0;
        });
        returnMatches(resp, matches, `No paintings with the color ${req.params.name} found.`);
    });    
};

export {
    handleAllPaintings,
    handleSinglePainting,
    handlePaintingsByGallery,
    handlePaintingsByArtist,
    handlePaintingsByYear,
    handlePaintingsByColor,
    handlePaintingsByTitle
};
