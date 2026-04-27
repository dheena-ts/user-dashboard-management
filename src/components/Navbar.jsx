import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useLocation } from 'react-router-dom';
import { useSelector } from 'react-redux';
// import Button from '@mui/material/Button';
// import Dialog from '@mui/material/Dialog';
// import DialogActions from '@mui/material/DialogActions';
// import DialogContent from '@mui/material/DialogContent';
// import DialogContentText from '@mui/material/DialogContentText';
// import DialogTitle from '@mui/material/DialogTitle';

function Navbar() {
    const navigate = useNavigate();
    const [open, setOpen] = useState(false);
    const location = useLocation();

    const user = useSelector((state) => state.auth.user);

    // const  login  = useSelector((state) => state.auth.loginSuccess);
    

    const getInitials = user?.name
        ? user.name
            .split(' ')
            .map((n) => n[0])
            .join('')
            .toUpperCase()
        : "";


    const handleLogout = () => {
        localStorage.removeItem('auth');
        navigate('/login');
    };

    const handleAddUser = () => {
        navigate("/addUser");
    };

    return (
        <>

            {/* <Dialog open={open} onClose={() => setOpen(false)}>
                <DialogTitle>Confirm Logout</DialogTitle>
                <DialogContent>
                    <DialogContentText>
                        Are you sure you want to logout?
                    </DialogContentText>
                </DialogContent>
                <DialogActions>
                    <Button onClick={() => setOpen(false)}>Cancel</Button>
                    <Button onClick={() => { handleLogout(); setOpen(false); }}>
                        Logout
                    </Button>
                </DialogActions>
            </Dialog> */}


            <nav className="bg-[#092e5b] shadow-md fixed top-0 w-full z-50 h-20 content-center">
                <div className="max-w-9xl mx-auto px-6 flex justify-between items-center h-16">

                    {/* <h1 className="text-xl font-bold text-white ">
                        User Dashboard
                    </h1> */}
                    <div className="navbar-left text-white font-bold text-2xl">
                        {user ? (
                            <span><strong>{user.name}</strong></span>
                        ) : (
                            <span>Guest</span>
                        )}
                    </div>

                    {/* {login && (
                        <div className="flex items-center gap-3">
                            <div className="w-10 h-10 rounded-full bg-blue-500 flex items-center justify-center font-bold text-sm">
                                {getInitials(user?.name)}
                            </div>
                            <span className="font-medium">{user.name}</span>
                        </div>
                    )} */}

                    {location.pathname === '/users' && (
                        <span className="font-bold text-2xl text-white"> User List</span>
                    )}
                    {location.pathname === '/addUser' && (
                        <span className="font-bold text-2xl text-white">Add User</span>
                    )}
                    {location.pathname === '/dashboard' && (
                        <span className="font-bold text-2xl text-white">Dashboard</span>
                    )}


                    <div className="flex gap-6 items-center">
                        <button
                            className=" hover:text-black bg-white text-black px-5 py-2 rounded-lg font-bold"
                            onClick={() => navigate('/users')}
                        >
                            User List
                        </button>

                        <button
                            onClick={handleAddUser}
                            className="bg-blue-500 text-white px-5 py-2 rounded-lg font-bold"
                        >
                            Add User
                        </button>

                        <button
                            className="bg-red-500 text-white px-4 py-2 rounded-lg hover:bg-red-600 transition font-bold"
                            onClick={() => setOpen(true)}
                        >
                            Logout
                        </button>


                        {open && (
                            <div className="fixed inset-0 z-50 flex items-center justify-center bg-black bg-opacity-50 backdrop-blur-sm">
                                <div className="bg-white rounded-xl shadow-xl w-full max-w-sm p-6 transform transition-all">

                                    <h3 className="text-xl font-bold text-gray-900 mb-2">
                                        Confirm Logout
                                    </h3>

                                    <p className="text-gray-600 mb-6">
                                        Are you sure you want to logout?
                                    </p>

                                    <div className="flex justify-end gap-3">
                                        <button
                                            onClick={() => setOpen(false)}
                                            className="px-4 py-2 text-gray-700 bg-gray-100 rounded-lg hover:bg-gray-200 transition font-semibold"
                                        >
                                            Cancel
                                        </button>

                                        <button
                                           onClick={() => { handleLogout(); setOpen(false); }}
                                            className="px-4 py-2 bg-red-500 text-white rounded-lg hover:bg-red-600 transition font-bold shadow-md shadow-red-200"
                                        >
                                            Logout
                                        </button>
                                    </div>
                                </div>
                            </div>
                        )}

                        {/* <button
                            className="bg-red-500 text-white px-4 py-2 rounded-lg hover:bg-red-600 transition font-bold"
                            onClick={() => setOpen(true)}
                        >
                            Logout
                        </button> */}

                    </div>

                </div>
            </nav>
        </>
    );
}

export default Navbar;