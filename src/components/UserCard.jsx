import { useNavigate } from "react-router-dom";
// import Dialog from '@mui/material/Dialog';
import { useState } from "react";
// import DialogActions from '@mui/material/DialogActions';
// import DialogContent from '@mui/material/DialogContent';
// import DialogContentText from '@mui/material/DialogContentText';
// import DialogTitle from '@mui/material/DialogTitle';
// import Button from '@mui/material/Button';
import { useDispatch } from "react-redux";
import { deleteUserAsync, fetchUsers } from "../redux/slices/userSlice";
import women from '../assets/women2.jpg'

const UserCard = ({ user }) => {
    const [open, setOpen] = useState(false);
    const navigate = useNavigate();
    const dispatch = useDispatch();

    const handleDelete = (id) => {
        dispatch(deleteUserAsync(id));
        dispatch(fetchUsers());
        navigate("/Users");
    };

    return (
        <div className="bg-gray-400 rounded-2xl shadow-xl/30 hover:shadow-xl transition duration-200 overflow-hidden">

            {/* <Dialog open={open} onClose={() => setOpen(false)}>
                <DialogTitle>Confirm Delete</DialogTitle>
                <DialogContent>
                    <DialogContentText>
                        Are you sure you want to delete this user?
                    </DialogContentText>
                </DialogContent>
                <DialogActions>
                    <Button onClick={() => setOpen(false)}>Cancel</Button>
                    <Button onClick={() => { handleDelete(user.id); setOpen(false); }} color="error">
                        Delete
                    </Button>
                </DialogActions>
            </Dialog> */}

            <div className="w-80 h-70 bg-gray-100 flex items-center justify-center overflow-hidden object-contain">
                {user.gender === "male" ? <img
                    src="https://img.freepik.com/premium-photo/happy-man-ai-generated-portrait-user-profile_1119669-1.jpg?w=2000"
                    alt="user"
                    className="h-full w-full object-cover "
                /> : <img
                    src={women}
                    alt="user"
                    className="h-full w-full object-contain"
                />
            }
            </div>

            <div className="p-4 text-center space-y-2">
                <h2 className="text-lg font-semibold text-gray-800">Name: {user.name}</h2>

                <p className="text-sm text-gray-500">Email: {user.email}</p>

                <div className="flex justify-center gap-4 text-sm text-gray-600">
                    <span>Age: {user.age}</span>
                    <span>•</span>
                    <span>{user.company}</span>
                </div>


                <div>
                    <span
                        className={`px-3 py-1 rounded text-xs font-medium
                        ${user.isActive
                                ? "bg-green-100 text-green-700"
                                : "bg-red-100 text-red-600"}`}
                    >
                        {user.isActive ? "Active" : "Inactive"}
                    </span>
                </div>

                <div className="flex justify-between gap-2 pt-3">
                    <button
                        onClick={() => navigate(`/UserDetails/${user.id}`)}
                        className="flex-1 bg-blue-500 text-white py-2 rounded-lg text-sm hover:bg-blue-600 transition"
                    >
                        View
                    </button>

                    <button
                        onClick={() => navigate(`/EditUser/${user.id}`)}
                        className="flex-1 bg-green-600 text-white py-2 rounded-lg text-sm hover:bg-green-800 transition"
                    >
                        Edit
                    </button>

                    <button
                        className="bg-red-500 text-white px-4 py-2 rounded-lg hover:bg-red-600 transition font-bold"
                        onClick={() => setOpen(true)}
                    >
                        Delete
                    </button>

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

                    {/* <button
                        onClick={() => setOpen(true)}
                        className="flex-1 bg-red-500 text-white py-2 rounded-lg text-sm hover:bg-red-900 transition"
                    >
                        Delete
                    </button> */}
                </div>
            </div>
        </div>
    );
};

export default UserCard;