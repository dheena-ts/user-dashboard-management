import { useEffect, useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { deleteUserAsync, fetchUsers } from "../redux/slices/userSlice";
import UserCard from "../components/UserCard";
import { useNavigate } from "react-router-dom";
import Pagination from "../components/Pagination";
import SearchBar from "../components/SearchBar";
import { setFilter, setSort } from "../redux/slices/filterSlice";
import Navbar from "../components/Navbar";
import View from '../assets/view-eye-svgrepo-com.svg'
import Edit from '../assets/edit-1-svgrepo-com.svg'
import Delete from '../assets/delete-2-svgrepo-com.svg'

const Users = () => {
    const navigate = useNavigate();
    const dispatch = useDispatch();

    let users = useSelector((state) => state.users.users);

    const { searchQuery, gender, company, sortBy, ageRange, active, fruit } =
        useSelector((state) => state.filters);

    const [page, setPage] = useState(1);
    const [sortOption, setSortOption] = useState("");
     const [open, setOpen] = useState(false);


    const [view, setView] = useState("card");



    // const productPerPage = 6;

    // const totalPages = Math.ceil(users.length / productPerPage);
    // const start = (page - 1) * productPerPage;
    // let pageData = users.slice(start, start + productPerPage);

    if (searchQuery) {
        users = users.filter(user =>
            user.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
            user.email.toLowerCase().includes(searchQuery.toLowerCase()) ||
            user.company.toLowerCase().includes(searchQuery.toLowerCase())
        );
    }

    if (gender && gender !== "all") {
        users = users.filter(user =>
            user.gender.toLowerCase() === gender.toLowerCase()
        );
    }

    if (company && company !== "all") {
        users = users.filter(user =>
            user.company.toLowerCase() === company.toLowerCase()
        );
    }

    if (ageRange) {
        const [min, max] = ageRange.split("-").map(Number);
        users = users.filter(user =>
            user.age >= min && user.age <= max
        );
    }

    if (active && active !== "all") {
        users = users.filter(user =>
            user.isActive.toString() === active
        );
    }

    if (fruit && fruit !== "all") {
        users = users.filter(user =>
            user.favoriteFruit.toLowerCase() === fruit.toLowerCase()
        );
    }
    const productPerPage = 6;

    const totalPages = Math.ceil(users.length / productPerPage);
    const start = (page - 1) * productPerPage;
    let pageData = users.slice(start, start + productPerPage);

    if (sortBy) {
        const [key, order] = sortBy.split("-");
        console.log("users....", users);

        pageData.sort((a, b) => {
            let A = a[key];
            let B = b[key];

            if (typeof A === "string") A = A.toLowerCase();
            if (typeof B === "string") B = B.toLowerCase();

            if (A < B) return order === "asc" ? -1 : 1;
            if (A > B) return order === "asc" ? 1 : -1;
            return 0;
        });
    }

    useEffect(() => {
        dispatch(fetchUsers());
    }, [dispatch]);


     const handleDelete = (id) => {
            dispatch(deleteUserAsync(id));
            dispatch(fetchUsers());
            navigate("/Users");
        };

    return (
        <div className="bg-gray-300 min-h-screen">
            <Navbar />

            <div className="pt-14 px-6 max-w-8xl mx-auto">

                <div className="bg-white p-4 rounded-xl shadow mb-6 flex flex-col  md:flex-row md:items-center md:justify-evenly gap-4 mt-15">

                    <div className="w-full md:w-1/2 ">

                        <SearchBar />
                    </div>
                    <div className="relative w-full md:w-auto">
                        <select
                            value={sortOption}
                            onChange={(e) => { setSortOption(e.target.value); dispatch(setSort(e.target.value)); }}
                            className="appearance-none md:w-48 border border-gray-400 bg-white pl-10 pr-4 py-2 rounded-lg shadow-sm focus:outline-none focus:ring-1 focus:ring-[#054279] focus:border-blue-500 transition bg-[url('data:image/svg+xml;charset=US-ASCII,%3Csvg%20xmlns%3D%22http%3A%2F%2Fwww.w3.org%2F2000%2Fsvg%22%20width%3D%2220%22%20height%3D%2220%22%20viewBox%3D%220%200%2020%2020%22%3E%3Cpath%20fill%3D%22%236b7280%22%20d%3D%22M5%207l5%205%205-5H5z%22%2F%3E%3C%2Fsvg%3E')] bg-no-repeat bg-[position:left_0.75rem_center] bg-[length:1.25rem]"
                        >
                            <option value="">Sort</option>
                            <option value="name-asc">Name A-Z</option>
                            <option value="name-desc">Name Z-A</option>
                            <option value="age-asc">Age Low-High</option>
                            <option value="age-desc">Age High-Low</option>
                        </select>
                    </div>

                    <button
                        onClick={() => setView(view === "card" ? "table" : "card")}
                        className="px-4 py-2 bg-blue-500 text-white rounded hover:bg-[#054279] transition"
                    >
                        {view === "card" ? "Table" : "Card"} View
                    </button>

                </div>

                <div className=" relative w-full md:w-auto bg-white p-4 rounded-xl shadow mb-6 grid grid-cols-2 md:grid-cols-5 gap-4 mt-10 place-items-center">

                    <select onChange={(e) => dispatch(setFilter({ key: "gender", value: e.target.value }))} className="text-lg border-1 p-3 w-60 rounded-lg appearance-none md:w-48 border border-gray-400 bg-white pl-10 pr-4 py-2 rounded-lg shadow-sm focus:outline-none focus:ring-1 focus:ring-[#054279] focus:border-blue-500 transition bg-[url('data:image/svg+xml;charset=US-ASCII,%3Csvg%20xmlns%3D%22http%3A%2F%2Fwww.w3.org%2F2000%2Fsvg%22%20width%3D%2220%22%20height%3D%2220%22%20viewBox%3D%220%200%2020%2020%22%3E%3Cpath%20fill%3D%22%236b7280%22%20d%3D%22M5%207l5%205%205-5H5z%22%2F%3E%3C%2Fsvg%3E')] bg-no-repeat bg-[position:left_0.75rem_center] bg-[length:1.25rem]">
                        <option value="all">Gender</option>
                        <option value="male">Male</option>
                        <option value="female">Female</option>
                    </select>

                    <select onChange={(e) => dispatch(setFilter({ key: "company", value: e.target.value }))} className="text-lg border-1 p-3 w-60 rounded-lg appearance-none md:w-48 border border-gray-400 bg-white pl-10 pr-4 py-2 rounded-lg shadow-sm focus:outline-none focus:ring-1 focus:ring-[#054279] focus:border-blue-500 transition bg-[url('data:image/svg+xml;charset=US-ASCII,%3Csvg%20xmlns%3D%22http%3A%2F%2Fwww.w3.org%2F2000%2Fsvg%22%20width%3D%2220%22%20height%3D%2220%22%20viewBox%3D%220%200%2020%2020%22%3E%3Cpath%20fill%3D%22%236b7280%22%20d%3D%22M5%207l5%205%205-5H5z%22%2F%3E%3C%2Fsvg%3E')] bg-no-repeat bg-[position:left_0.75rem_center] bg-[length:1.25rem]">
                        <option value="all">Company</option>
                        <option value="SCENTRIC">SCENTRIC</option>
                        <option value="EARBANG">EARBANG</option>
                    </select>

                    <select onChange={(e) => dispatch(setFilter({ key: "ageRange", value: e.target.value }))} className="text-lg border-1 p-3 w-60 rounded-lg appearance-none md:w-48 border border-gray-400 bg-white pl-10 pr-4 py-2 rounded-lg shadow-sm focus:outline-none focus:ring-1 focus:ring-[#054279] focus:border-blue-500 transition bg-[url('data:image/svg+xml;charset=US-ASCII,%3Csvg%20xmlns%3D%22http%3A%2F%2Fwww.w3.org%2F2000%2Fsvg%22%20width%3D%2220%22%20height%3D%2220%22%20viewBox%3D%220%200%2020%2020%22%3E%3Cpath%20fill%3D%22%236b7280%22%20d%3D%22M5%207l5%205%205-5H5z%22%2F%3E%3C%2Fsvg%3E')] bg-no-repeat bg-[position:left_0.75rem_center] bg-[length:1.25rem]">
                        <option value="">Age</option>
                        <option value="20-29">18-25</option>
                        <option value="26-35">26-35 </option>
                        <option value="36-50">36-50</option>
                        <option value="50+">50+</option>
                    </select>

                    <select onChange={(e) => dispatch(setFilter({ key: "active", value: e.target.value }))} className="text-lg p-3 w-60 rounded-lg appearance-none md:w-48 border border-gray-400 bg-white pl-10 pr-4 py-2 rounded-lg shadow-sm focus:outline-none focus:ring-1 focus:ring-[#054279] focus:border-blue-500 transition bg-[url('data:image/svg+xml;charset=US-ASCII,%3Csvg%20xmlns%3D%22http%3A%2F%2Fwww.w3.org%2F2000%2Fsvg%22%20width%3D%2220%22%20height%3D%2220%22%20viewBox%3D%220%200%2020%2020%22%3E%3Cpath%20fill%3D%22%236b7280%22%20d%3D%22M5%207l5%205%205-5H5z%22%2F%3E%3C%2Fsvg%3E')] bg-no-repeat bg-[position:left_0.75rem_center] bg-[length:1.25rem]">
                        <option value="all">Status</option>
                        <option value="true">Active</option>
                        <option value="false">Inactive</option>
                    </select>

                    <select onChange={(e) => dispatch(setFilter({ key: "fruit", value: e.target.value }))} className="text-lg border-1 p-3 w-60 rounded-lg appearance-none md:w-48 border border-gray-400 bg-white pl-10 pr-4 py-2 rounded-lg shadow-sm focus:outline-none focus:ring-1 focus:ring-[#054279] focus:border-blue-500 transition bg-[url('data:image/svg+xml;charset=US-ASCII,%3Csvg%20xmlns%3D%22http%3A%2F%2Fwww.w3.org%2F2000%2Fsvg%22%20width%3D%2220%22%20height%3D%2220%22%20viewBox%3D%220%200%2020%2020%22%3E%3Cpath%20fill%3D%22%236b7280%22%20d%3D%22M5%207l5%205%205-5H5z%22%2F%3E%3C%2Fsvg%3E')] bg-no-repeat bg-[position:left_0.75rem_center] bg-[length:1.25rem]">
                        <option value="all">Favorite Fruit</option>
                        <option value="apple">Apple</option>
                        <option value="banana">Banana</option>
                        <option value="strawberry">Strawberry</option>
                    </select>

                </div>

                {view === 'card' ? (
                    <div className=" flex items-center justify-center p-4 mt-10">
                        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-6 gap-6">
                            {pageData.map((user) => (
                                <UserCard key={user.id} user={user} />
                            ))}
                        </div >
                    </div>
                ) : (
                    <div className="overflow-x-auto bg-white rounded shadow ">
                        <table className="min-w-full text-left border-collapse border border-gray-400">
                            <thead className="bg-[#093e5b] text-white">
                                <tr>
                                    <th className="p-3 border border-gray-300 text-center text-xl">Name</th>
                                    <th className="p-3 border border-gray-300 text-center text-xl ">Email</th>
                                    <th className="p-3 border border-gray-300 text-center text-xl ">Company</th>
                                    <th className="p-3 border border-gray-300 text-center text-xl ">Age</th>
                                    <th className="p-3 border border-gray-300 text-center text-xl">isActive</th>
                                    <th className="p-3 border border-gray-300 text-center text-xl">Actions</th>
                                </tr>
                            </thead>
                            <tbody>
                                {pageData.map((user) => (
                                    <tr key={user.id} className="hover:bg-gray-50">
                                        <td className="p-3 border border-gray-300 text-center">{user.name}</td>
                                        <td className="p-3 border border-gray-300 text-center">{user.email}</td>
                                        <td className="p-3 border border-gray-300 text-center">{user.company}</td>
                                        <td className="p-3 border border-gray-300 text-center">{user.age}</td>
                                        <td className="p-3 border border-gray-300 text-center">{user.isActive.toString()}</td>
                                        <td className="p-3 border border-gray-300  flex justify-center gap-5 ">
                                            <button onClick={() => navigate(`/UserDetails/${user.id}`)} className="bg-white border-2 border-black-500 shadow-xl/30 "><img src={View} alt="" className="h-[35px] w-[35px] " /></button>
                                            <button onClick={() => navigate(`/EditUser/${user.id}`)} className="bg-white border-2 border-black-500 shadow-xl/30"><img src={Edit} alt="" className="h-[35px] w-[35px]" /></button>
                                            <button className="bg-white border-2 border-black-500 shadow-xl/30 "  onClick={() => setOpen(true)}><img src={Delete} alt="" className="h-[35px] w-[35px]" /></button>

                                            {open && (
                                                <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 backdrop-blur-sm p-4">
                                                    <div className="w-full max-w-md scale-100 transform overflow-hidden rounded-2xl bg-white p-6 shadow-xl transition-all">

                                                        <h3 className="text-lg font-semibold leading-6 text-gray-900">
                                                            Confirm Delete
                                                        </h3>

                                                        <div className="mt-3">
                                                            <p className="text-sm text-gray-500">
                                                                Are you sure you want to delete this user? This action cannot be undone.
                                                            </p>
                                                        </div>

                                                        <div className="mt-6 flex justify-end gap-3">
                                                            <button
                                                                onClick={() => setOpen(false)}
                                                                className="rounded-lg px-4 py-2 text-sm font-medium text-gray-700 hover:bg-gray-100 transition"
                                                            >
                                                                Cancel
                                                            </button>
                                                            <button
                                                                onClick={() => { handleDelete(user.id); setOpen(false); }}
                                                                className="rounded-lg bg-red-600 px-4 py-2 text-sm font-medium text-white hover:bg-red-700 shadow-sm transition"
                                                            >
                                                                Delete User
                                                            </button>
                                                        </div>
                                                    </div>
                                                </div>
                                            )}

                                        </td>
                                    </tr>
                                ))}
                            </tbody>
                        </table>
                    </div>
                )}
                <div className="mt-8 flex justify-center">
                    <Pagination page={page} setPage={setPage} totalPages={totalPages} />
                </div>

            </div>
        </div>
    );
};

export default Users;