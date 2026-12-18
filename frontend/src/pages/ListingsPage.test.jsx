import { TextEncoder, TextDecoder } from "util";

globalThis.TextEncoder = TextEncoder;
globalThis.TextDecoder = TextDecoder;

import { render, screen, fireEvent } from "@testing-library/react";
import "@testing-library/jest-dom";

const mockNavigate = jest.fn();

jest.doMock("react-router-dom", () => {
    const actual = jest.requireActual("react-router-dom");

    return {
        ...actual,
        useNavigate: () => mockNavigate
    };
});

jest.doMock("../api/client", () => ({
    fetchProperties: jest.fn()
}));

jest.doMock("../components/PropertyFilters", () => () => <div>Filters</div>);
jest.doMock("../components/Pagination", () => () => <div>Pagination</div>);

jest.doMock("../components/PropertyImageCarousel", () => ({ property }) => (
    <div data-testid="property-card">
        {property.L_Address}
    </div>
));

describe("ListingsPage Navigation", () => {

    let ListingsPage;
    let MemoryRouter;
    let fetchProperties;

    beforeEach(async () => {
        jest.clearAllMocks();

        const router = await import("react-router-dom");
        const listings = await import("./ListingsPage");
        const api = await import("../api/client");

        MemoryRouter = router.MemoryRouter;
        ListingsPage = listings.default;
        fetchProperties = api.fetchProperties;
    });

    test("clicking a property navigates to its property detail page", async () => {

        const mockProperty = {
            id: 1,
            L_ListingID: "12345",
            L_Photos: "[]",
            L_SystemPrice: 750000,
            L_Address: "128 Full Sun",
            L_City: "Irvine",
            L_State: "CA",
            L_Zip: "92618",
            L_Keyword2: 3,
            LM_Dec_3: "2",
            LM_Int2_3: 1800
        };

        fetchProperties.mockResolvedValueOnce({
            results: [mockProperty],
            total: 1
        });

        render(
            <MemoryRouter>
                <ListingsPage />
            </MemoryRouter>
        );

        const propertyCard = await screen.findByTestId("property-card");

        fireEvent.click(propertyCard);

        expect(mockNavigate).toHaveBeenCalledWith(
            "/property/12345",
            {
                state: {
                    propertyDetails: mockProperty
                }
            }
        );
    });

});
