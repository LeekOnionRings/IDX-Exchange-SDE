import { fireEvent, render, screen } from "@testing-library/react";
import "@testing-library/jest-dom";
import PropertyFilters from "./PropertyFilters";


jest.mock("./PropertySort", () => {
    return function MockPropertySort() {
        return <div>Property Sort</div>;
    };
});


describe("PropertyFilters Component", () => {

    let query;
    let setQuery;
    let setSearchTrigger;
    let setCurrentPage;
    let setAppliedQuery;

    beforeEach(() => {
        query = {
            city: "",
            zipcode: "",
            minPrice: "",
            maxPrice: "",
            beds: "",
            baths: "",
            offset: 0,
            sortBy: "",
            sortOrder: "ASC"
        };

        setQuery = jest.fn();
        setSearchTrigger = jest.fn();
        setCurrentPage = jest.fn();
        setAppliedQuery = jest.fn();
    });


    test("renders all filter inputs", () => {
        render(
            <PropertyFilters
                query={query}
                setQuery={setQuery}
                setSearchTrigger={setSearchTrigger}
                setCurrentPage={setCurrentPage}
                setAppliedQuery={setAppliedQuery}
            />
        );

        expect(screen.getByLabelText("City")).toBeInTheDocument();
        expect(screen.getByLabelText("Zipcode")).toBeInTheDocument();
        expect(screen.getByLabelText("Minimum Price")).toBeInTheDocument();
        expect(screen.getByLabelText("Maximum Price")).toBeInTheDocument();
        expect(screen.getByLabelText("Beds")).toBeInTheDocument();
        expect(screen.getByLabelText("Baths")).toBeInTheDocument();

        expect(screen.getByText("SEARCH")).toBeInTheDocument();
        expect(screen.getByText("CLEAR")).toBeInTheDocument();
    });


    test("calls onSearch with correct values", () => {
        const updatedQuery = {
            ...query,
            city: "Irvine",
            zipcode: "92618",
            minPrice: "1000000",
            maxPrice: "1500000",
            beds: 3,
            baths: 2
        };

        query = updatedQuery;

        render(
            <PropertyFilters
                query={query}
                setQuery={setQuery}
                setSearchTrigger={setSearchTrigger}
                setCurrentPage={setCurrentPage}
                setAppliedQuery={setAppliedQuery}
            />
        );

        fireEvent.click(screen.getByText("SEARCH"));

        const expectedQuery = {
            ...updatedQuery,
            sortBy: "",
            sortOrder: "ASC"
        };

        expect(setQuery).toHaveBeenCalledWith(expectedQuery);
        expect(setAppliedQuery).toHaveBeenCalledWith(expectedQuery);
        expect(setCurrentPage).toHaveBeenCalledWith(1);

        expect(setSearchTrigger).toHaveBeenCalled();
    });


    test("resets all filters when clear button is clicked", () => {
        query = {
            city: "Irvine",
            zipcode: "92618",
            minPrice: "1000000",
            maxPrice: "1500000",
            beds: 3,
            baths: 2,
            offset: 20,
            sortBy: "price",
            sortOrder: "DESC"
        };

        render(
            <PropertyFilters
                query={query}
                setQuery={setQuery}
                setSearchTrigger={setSearchTrigger}
                setCurrentPage={setCurrentPage}
                setAppliedQuery={setAppliedQuery}
            />
        );

        fireEvent.click(screen.getByText("CLEAR"));

        const clearedQuery = {
            ...query,
            city: "",
            zipcode: "",
            minPrice: "",
            maxPrice: "",
            beds: "",
            baths: "",
            offset: 0,
            sortBy: "",
            sortOrder: "ASC"
        };

        expect(setQuery).toHaveBeenCalledWith(clearedQuery);
        expect(setAppliedQuery).toHaveBeenCalledWith(clearedQuery);
        expect(setCurrentPage).toHaveBeenCalledWith(1);

        expect(setSearchTrigger).toHaveBeenCalled();
    });

});

