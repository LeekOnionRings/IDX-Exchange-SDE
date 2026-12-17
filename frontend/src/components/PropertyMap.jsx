function PropertyMap( {lati, longi} ) {

    if(lati == null || longi == null || lati === "" || longi === "" || Number(lati) === 0 || Number(longi) === 0) {
        return null;
    }
    const latitude = lati;
    const longitude = longi;

    const apiKey = import.meta.env.VITE_GOOGLE_MAPS_API_KEY;
    const apiSrc = `https://www.google.com/maps/embed/v1/place?key=${apiKey}&q=${latitude},${longitude}&zoom=15`
    const directions = `https://www.google.com/maps/dir/?api=1&destination=${latitude},${longitude}`;

    return(

        <>
        <div className="mt-20 text-left">
            
            <a
                href={directions}
                target="_blank"
                className="text-sky-600 font-bold hover:underline"
            >
                GET DIRECTIONS HERE
            </a>

            <iframe
                className="object-contain w-250 h-250"
                src={apiSrc}
            >
            </iframe>

        </div>
        </>

    )

}

export default PropertyMap;