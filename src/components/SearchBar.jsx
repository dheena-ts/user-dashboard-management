// import { useState, useMemo } from "react";
// import { useDebounce } from "../hooks/useDebounce";


// export default function SearchBar(props) {

//     console.log("sssssssssssssss",props);
    

//     return (
//         <div style={{ padding: "20px"}}>
//             <h2>Search Users</h2>

//             <input
//                 type="text"
//                 placeholder="Search Products..."
//                 value={props.search}
//                 onChange={(e) => props.setSearch(e.target.value)}
                

//                 style={{
//                     padding: "8px",
//                     width: "250px",
//                     marginBottom: "15px",
//                     border: "1px solid #ccc",
//                     borderRadius: "4px",
//                 }}
//             />
//         </div>
//     );
// }


import { useDispatch,useSelector } from "react-redux";
// import { filterUsers } from "../redux/slices/filterSlice";
import { setSearch,setFilter } from "../redux/slices/filterSlice";
// import { useDebounce } from "../hooks/useDebounce";

export default function SearchBar() {

    const dispatch = useDispatch();    
    const handleSearch=(e)=>{
        dispatch(setSearch(e.target.value))
    }

    return (
        <div >
            <input
                type="text"
                placeholder="Search Users..."
                onChange={handleSearch}
                className=" px-4 py-2 border border-gray-500 rounded-md shadow-sm
                 focus:outline-none focus:ring-2 focus:ring-[#054279] focus:border-transparent placeholder-gray-400"
            />
        </div>
    );
}

