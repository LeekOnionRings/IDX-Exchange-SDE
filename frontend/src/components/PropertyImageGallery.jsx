import { useState, useEffect, useCallback } from "react";
import { ChevronLeft, ChevronRight } from "react-feather";


function PropertyImageGallery({ images }) {

    const placeholderImage = "https://www.nist.gov/sites/default/files/images/2025/05/09/No%20Photo%20Available.png";
    const onImageError = (e) => {
        e.target.src = placeholderImage;
    }

    //Parsing JSON string
    let photoArray = [];
    try{
        photoArray = JSON.parse(images ?? "[]");
        if(!Array.isArray(photoArray)) {
            photoArray = [];
        }
    } catch(e) {
        console.error("Invalid L_Photos JSON: ", e);
    }

    const [isLightboxOpen, setIsLightboxOpen] = useState(false);
    const openLightbox = () => setIsLightboxOpen(true);
    const closeLightbox = () => setIsLightboxOpen(false);

    //Main image
    const [current, setCurrent] = useState(0);
    const imageCount = photoArray.length;
    const mainImage = photoArray[current] || placeholderImage;

    //Navigation buttons after opening lightbox
    const prevButtonPressed = useCallback(() => {
        setCurrent((curr) => (curr === 0 ? imageCount - 1 : curr - 1));
    }, [imageCount]);
    const nextButtonPressed = useCallback(() => {
        setCurrent((curr) => (curr === imageCount - 1 ? 0 : curr + 1));
    }, [imageCount]);

    useEffect(() => {

        if(!isLightboxOpen) return;

        const handleKeyDown = (e) => {
            if(e.key === "Escape") {
                closeLightbox();
            }
            if(e.key === "ArrowLeft") {
                prevButtonPressed();
            }
            if(e.key === "ArrowRight") {
                nextButtonPressed();
            }
        }

        window.addEventListener("keydown", handleKeyDown);
        return () => {
            window.removeEventListener("keydown", handleKeyDown);
        };

    }, [isLightboxOpen, imageCount, nextButtonPressed, prevButtonPressed])


    return(
        <>

            {/*Main Image*/}
            <img 
                src={mainImage ? mainImage : placeholderImage}
                onError={onImageError}
                className="flex border w-150 h-150 mt-20 mx-auto my-auto justify-center items-center cursor-pointer"
                onClick={openLightbox}
            ></img>

            {/*Thumbnail Strip*/}
            {imageCount > 0 && (
                <>
                    <div className="flex overflow-x-auto">
                        {photoArray.map((src, index) => (
                            <img 
                                key={index}
                                src={src}
                                onError={onImageError}
                                className={`h-20 w-20 object-cover cursor-pointer border ${
                                    index === current ? "border-primary" : "border-gray-300"
                                }`}
                                onClick={() => {setCurrent(index)}}
                            >
                            </img>
                        ))}
                    </div>
                
                </>

            )}

            {/*Lightbox and navigation*/}
            {isLightboxOpen && (
                
                <>

                <div
                    className="flex fixed inset-0 bg-black/80 items-center justify-center"
                    onClick={closeLightbox}
                >
                    <img 
                        src={mainImage}
                        className="max-w-screen max-h-screen object-contain"
                        onClick={(e) => e.stopPropagation()}
                    ></img>

                    <button 
                        className="absolute p-1 mr-200 rounded-full shadow bg-white-100 hover:bg-white"
                        onClick={(e) => {
                            e.stopPropagation();
                            prevButtonPressed();
                        }}
                        disabled={imageCount <= 1}
                    >
                        <ChevronLeft size={40}></ChevronLeft>
                    </button>
                    <button 
                        className="absolute p-1 ml-200 rounded-full shadow bg-white-100 hover:bg-white"
                        onClick={(e) => {
                            e.stopPropagation();
                            nextButtonPressed();
                        }}
                        disabled={imageCount <= 1}
                    >
                        <ChevronRight size={40}></ChevronRight>
                    </button>
                    </div>
                
                </>
            
            )}

        
        </>
    )

}


export default PropertyImageGallery;