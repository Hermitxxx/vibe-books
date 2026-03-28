import React from 'react';
import bookIcon from './assets/book.ico'

const Navbar = ({ setPage }) => {
    const handlePage = (nextPage) => {
        setPage(nextPage)
    }
    return (
        <>
            <div>
                <div className="navbar bg-base-100 container mx-auto">
                    <div className="navbar-start gap-3">
                        <div className="dropdown">
                            <div tabIndex={0} role="button" className="btn btn-ghost lg:hidden">
                                <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor"> <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M4 6h16M4 12h8m-8 6h16" /> </svg>
                            </div>
                            <ul
                                tabIndex="-1"
                                className="menu menu-sm dropdown-content bg-base-100 rounded-box z-1 mt-3 w-52 p-2 shadow gap-5">
                                <li><button onClick={() => handlePage('home')}>Home</button></li>
                                <li><button onClick={() => handlePage('listed-books')}>Listed Books</button></li>
                                {/* <li>
                            <details>
                                <summary>Parent</summary>
                                <ul className="p-2 bg-base-100 w-40 z-1">
                                    <li><button>Submenu 1</button></li>
                                    <li><button>Submenu 2</button></li>
                                </ul>
                            </details>
                        </li> */}
                                <li><button onClick={() => handlePage('chart')}>Pages to Read</button></li>
                            </ul>
                        </div>
                        <a>
                            <img src={bookIcon} alt="Book" className='w-10' />
                        </a>
                    </div>
                    <div className="navbar-center hidden lg:flex">
                        <ul className="menu menu-horizontal px-1 gap-8">
                            <li><button onClick={() => handlePage('home')}>Home</button></li>
                            <li><button onClick={() => handlePage('listed-books')}>Listed Books</button></li>
                            {/* <li>
                            <details>
                                <summary>Parent</summary>
                                <ul className="p-2 bg-base-100 w-40 z-1">
                                    <li><a>Submenu 1</a></li>
                                    <li><a>Submenu 2</a></li>
                                </ul>
                            </details>
                        </li> */}
                            <li><button onClick={() => handlePage('chart')}>Pages to Read</button></li>
                        </ul>
                    </div>
                    <div className="navbar-end gap-4">
                        <a className="btn btn-primary btn-outline">Sign In</a>
                        <a className="btn btn-accent btn-outline">Sign Out</a>
                    </div>
                </div>
            </div>
        </>
    );
};

export default Navbar;