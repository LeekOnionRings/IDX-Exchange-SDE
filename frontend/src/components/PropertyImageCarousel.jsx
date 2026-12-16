import { useState } from "react";
import { ChevronLeft, ChevronRight } from "react-feather";
import PropertyCard from "./PropertyCard";

function PropertyImageCarousel({ property, images }) {

    const [current, setCurrent] = useState(0);

    //Renders card just once if there are no images
    const imageCount = Array.isArray(images) ? images.length : 0;
    if(!property) return null;

    const canGoPrev = current > 0;
    const canGoNext = current < imageCount - 1;

    const prevButtonPressed = () => {
        setCurrent((curr) => (curr === 0 ? imageCount.length - 1 : curr - 1));
    }
    const nextButtonPressed = () => {
        setCurrent((curr) => (curr === imageCount.length - 1 ? 0 : curr + 1));
    }

    //Building a property clone for PropertyCard
    const propertyWithCurrentImage = {
        ...property,
        L_Photos: JSON.stringify([images[current] ?? ""]),
    };

    return (
        <>

            <div className="overflow-hidden relative">

                {imageCount == 0 && (
                    <div className="flex absolute inset-x-auto inset-y-83 text-black font-bold">{current}/{imageCount}</div>
                )}
                {imageCount > 0 && (
                    <div className="flex absolute inset-x-auto inset-y-83 text-black font-bold">{current + 1}/{imageCount}</div>
                )}

                <PropertyCard property={propertyWithCurrentImage}></PropertyCard>

                <div className="absolute inset-0 flex items-center justify-between p-4 pointer-events-none">
                    <button 
                        className="p-1 rounded-full shadow bg-white-100 hover:bg-white pointer-events-auto"
                        onClick={(e) => {
                            e.stopPropagation();
                            prevButtonPressed();
                        }}
                        disabled={!canGoPrev}
                    >
                        <ChevronLeft size={40}></ChevronLeft>
                    </button>
                    <button 
                        className="p-1 rounded-full shadow bg-white-100 hover:bg-white pointer-events-auto"
                        onClick={(e) => {
                            e.stopPropagation();
                            nextButtonPressed();
                        }}
                        disabled={!canGoNext}
                    >
                        <ChevronRight size={40}></ChevronRight>
                    </button>
                </div>
            
            </div>
            
        </>
    )
    
}

export default PropertyImageCarousel;

