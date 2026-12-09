import { artists } from "./data-provider.mjs";
import { returnMatches } from "./helpers.mjs";

// return all the artists
const handleAllArtists = (app) => {
    app.get('/api/artists', (req, resp) => {resp.json(artists)});
};

// return all the artists from the supplied country
const handleArtistsByCountry = (app) => {
    app.get('/api/artists/:country', (req, resp) => {

        //change the user supplied country to lower case
        const country = req.params.country.toLowerCase();
        const matches = artists.filter(obj => obj.Nationality.toLowerCase() === country);
        returnMatches(resp, matches, `No artists from ${req.params.country} found.`);
    });
};

export {
    handleAllArtists,
    handleArtistsByCountry
};