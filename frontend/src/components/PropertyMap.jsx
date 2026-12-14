import { useState } from "react";


function PropertyMap( {lati, longi} ) {

    const latitude = lati;
    const longitude = longi;

    console.log("Latitude: ", latitude);
    console.log("Longitude: ", longitude);

    const apiKey = import.meta.env.VITE_GOOGLE_MAPS_API_KEY;
    const apiSrc = `https://www.google.com/maps/embed/v1/place?key=${apiKey}&q=${latitude},${longitude}&zoom=15`

    return(
        <>
        <iframe
            className="object-contain w-250 h-250"
            src={apiSrc}
        >
        </iframe>
        </>
    )

}

export default PropertyMap;