//filter 
function Filter({ setFilterTitle, setFilterRating }) {
    return (
        <div style={{ margin: "20px 0" }}>
            <input
                type="text"
                placeholder="Search by title"
                onChange={(e) => setFilterTitle(e.target.value)}
            />
            <select onChange={(e) => setFilterRating(Number(e.target.value))} style={{ marginLeft: 10 }}>
                <option value="0">All Ratings</option>
                <option value="1">1+</option>
                <option value="2">2+</option>
                <option value="3">3+</option>
                <option value="4">4+</option>
                <option value="5">5</option>
            </select>
        </div>
    )
}

export default Filter;
//filter component