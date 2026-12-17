import { useState, useEffect } from "react";
import { useParams, useLocation } from "react-router-dom";
import { fetchOpenHouses, fetchPropertyDetail } from "../api/client";
import PropertyImageGallery from "../components/PropertyImageGallery";
import PropertyMap from "../components/PropertyMap";
import OpenHouseDisplay from "../components/OpenHouseDisplay";

function PropertyDetailPage() {

    const { id } = useParams();
    const passedProperty = useLocation().state?.propertyDetails;

    const [property, setProperty] = useState(passedProperty);
    const [openhouse, setOpenhouse] = useState([]);
    const [loadingState, setLoadingState] = useState(!passedProperty);
    const [errorState, setErrorState] = useState(null);

    useEffect(() => {

        let ignore = false;

        async function loadFunction() {
            try {
        
                setLoadingState(true);
                setErrorState(null);
        
                //Retrieves property detail if it wasn't passed through navigation 
                if(!property) {
                    const data = await fetchPropertyDetail(id);

                    if(!data) {
                        throw new Error("No data returned from fetchPropertyDetail!");
                    }

                    if(!ignore) {
                        setProperty(data);
                    }
                }
                
                //Retrieves open house information
                const openHouseData = await fetchOpenHouses(id);
                if(!openHouseData) {
                    throw new Error("No data returned from fetchOpenHouses!");
                }

                if(!ignore) {
                    setOpenhouse(openHouseData);
                }
        
            } catch(error) {
                if(!ignore) {
                    setErrorState("Can't load property details :(", error);
                }
            } finally {
                if(!ignore) {
                    setLoadingState(false);
                }
            }
        }   
                
        loadFunction();

        return () => {
            ignore = true;
        };

    }, [id, property]);


    if(loadingState) return <div>LOADING...</div>
    if(errorState) return (
        <>
        <div className="text-red-300">ERROR: {errorState}</div>
        <div>Unable to display property details!</div>
        </>
    )


    return(
        <>

            <div className="whole-property-details-page bg-rose-200 text-black">

                <PropertyImageGallery images={property.L_Photos}></PropertyImageGallery>

                <div className="property-text-padding pl-5 pr-5">
                    <div className="property-price-and-address mt-10 text-2xl text-center">
                        <div className="text-left inline-block">
                            <div>Price: ${property.L_SystemPrice || "N/A"}</div>
                            <div>Address: {property.L_Address || "N/A"}</div> 
                        </div>
                    </div>

                    <div className="property-stats flex flex-col mt-10">
                        <div className="font-bold">Stats</div>
                        <div className="text-left mx-auto">
                            <div>Beds: {property.L_Keyword2 || "N/A"}</div>
                            <div>Baths: {parseInt(property.LM_Dec_3) || "N/A"}</div>
                            <div>{property.LM_Int2_3 || "N/A"} sq ft</div>
                            <div>Year built: {property.YearBuilt || "N/A"}</div>
                        </div>
                    </div>

                    <div className="property-description mt-10">
                        <div className="font-bold">Description</div>
                        <div className="text-left">{property.L_Remarks || "N/A"}</div>
                    </div>

                    <div className="property-details mt-10">
                        <div className="font-bold">Property Details</div>
                        <div className="text-left inline-block">
                            <div>Property Type: {property.L_Type_ || "N/A"}</div>
                            <div>Status: {property.L_Status || "N/A"}</div>
                            <div>Lot Size: {property.LotSizeAcres || "N/A"} acres</div>
                            <div>Stories: {property.StoriesTotal || "N/A"}</div>
                            <div>Heating: {property.Heating || "N/A"}</div>
                            <div>Cooling: {property.Cooling || "N/A"}</div>
                            <div>Listing Agent: {property.ListAgentFullName || "N/A"}</div>
                            <div>Organization: {property.LO1_OrganizationName || "N/A"}</div>
                        </div>
                    </div>
                </div>

                {/*Only render map if there are coordinates*/}
                {property.LMD_MP_Latitude && property.LMD_MP_Longitude && (
                    <>
                        <PropertyMap lati={property.LMD_MP_Latitude} longi={property.LMD_MP_Longitude}></PropertyMap>
                    </>
                )} 

               
                {openhouse.length > 0 ? (
                    <div className="property-openhouse mt-20 mb-20">
                        <div className="font-bold mb-5">OPEN HOUSE INFORMATION</div>
                            <OpenHouseDisplay openhouse={openhouse[0]}></OpenHouseDisplay>
                    </div>
                ) : (
                    <div className="property-no-openhouse mt-20 mb-20 font-bold">No open houses scheduled</div>
                )}


            </div>
        </>

    )

}

export default PropertyDetailPage;