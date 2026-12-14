import { useState, useEffect } from "react";
import { useParams, useLocation } from "react-router-dom";
import { fetchPropertyDetail } from "../api/client";
import PropertyImageGallery from "../components/PropertyImageGallery";
import PropertyMap from "../components/PropertyMap";
import OpenHouseDisplay from "../components/OpenHouseDisplay";

function PropertyDetailPage() {

    const { id } = useParams();
    const passedProperty = useLocation().state?.propertyDetails;

    const [property, setProperty] = useState(passedProperty);
    const [loadingState, setLoadingState] = useState(!passedProperty);
    const [errorState, setErrorState] = useState(null);

    useEffect(() => {

        if(property) {
            return;
        }

        async function loadFunction() {
            try {
        
                setLoadingState(true);
                setErrorState(null);
        
                //Retrieves property detail
                const data = await fetchPropertyDetail(id);
                if(!data) {
                    throw new Error("No data returned from fetchPropertyDetail!");
                }
                
                setProperty(data);
        
            } catch(error) {
                setErrorState("Can't load property details :(", error);
            } finally {
                setLoadingState(false);
            }
        }   
                
        loadFunction();

    }, [id]);


    if(loadingState) return <div>LOADING...</div>
    if(errorState) return (
        <>
        <div className="text-red-300">ERROR: {errorState}</div>
        <div>Unable to display property details!</div>
        </>
    )


    return(
        <>

            <div className="wholePage bg-rose-200 text-black">

                <PropertyImageGallery property={property} images={property.L_Photos}></PropertyImageGallery>

                <div className="mt-10">Price: ${property.L_SystemPrice}</div>
                <div>Address: {property.L_Address}</div>

                <div className="flex flex-col">
                    STATS:
                    <div>Beds: {property.L_Keyword2}</div>
                    <div>Baths: {parseInt(property.LM_Dec_3)}</div>
                    <div>{property.LM_Int2_3} sq ft</div>
                    <div>Year built: {property.YearBuilt}</div>
                </div>

                <div>Description: {property.L_Remarks}</div>

                {/*Only render map if there are coordinates*/}
                {property.LMD_MP_Latitude && property.LMD_MP_Longitude && (
                    <>
                        <PropertyMap lati={property.LMD_MP_Latitude} longi={property.LMD_MP_Longitude}></PropertyMap>
                    </>
                )} 

                <OpenHouseDisplay></OpenHouseDisplay>   


            </div>
        </>

    )

}

export default PropertyDetailPage;