import { render, screen, fireEvent } from '@testing-library/react';
import Pagination from './Pagination';


describe("Pagination Component", () => {

    let onPageChange;
    let setIsPaginationHidden;

    beforeEach(() => {
        onPageChange = jest.fn();
        setIsPaginationHidden = jest.fn();

        window.scrollTo = jest.fn();
    });


    test("renders first, middle, and last pages", () => {
        render(
            <Pagination
                currentPage={3}
                totalPages={5}
                onPageChange={onPageChange}
                setIsPaginationHidden={setIsPaginationHidden}
            />
        );

        expect(screen.getByText("1")).toBeInTheDocument();
        expect(screen.getByText("2")).toBeInTheDocument();
        expect(screen.getByText("3")).toBeInTheDocument();
        expect(screen.getByText("4")).toBeInTheDocument();
        expect(screen.getByText("5")).toBeInTheDocument();
    });


    test("ellipsis rendering", () => {
        render(
            <Pagination
                currentPage={5}
                totalPages={10}
                onPageChange={onPageChange}
                setIsPaginationHidden={setIsPaginationHidden}
            />
        );

        const ellipses = screen.getAllByText("...");
        expect(ellipses).toHaveLength(2);
    });


    test("clicking a page number calls onPageChange", () => {
        render(
            <Pagination
                currentPage={2}
                totalPages={5}
                onPageChange={onPageChange}
                setIsPaginationHidden={setIsPaginationHidden}
            />
        );

        fireEvent.click(screen.getByText("3"));

        expect(onPageChange).toHaveBeenCalledWith(3);
        expect(window.scrollTo).toHaveBeenCalledWith(0, 0);
    });


    test("navigates to the previous and next pages", () => {
        render(
            <Pagination
                currentPage={3}
                totalPages={5}
                onPageChange={onPageChange}
                setIsPaginationHidden={setIsPaginationHidden}
            />
        );

        fireEvent.click(screen.getByText("<"));
        expect(onPageChange).toHaveBeenCalledWith(2);

        fireEvent.click(screen.getByText(">"));
        expect(onPageChange).toHaveBeenCalledWith(4);
    });


    test("arrows disabled when at first or last page", () => {
        const { rerender } = render(
            <Pagination
                currentPage={1}
                totalPages={10}
                onPageChange={onPageChange}
                setIsPaginationHidden={setIsPaginationHidden}
            />
        );

        //When at page 1, < should not be called
        fireEvent.click(screen.getByText("<"));
        expect(onPageChange).not.toHaveBeenCalled();

        //Update to the last page
        rerender(
            <Pagination
                currentPage={10}
                totalPages={10}
                onPageChange={onPageChange}
                setIsPaginationHidden={setIsPaginationHidden}
            />
        );

        //When at the last page, > should not be called
        fireEvent.click(screen.getByText(">"));
        expect(onPageChange).not.toHaveBeenCalled();
    });


    test("pagination hidden when totalPages is 1", () => {
        render(
            <Pagination
                currentPage={1}
                totalPages={1}
                onPageChange={onPageChange}
                setIsPaginationHidden={setIsPaginationHidden}
            />
        );

        expect(setIsPaginationHidden).toHaveBeenCalledWith(true);
        expect(screen.getByText("1")).toBeInTheDocument();
        expect(screen.queryByText("...")).not.toBeInTheDocument();
    });

});

