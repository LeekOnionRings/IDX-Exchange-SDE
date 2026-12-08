import { useState } from "react";


function PropertyMap(lati, longi) {

    const latitude = lati.lat;
    //console.log("Console.", latitude);
    const longitude = lati.long;
    //console.log(longitude)
    const apiKey = import.meta.env.VITE_GOOGLE_MAPS_API_KEY;
    const apiSrc = `https://www.google.com/maps/embed/v1/place?key=${apiKey}&q=${latitude},${longitude}&zoom=15`

    return(
        <>
        <iframe
            className="w-450 h-250"
            src={apiSrc}
        >
        </iframe>
        </>
    )

}

export default PropertyMap;