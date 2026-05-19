import { useState } from "react";

function SearchFilter({

    searchComplaint

}) {

    const [search, setSearch] =
    useState("");

    return (

        <div className="searchBox">

            <input

                placeholder=
                "Search by Location or Category"

                onChange={(e) =>
                setSearch(
                    e.target.value
                )}

            />

            <button

                onClick={() =>
                searchComplaint(search)
            }

            >
                Search
            </button>

        </div>
    );
}

export default SearchFilter;