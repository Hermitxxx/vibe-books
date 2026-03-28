import React from 'react';
//  {
//     "bookId": 1,
//     "bookName": "The Great Gatsby",
//     "author": "F. Scott Fitzgerald",
//     "image": "https://i.ibb.co.com/khHN7Pk/9780143454212.jpg",
//     "review": "'The Great Gatsby' by F. Scott Fitzgerald is a timeless masterpiece that delves into the decadence and disillusionment of the Jazz Age. Set in the Roaring Twenties, the novel unveils the enigmatic Jay Gatsby's extravagant parties, masking a pursuit of lost love. Narrated by Nick Carraway, the story explores themes of wealth, love, and the American Dream, drawing readers into a vivid portrayal of the glittering yet elusive world of the East and West Egg. Fitzgerald's prose is both poetic and haunting, weaving a compelling narrative that transcends its era. A poignant exploration of societal excess and the human condition, 'The Great Gatsby' remains a literary gem that resonates across generations.",
//     "totalPages": 192,
//     "rating": 4.5,
//     "category": "Classic",
//     "tags": ["Fiction", "Romance"],
//     "publisher": "Scribner",
//     "yearOfPublishing": 1925
//   }
const ListCard = ({ book, selected , setPage, setBookDetails}) => {
    
    const handleViewDetails = () => {
        setPage('book-details')
        setBookDetails(book)
    }

    return (
        <div>
            <div className="bg-white rounded-2xl shadow-sm border border-gray-100 flex items-center gap-5 p-4">

                {/* Book Cover Image */}
                <a href="YOUR_CUSTOM_LINK_HERE" className="shrink-0">
                    <div className="w-24 h-32 rounded-xl overflow-hidden flex items-center justify-center">
                        <img
                            src={book.image}
                            alt="Book Cover"
                            className="w-full h-full object-contain"
                        />
                    </div>
                </a>

                {/* Book Info */}
                <div className="flex flex-col gap-2 flex-1 min-w-0">

                    {/* Title & Author */}
                    <div>
                        <h2 className="text-gray-900 font-bold text-lg leading-tight">{book.bookName}</h2>
                        <p className="text-gray-500 text-sm mt-0.5">By : {book.author}</p>
                    </div>

                    {/* Tags & Year */}
                    <div className="flex flex-wrap items-center gap-2">
                        {
                            book.tags.map((tag, i) => <span key={i} className="bg-green-100 text-purple-600 text-xs font-semibold px-3 py-1 rounded-full">#{tag}</span>)
                        }
                        <span className="flex items-center gap-1 text-gray-500 text-xs ml-1">
                            <svg xmlns="http://www.w3.org/2000/svg" className="w-3.5 h-3.5 text-gray-400" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                                <path d="M12 2C8.13 2 5 5.13 5 9c0 5.25 7 13 7 13s7-7.75 7-13c0-3.87-3.13-7-7-7z" />
                                <circle cx="12" cy="9" r="2.5" />
                            </svg>
                            Year of Publishing: <span className={`${selected === 'year' && 'text-pink-400 text-xl'}`}>{book.yearOfPublishing}</span>
                        </span>
                    </div>

                    {/* Publisher & Pages */}
                    <div className="flex items-center gap-4 text-gray-500 text-xs">
                        <span className="flex items-center gap-1">
                            <svg xmlns="http://www.w3.org/2000/svg" className="w-3.5 h-3.5 text-gray-400" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                                <path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2" />
                                <circle cx="9" cy="7" r="4" />
                                <path d="M23 21v-2a4 4 0 0 0-3-3.87" />
                                <path d="M16 3.13a4 4 0 0 1 0 7.75" />
                            </svg>
                            Publisher: {book.publisher}
                        </span>
                        <span className="flex items-center gap-1">
                            <svg xmlns="http://www.w3.org/2000/svg" className="w-3.5 h-3.5 text-gray-400" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                                <path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z" />
                                <polyline points="14 2 14 8 20 8" />
                            </svg>
                            Page <span className={`${selected === 'pages' && 'text-pink-400 text-xl'}`}>{book.totalPages}</span>
                        </span>
                    </div>

                    {/* Divider */}
                    <div className="border-t border-gray-100 my-0.5"></div>

                    {/* Category, Rating, Button */}
                    <div className="flex items-center justify-between flex-wrap">
                        <div className='flex items-center gap-2'>
                            <span className="bg-blue-50 text-blue-500 text-xs font-medium px-4 py-1.5 rounded-full border border-blue-100">
                                Category: {book.category}
                            </span>
                            <span className={`${selected === 'rating' ? 'bg-pink-50 text-pink-400 text-xs font-medium px-4 py-1.5 rounded-full border border-orange-100' : 'bg-orange-50 text-orange-400 text-xs font-medium px-4 py-1.5 rounded-full border border-orange-100'}`}>
                                Rating: {book.rating}
                            </span>
                        </div>

                        <div>
                            <button
                                onClick={handleViewDetails}
                                className="ml-auto mt-2 bg-green-500 hover:bg-green-600 text-white text-xs font-semibold px-5 py-2 rounded-full transition-colors duration-200"
                            >
                                View Details
                            </button>

                            {/* <button
                                className="ml-auto bg-red-500 hover:bg-green-600 text-white text-xs font-semibold px-5 py-2 rounded-full transition-colors duration-200"
                            >
                                Back
                            </button> */}
                        </div>
                    </div>

                </div>
            </div>
        </div>
    );
};

export default ListCard;