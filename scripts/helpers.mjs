// error messages need to be returned in JSON format
const jsonMessage = (msg) => {
    return { message : msg };
};

// return the matches or JSON error msg if no matches
const returnMatches = (resp, matches, msg) => {
    if (matches.length > 0) {
        resp.json(matches);
    } else {
        resp.json(jsonMessage(msg));
    }
};

export {
    jsonMessage,
    returnMatches
};