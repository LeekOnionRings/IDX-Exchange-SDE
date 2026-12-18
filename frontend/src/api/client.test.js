import { fetchProperties, fetchPropertyDetail, fetchOpenHouses } from './client.js';

beforeEach(() => {
    window.fetch = jest.fn();
});

afterEach(() => {
    jest.restoreAllMocks();
});


describe('fetchProperties', () => {

    test('successfully fetches properties', async () => {
        const mockData = {
            total: 1,
            limit: 20,
            offset: 0,
            results: [
                {
                    L_ListingID: '2222',
                    L_City: 'Los Angeles'
                }
            ]
        };

        window.fetch.mockResolvedValueOnce({
            ok: true,
            json: async () => mockData
        });

        const result = await fetchProperties();
        expect(result).toEqual(mockData);
        expect(fetch).toHaveBeenCalledWith('/api/properties');
    });


    test('throws an error if fetching properties fails', async () => {
        window.fetch.mockResolvedValueOnce({
            ok: false,
            status: 500
        });

        await expect(fetchProperties()).rejects.toThrow(
            'Hey! We couldn\'t fetch this property: 500'
        );
    });

});


describe('fetchPropertyDetail', () => {

    test('successfully fetches a property by ID', async () => {
        const mockData = {
            L_ListingID: '2222',
            L_City: 'Los Angeles',
            L_SystemPrice: 250000
        };

        window.fetch.mockResolvedValueOnce({
            ok: true,
            json: async () => mockData
        });

        const result = await fetchPropertyDetail('2222');
        expect(result).toEqual(mockData);
        expect(fetch).toHaveBeenCalledWith('/api/properties/2222');

    });


    test('throws an error if we fail to fetch property detail', async () => {
        window.fetch.mockResolvedValueOnce({
            ok: false,
            status: 404
        });

        await expect(fetchPropertyDetail('9999')).rejects.toThrow(
            'Hey! We couldn\'t fetch this property detail: 404'
        );
    });

});


describe('fetchOpenHouses', () => {

    test('successfully fetches open houses', async () => {
        const mockData = [
            {
                L_ListingID: '2222',
                OpenHouseDate: '2026-12-20',
                OH_StartTime: '10:00:00'
            }
        ];

        window.fetch.mockResolvedValueOnce({
            ok: true,
            json: async () => mockData
        });

        const result = await fetchOpenHouses('2222');
        expect(result).toEqual(mockData);
        expect(fetch).toHaveBeenCalledWith(
            '/api/properties/2222/openhouses'
        );

    });


    test('throws an error if we fail to fetch open houses', async () => {
        window.fetch.mockResolvedValueOnce({
            ok: false,
            status: 404
        });

        await expect(fetchOpenHouses('9999')).rejects.toThrow(
            'Hey! We couldn\'t fetch this open house: 404'
        );
    });

});
