
import { jest, describe, test, expect, beforeEach } from '@jest/globals';
import express from 'express';
import request from 'supertest';

//Mocks database before importing the router
jest.unstable_mockModule('../db/db.js', () => ({
    default: {
        query: jest.fn()
    }
}));

//Imports mocked database and actual router
const { default: pool } = await import('../db/db.js');
const { default: propertiesRouter } = await import('../routes/properties.js');

//Creates Express application for testing
const app = express();
app.use(express.json());
app.use('/api/properties', propertiesRouter);

const mockProperties = [
    {
        L_ListingID: '1001',
        L_City: 'Los Angeles',
        L_SystemPrice: 250000
    },
    {
        L_ListingID: '2002',
        L_City: 'Malibu',
        L_SystemPrice: 300000
    },
    {
        L_ListingID: '3003',
        L_City: 'Oroville',
        L_SystemPrice: 650000
    }
];


describe('GET /api/properties', () => {

    beforeEach(() => {
        jest.clearAllMocks();
    });


    test('returns all properties successfully', async () => {
            //Mocks the database count query
        pool.query.mockResolvedValueOnce([
            [{ total: 3 }], []
        ]);
            //Mocks the database properties query
        pool.query.mockResolvedValueOnce([mockProperties, []]);

        const response = await request(app).get('/api/properties');

            //Checks response status
        expect(response.status).toBe(200);
            //Checks response data
        expect(response.body).toEqual({
            total: 3,
            limit: 20,
            offset: 0,
            results: mockProperties
        });

            //Checks that database was queried twice
        expect(pool.query).toHaveBeenCalledTimes(2);
    });
    
    test('supports pagination using limit and offset', async () => {
        pool.query.mockResolvedValueOnce([
            [{ total: 3 }], []
        ]);
        pool.query.mockResolvedValueOnce([[mockProperties[1]], []]);

        const response = await request(app).get('/api/properties?limit=1&offset=1');

        expect(response.status).toBe(200);
        expect(response.body).toEqual({
            total: 3,
            limit: 1,
            offset: 1,
            results: [mockProperties[1]]
        });
            //Verifies pagination values were passed to SQL
        expect(pool.query).toHaveBeenNthCalledWith(2, expect.stringContaining('LIMIT ? OFFSET ?'), [1, 1]);
    });


    test('filters properties by city', async () => {
        pool.query.mockResolvedValueOnce([
            [{ total: 1 }], []
        ]);
        pool.query.mockResolvedValueOnce([mockProperties, []]);

        const response = await request(app).get('/api/properties?city=Los%20Angeles');

        expect(response.status).toBe(200);
        expect(response.body).toEqual({
            total: 1,
            limit: 20,
            offset: 0,
            results: mockProperties
        });
        expect(pool.query).toHaveBeenNthCalledWith(1, expect.stringContaining('LOWER(TRIM(L_City)) = LOWER(TRIM(?))'), ['Los Angeles']);
    });

    test('filter properties by zipcode', async () => {
        pool.query.mockResolvedValueOnce([
            [{ total: 1 }], []
        ]);
        pool.query.mockResolvedValueOnce([mockProperties, []]);

        const response = await request(app).get('/api/properties?zipcode=90210');

        expect(response.status).toBe(200);
        expect(response.body).toEqual({
            total: 1,
            limit: 20,
            offset: 0,
            results: mockProperties
        });
        expect(pool.query).toHaveBeenNthCalledWith(1, expect.stringContaining('L_Zip = ?'), ['90210']);
    });

    test('filter properties by minimum price', async () => {
        pool.query.mockResolvedValueOnce([
            [{ total: 1 }], []
        ]);
        pool.query.mockResolvedValueOnce([mockProperties, []]);

        const response = await request(app).get('/api/properties?minPrice=500000');

        expect(response.status).toBe(200);
        expect(response.body).toEqual({
            total: 1,
            limit: 20,
            offset: 0,
            results: mockProperties
        });
        expect(pool.query).toHaveBeenNthCalledWith(1, expect.stringContaining('L_SystemPrice >= ?'), [500000]);
    });

    test('filter properties by maximum price', async () => {
        pool.query.mockResolvedValueOnce([
            [{ total: 2 }], []
        ]);
        pool.query.mockResolvedValueOnce([mockProperties, []]);

        const response = await request(app).get('/api/properties?maxPrice=400000');

        expect(response.status).toBe(200);
        expect(response.body).toEqual({
            total: 2,
            limit: 20,
            offset: 0,
            results: mockProperties
        });
        expect(pool.query).toHaveBeenNthCalledWith(1, expect.stringContaining('L_SystemPrice <= ?'),[400000]);
    });

    test('filter properties by beds', async () => {
        pool.query.mockResolvedValueOnce([
            [{ total: 1 }], []
        ]);
        pool.query.mockResolvedValueOnce([mockProperties, []]);

        const response = await request(app).get('/api/properties?beds=3');

        expect(response.status).toBe(200);
        expect(response.body).toEqual({
            total: 1,
            limit: 20,
            offset: 0,
            results: mockProperties
        });
        expect(pool.query).toHaveBeenNthCalledWith(1, expect.stringContaining('L_Keyword2 = ?'), ['3']);
    });

    test('filter properties by baths', async () => {
        pool.query.mockResolvedValueOnce([
            [{ total: 1 }], []
        ]);
        pool.query.mockResolvedValueOnce([mockProperties, []]);

        const response = await request(app).get('/api/properties?baths=2');

        expect(response.status).toBe(200);
        expect(response.body).toEqual({
            total: 1,
            limit: 20,
            offset: 0,
            results: mockProperties
        });
        expect(pool.query).toHaveBeenNthCalledWith(1,expect.stringContaining('LM_Dec_3 = ?'), ['2']);
    });

    test('applies multiple filters togethers', async () => {
        pool.query.mockResolvedValueOnce([
            [{ total: 1 }], []
        ]);
        pool.query.mockResolvedValueOnce([[mockProperties[0]], []]);

        const response = await request(app).get('/api/properties?city=Los%20Angeles&zipcode=90210&minPrice=200000&maxPrice=400000&beds=3&baths=2');

        expect(response.status).toBe(200);
        expect(response.body).toEqual({
            total: 1,
            limit: 20,
            offset: 0,
            results: [mockProperties[0]]
        });
        expect(pool.query).toHaveBeenNthCalledWith(1, expect.stringContaining('LOWER(TRIM(L_City)) = LOWER(TRIM(?))'), ['Los Angeles', '90210', 200000, 400000, '3', '2']);
        expect(pool.query).toHaveBeenNthCalledWith(1, expect.stringContaining('L_Zip = ?'), expect.any(Array));
        expect(pool.query).toHaveBeenNthCalledWith(1, expect.stringContaining('L_SystemPrice >= ?'), expect.any(Array));
        expect(pool.query).toHaveBeenNthCalledWith(1, expect.stringContaining('L_SystemPrice <= ?'), expect.any(Array));
        expect(pool.query).toHaveBeenNthCalledWith(1, expect.stringContaining('L_Keyword2 = ?'), expect.any(Array));
        expect(pool.query).toHaveBeenNthCalledWith(1, expect.stringContaining('LM_Dec_3 = ?'), expect.any(Array));
    });


    test('rejects invalid limit values', async () => {
        const invalidLimits = ['0', '200', 'abc'];
        for (const limit of invalidLimits) {
            const response = await request(app).get(`/api/properties?limit=${limit}`);
            expect(response.status).toBe(400);
            expect(response.body.error).toContain('limit');
        }
        expect(pool.query).not.toHaveBeenCalled();
    });

    test('rejects invalid offset values', async () => {
        const invalidOffsets = ['-1', 'abc'];
        for (const offset of invalidOffsets) {
            const response = await request(app).get(`/api/properties?offset=${offset}`);
            expect(response.status).toBe(400);
            expect(response.body.error).toContain('offset');
        }
        expect(pool.query).not.toHaveBeenCalled();
    });


    test('rejects invalid zipcode', async () => {
        const response = await request(app).get('/api/properties?zipcode=abc');
        expect(response.status).toBe(400);
        expect(response.body.error).toContain('zipcode');
        expect(pool.query).not.toHaveBeenCalled();
    });

    test('rejects invalid minimum price', async () => {
        const response = await request(app).get('/api/properties?minPrice=-100');
        expect(response.status).toBe(400);
        expect(response.body.error).toContain('minPrice');
        expect(pool.query).not.toHaveBeenCalled();
    });

    test('rejects invalid maximum price', async () => {
        const response = await request(app).get('/api/properties?maxPrice=abc');
        expect(response.status).toBe(400);
        expect(response.body.error).toContain('maxPrice');
        expect(pool.query).not.toHaveBeenCalled();
    });
    
    test('rejects invalid beds value', async () => {
        const response = await request(app).get('/api/properties?beds=-2');
        expect(response.status).toBe(400);
        expect(response.body.error).toContain('beds');
        expect(pool.query).not.toHaveBeenCalled();
    });

    test('rejects invalid baths value', async () => {
        const response = await request(app).get('/api/properties?baths=abc');
        expect(response.status).toBe(400);
        expect(response.body.error).toContain('baths');
        expect(pool.query).not.toHaveBeenCalled();
    });


    test('rejects invalid sortBy value', async () => {
        const response = await request(app).get('/api/properties?sortBy=invalid');
        expect(response.status).toBe(400);
        expect(response.body.error).toContain('sortBy');
        expect(pool.query).not.toHaveBeenCalled();

    });

    test('rejects invalid sortOrder value', async () => {
        const response = await request(app).get('/api/properties?sortOrder=sideways');
        expect(response.status).toBe(400);
        expect(response.body.error).toContain('sortOrder');
        expect(pool.query).not.toHaveBeenCalled();
    });

});


describe('GET /api/properties/:id', () => {

    beforeEach(() => {
        jest.clearAllMocks();
    });

    test('successfully retrieves a property by ID', async () => {
        pool.query.mockResolvedValueOnce([[mockProperties[0]], []]);
        const response = await request(app).get('/api/properties/1001');
        expect(response.status).toBe(200);
        expect(response.body).toEqual(mockProperties[0]);
        expect(pool.query).toHaveBeenCalledWith('SELECT * FROM rets_property WHERE L_ListingID = ?', ['1001']);
    });

    test('returns 404 if property does not exist', async () => {
        pool.query.mockResolvedValueOnce([[], []]);
        const response = await request(app).get('/api/properties/9999');
        expect(response.status).toBe(404);
        expect(response.body.error).toContain('Unknown ID');
    });

    test('rejects invalid property IDs', async () => {
        const invalidIDs = ['abc', '123abc', 'a'.repeat(51)];
        for (const id of invalidIDs) {
            const response = await request(app).get(`/api/properties/${id}`);
            expect(response.status).toBe(400);
        }
        expect(pool.query).not.toHaveBeenCalled();
    });

});


describe('GET /api/properties/:id/openhouses', () => {

    beforeEach(() => {
        jest.clearAllMocks();
    });

    test('successfully retrieves open houses for a property', async () => {

        const mockOpenhouses = [
            {
                L_ListingID: '1001',
                OpenHouseDate: '2026-12-20',
                OH_StartTime: '10:00:00'
            },
            {
                L_ListingID: '1001',
                OpenHouseDate: '2026-12-21',
                OH_StartTime: '12:00:00'
            }
        ];

        pool.query.mockResolvedValueOnce([
            [{ L_ListingID: '1001' }], []
        ]);
        pool.query.mockResolvedValueOnce([mockOpenhouses, []]);

        const response = await request(app).get('/api/properties/1001/openhouses');

        expect(response.status).toBe(200);
        expect(response.body).toEqual(mockOpenhouses);
        expect(pool.query).toHaveBeenNthCalledWith(1, 'SELECT L_ListingID FROM rets_property WHERE L_ListingID = ?', ['1001']);
        expect(pool.query).toHaveBeenNthCalledWith(2, expect.stringContaining('ORDER BY OpenHouseDate, OH_StartTime'), ['1001']);
    });


    test('returns an empty array if property has no open houses', async () => {
        pool.query.mockResolvedValueOnce([
            [{ L_ListingID: '1001' }], []
        ]);
        pool.query.mockResolvedValueOnce([[], []]);

        const response = await request(app).get('/api/properties/1001/openhouses');

        expect(response.status).toBe(200);
        expect(response.body).toEqual([]);
    });


    test('returns 404 if property does not exist', async () => {
        pool.query.mockResolvedValueOnce([[], []]);

        const response = await request(app).get('/api/properties/9999/openhouses');

        expect(response.status).toBe(404);
        expect(response.body.error).toContain('Unknown L_ListingID');
        expect(pool.query).toHaveBeenCalledTimes(1);
    });

});