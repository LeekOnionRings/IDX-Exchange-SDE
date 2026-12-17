import { render, screen, fireEvent } from "@testing-library/react";
import "@testing-library/jest-dom";
import PropertyCard from "./PropertyCard";


describe("PropertyCard Component", () => {

    const mockProperty = {
        L_Photos: JSON.stringify(["https://example.com/house.jpg"]),
        L_SystemPrice: 750000,
        L_Address: "128 Full Sun",
        L_City: "Irvine",
        L_State: "CA",
        L_Zip: "92618",
        L_Keyword2: 3,
        LM_Dec_3: "2",
        LM_Int2_3: 1800
    };


    test("renders property data properly", () => {
        render(<PropertyCard property={mockProperty} />);

        expect(screen.getByText("$750000")).toBeInTheDocument();
        expect(screen.getByText("128 Full Sun")).toBeInTheDocument();
        expect(screen.getByText("Irvine, CA 92618")).toBeInTheDocument();
        expect(screen.getByText("3 beds")).toBeInTheDocument();
        expect(screen.getByText("2 baths")).toBeInTheDocument();
        expect(screen.getByText("1800 sq ft")).toBeInTheDocument();
    });


    test("renders the first property image", () => {
        render(<PropertyCard property={mockProperty} />);

        const image = screen.getByAltText("Property");

        expect(image).toHaveAttribute(
            "src",
            "https://example.com/house.jpg"
        );
    });


    test("renders placeholder image when no photos are available", () => {
        const propertyWithoutPhotos = {
            ...mockProperty,
            L_Photos: "[]"
        };
        render(<PropertyCard property={propertyWithoutPhotos} />);

        const image = screen.getByAltText("Property");
        expect(image).toHaveAttribute(
            "src",
            "https://www.nist.gov/sites/default/files/images/2025/05/09/No%20Photo%20Available.png"
        );
    });


    test("renders placeholder when first photo is a PDF", () => {
        const propertyWithPdf = {
            ...mockProperty,
            L_Photos: JSON.stringify([
                "DOCUMENT-Pdf-example.pdf"
            ])
        };
        render(<PropertyCard property={propertyWithPdf} />);

        const image = screen.getByAltText("Property");
        expect(image).toHaveAttribute(
            "src",
            "https://www.nist.gov/sites/default/files/images/2025/05/09/No%20Photo%20Available.png"
        );
    });


    test("displays placeholder when image fails to load", () => {
        render(<PropertyCard property={mockProperty} />);
        
        const image = screen.getByAltText("Property");
        expect(image).toHaveAttribute(
            "src",
            "https://example.com/house.jpg"
        );

        fireEvent.error(image);
        expect(image).toHaveAttribute(
            "src",
            "https://www.nist.gov/sites/default/files/images/2025/05/09/No%20Photo%20Available.png"
        );
    });
    

    //Clicking navigates to detail page -- this is handled inside ListingsPage.jsx (and ListingsPage.test.jsx)

});
