import PropertyCard from "../components/PropertyCard";
import PropertyFilters from "../components/PropertyFilters";
import Pagination from "../components/Pagination";
import { fetchProperties } from "../api/client";
import { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import PropertyImageCarousel from "../components/PropertyImageCarousel";

function ListingsPage() {

    const [properties, setProperties] = useState([]);
    const [total, setTotal] = useState(0);
    const [loadingState, setLoadingState] = useState(true);
    const [errorState, setErrorState] = useState(null);

    //Query stores user's current selections in the input fields
    const [query, setQuery] = useState({
        city: '',
        zipcode: '',
        minPrice: '',
        maxPrice: '',
        beds: '',
        baths: '',
        limit: 20,
        offset: 0,
        sortBy: '',
        sortOrder: 'ASC'
    });

    //The actual query used for API requests
    const [appliedQuery, setAppliedQuery] = useState({
        city: '',
        zipcode: '',
        minPrice: '',
        maxPrice: '',
        beds: '',
        baths: '',
        limit: 20,
        offset: 0,
        sortBy: '',
        sortOrder: 'ASC'
    });

    //Pagination variables
    const [currentPage, setCurrentPage] = useState(1);
    const [itemsPerPage] = useState(20);
    const [isPaginationHidden, setIsPaginationHidden] = useState(false);
    const allPages = Math.ceil(total/itemsPerPage);
    
    const onPageChange = (page) => {
        setCurrentPage(page);
    }

    //Filter variables
    const [searchTrigger, setSearchTrigger] = useState(0);

    //Navigating to other pages
    const navigate = useNavigate();
    const navigateToDetailsPage = (id, prop) => {
        navigate(`/property/${id}`, 
            {state: {
                propertyDetails: prop
            }}
        );
    }


    useEffect(() => {

        let ignore = false;

        async function loadFunction() {
            try {

                setLoadingState(true);
                setErrorState(null);
                setIsPaginationHidden(false);

                //Cleans query so empty filter values aren't sent to API
                const cleanedQuery = Object.fromEntries(
                    Object.entries(appliedQuery).filter(
                        ([key, value]) => 
                            value !== '' && 
                            value !== null && 
                            value !== undefined
                    )
                );
                cleanedQuery.limit = itemsPerPage;
                cleanedQuery.offset = (currentPage - 1) * itemsPerPage;

                //Gets the properties and sets them with setProperties and setTotal
                const data = await fetchProperties(cleanedQuery);
                if(!data) {
                    throw new Error("No data returned from fetchProperties!");
                }

                //Only update state if this is the latest effect
                if (!ignore) {
                    setProperties(data.results);
                    setTotal(data.total);
                    //return;
                }

            } catch(error) {
                if(!ignore) {
                    setErrorState("Can't load properties :(", error);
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

    }, [searchTrigger, currentPage]);


    if(loadingState) return <div>LOADING...</div>
    if(errorState) return (
        <>
        <PropertyFilters query={query} setQuery={setQuery} setSearchTrigger={setSearchTrigger} setCurrentPage={setCurrentPage} setAppliedQuery={setAppliedQuery}></PropertyFilters>
        <div className="text-red-300">ERROR: {errorState}</div>
        <div>Please enter valid input!</div>
        </>
    )
    

    return(
        
        <>


        {!loadingState && !errorState && properties.length === 0 && (
            <>
            <PropertyFilters query={query} setQuery={setQuery} setSearchTrigger={setSearchTrigger} setCurrentPage={setCurrentPage} setAppliedQuery={setAppliedQuery}></PropertyFilters>
            <div>Showing {properties.length} of {total} properties</div>
            <div>No properties available! Try searching for something else!</div>
            </>
        )}


        {/*Hides pagination if there's only 1 page*/}
        {!loadingState && !errorState && properties.length > 0 && isPaginationHidden && (
            <>

            <PropertyFilters query={query} setQuery={setQuery} setSearchTrigger={setSearchTrigger} setCurrentPage={setCurrentPage} setAppliedQuery={setAppliedQuery}></PropertyFilters>

            <div>Showing {(currentPage - 1) * itemsPerPage + 1}-{properties.length} of {total} properties</div>
            
                <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
                    {properties.map((prop) => {

                        let photoArray = [];
                        try{
                            photoArray = JSON.parse(prop.L_Photos ?? "[]");
                            photoArray = photoArray.filter(
                                (src) => typeof src === "string" && !src.includes("DOCUMENT-Pdf")
                            );
                        } catch(e) {
                            console.error("Invalid L_Photos JSON: ", e);
                        }

                        return(
                        <div 
                            key={prop.id}
                            onClick={() => navigateToDetailsPage(prop.L_ListingID, prop)} 
                            className="cursor-pointer"
                        >
                            <PropertyImageCarousel property={prop} images={photoArray}></PropertyImageCarousel>
                        </div>
                        );
                    })}
                </div>

            </>
        )} 


        {!loadingState && !errorState && properties.length > 0 && !isPaginationHidden && (
            <>

            <PropertyFilters query={query} setQuery={setQuery} setSearchTrigger={setSearchTrigger} setCurrentPage={setCurrentPage} setAppliedQuery={setAppliedQuery}></PropertyFilters>

            <div>Showing {(currentPage - 1) * itemsPerPage + 1}-{((currentPage - 1) * itemsPerPage + properties.length)} of {total} properties</div>
            
                <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
                    {properties.map((prop) => {

                        let photoArray = [];
                        try{
                            photoArray = JSON.parse(prop.L_Photos ?? "[]");
                            photoArray = photoArray.filter(
                                (src) => typeof src === "string" && !src.includes("DOCUMENT-Pdf")
                            );
                        } catch(e) {
                            console.error("Invalid L_Photos JSON: ", e);
                        }

                        return(
                        <div 
                            key={prop.id}
                            onClick={() => navigateToDetailsPage(prop.L_ListingID, prop)} 
                            className="cursor-pointer"
                        >
                            <PropertyImageCarousel property={prop} images={photoArray}></PropertyImageCarousel>
                        </div>
                        );

                    })}
                </div>
            
            <Pagination currentPage={currentPage} totalPages={allPages} onPageChange={onPageChange} setIsPaginationHidden={setIsPaginationHidden}></Pagination>

            </>
        )} 
    

        </>
        
    )


}


export default ListingsPage;