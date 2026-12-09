import {readFile} from "fs/promises";

// these variables are local to the module
const artistsFilename = process.env.ARTISTSFILE;
const galleriesFilename = process.env.GALLERIESFILE;
const paintingsFilename = process.env.PAINTINGSFILE;
// ES6 modules don't have access to __dirname global
const artistsPath = new URL('../data/' + artistsFilename, import.meta.url);
const galleriesPath = new URL('../data/' + galleriesFilename, import.meta.url);
const paintingsPath = new URL('../data/' + paintingsFilename, import.meta.url);
const encoding = 'utf8';

// this will be available to users of this module
let artists;
let galleries;
let paintings;

try {
    const jsonData = await readFile(artistsPath, encoding);
    artists = JSON.parse(jsonData);
} catch {
    console.log('error reading json file');
}

try {
    const jsonData = await readFile(galleriesPath, encoding);
    galleries = JSON.parse(jsonData);
} catch {
    console.log('error reading json file');
}

try {
    const jsonData = await readFile(paintingsPath, encoding);
    paintings = JSON.parse(jsonData);
} catch {
    console.log('error reading json file');
}

// here we indicate which identifier will be public
export {
    artists,
    galleries,
    paintings
};