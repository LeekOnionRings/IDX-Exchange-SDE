function PropertySort({ query, setQuery, setAppliedQuery, setCurrentPage, setSearchTrigger }) {

    const handleSortChange = (e) => {
        const [sortBy, sortOrder] = e.target.value.split('-');
        setQuery(prev => ({
            ...prev,
            sortBy: sortBy === 'default' ? '' : sortBy,
            sortOrder: sortBy === 'default' ? 'ASC' : sortOrder
        }));
    }

    const handleSortSubmit = () => {
        setAppliedQuery(prev => ({
            ...prev,
            sortBy: query.sortBy,
            sortOrder: query.sortOrder,
            offSet: 0
        }));

        setCurrentPage(1);
        setSearchTrigger(prev => prev + 1);
    }


    return(
        <>
        <div className="flex items-center gap-4 p-3 items-center justify-center">

            <div>
                <label htmlFor="sortBy" className="mr-2">
                    Sort By:
                </label>
                <select
                    id="sortBy"
                    value={query.sortBy ? `${query.sortBy}-${query.sortOrder}` : ``}
                    onChange={handleSortChange}
                    className="bg-gray-200 border text-black"
                >
                    <option value="">Default (ID)</option>
                    <option value="price-DESC">Price: High to Low</option>
                    <option value="price-ASC">Price: Low to High</option>
                    <option value="dateListed-DESC">Date Listed: Newest First</option>
                    <option value="dateListed-ASC">Date Listed: Oldest First</option>
                    <option value="squareFeet-DESC">Square Footage: Largest First</option>
                    <option value="squareFeet-ASC">Square Footage: Smallest First</option>
                    <option value="beds-DESC">Beds: Most First</option>
                    <option value="beds-ASC">Beds: Fewest First</option>
                </select>

                <button
                    type="button"
                    onClick={handleSortSubmit}
                    className="border-2 bg-gray-200 hover:bg-sky-600 ml-5"
                >
                    SORT
                </button>

            </div>

        </div>
        </>
    )

}


export default PropertySort;