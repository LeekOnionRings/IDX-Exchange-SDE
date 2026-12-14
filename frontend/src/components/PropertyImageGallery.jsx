import { useState, useEffect } from "react";
import { ChevronLeft, ChevronRight } from "react-feather";


function PropertyImageGallery({ property, images }) {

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

    //Main image
    const [mainImage, setMainImage] = useState(
        photoArray.length > 0 ? photoArray[0] : placeholderImage
    )

    const [isLightboxOpen, setIsLightboxOpen] = useState(false);
    const openLightbox = () => setIsLightboxOpen(true);
    const closeLightbox = () => setIsLightboxOpen(false);

    const [current, setCurrent] = useState(0);
    const imageCount = photoArray.length;

    //Navigation buttons after opening lightbox
    const canGoPrev = current > 0;
    const canGoNext = current < imageCount - 1;
    const prevButtonPressed = () => {
        setCurrent((curr) => (curr === 0 ? imageCount - 1 : curr - 1));
    }
    const nextButtonPressed = () => {
        setCurrent((curr) => (curr === imageCount - 1 ? 0 : curr + 1));
    }

    useEffect(() => {
        if(photoArray[current]) {
            setMainImage(photoArray[current]);
        }
    }, [current, photoArray])


    return(
        <>

            {/*Main Image*/}
            <img 
                src={mainImage ? mainImage : placeholderImage}
                onError={onImageError}
                className="flex border mx-10 my-10 justify-center items-center cursor-pointer"
                onClick={() => openLightbox(mainImage)}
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
                                onClick={() => {
                                        setCurrent(index);
                                        setMainImage(src);
                                    }
                                }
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
                    onKeyDown={(e) => {
                        if(e.key === "Escape") {
                            closeLightbox();
                        }
                    }}
                >
                    <img 
                        src={mainImage}
                        className="max-w-screen max-h-screen object-contain"
                    ></img>

                    <button 
                        className="absolute p-1 mr-200 rounded-full shadow bg-white-100 hover:bg-white"
                        onClick={(e) => {
                            e.stopPropagation();
                            prevButtonPressed();
                        }}
                        disabled={!canGoPrev}
                    >
                        <ChevronLeft size={40}></ChevronLeft>
                    </button>
                    <button 
                        className="absolute p-1 ml-200 rounded-full shadow bg-white-100 hover:bg-white"
                        onClick={(e) => {
                            e.stopPropagation();
                            nextButtonPressed();
                        }}
                        disabled={!canGoNext}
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