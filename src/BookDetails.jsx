import React from 'react';
import { ArrowBigLeft } from 'lucide-react';
// {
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

const BookDetails = ({ setPage, bookDetails }) => {
    // console.log(bookDetails)
    return (
        <>
            <div className='text-left container mx-auto px-5'>
                <button
                    onClick={() => setPage('listed-books')}
                    className='btn text-white bg-red-400 px-5 rounded-full'><ArrowBigLeft></ArrowBigLeft> Back</button>
            </div>
            <div className='container mx-auto my-5 p-5 grid grid-cols-1 md:grid-cols-[1fr_2fr] md:items-stretch md:auto-rows-fr gap-8'>
                <div className='flex justify-center'>
                    <div className='w-96 p-10 bg-base-300 rounded-2xl'>
                        <img className='h-full w-full object-contain' src={bookDetails.image} alt={bookDetails.bookName} />
                    </div>
                </div>

                <div className="details space-y-5">
                    {/* author and name */}
                    <h1 className='text-4xl'>{bookDetails.bookName}</h1>
                    <p className='text-xl opacity-80'>By : {bookDetails.author}</p>

                    <div className="category border-t border-b border-black/30 py-3">
                        {bookDetails.category}
                    </div>

                    <div className="review">
                        <span className='font-semibold'>Review</span> : <span className='opacity-80'>
                            {bookDetails.review}
                        </span>
                    </div>

                    <div className="tags flex items-center gap-2 border-b border-black/30 pb-5">
                        <div className='font-semibold'>Tag</div>

                        {
                            bookDetails.tags.map(tag => <div className="bg-green-100 text-purple-600 text-xs font-semibold px-3 py-1 rounded-full">
                                {tag}
                            </div>)
                        }
                    </div>

                    <div className="summary space-y-3">
                        <div className='flex items-center justify-between'>
                            <p className='opacity-80'>Number of Pages :</p>
                            <p className='font-semibold'>{bookDetails.totalPages}</p>
                        </div>

                        <div className='flex items-center justify-between'>
                            <p className='opacity-80'>Publisher :</p>
                            <p className='font-semibold'>{bookDetails.publisher}</p>
                        </div>

                        <div className='flex items-center justify-between'>
                            <p className='opacity-80'>Year of Publishing :</p>
                            <p className='font-semibold'>{bookDetails.yearOfPublishing}</p>
                        </div>

                        <div className='flex items-center justify-between'>
                            <p className='opacity-80'>Rating :</p>
                            <p className='font-semibold'>{bookDetails.rating}</p>
                        </div>
                    </div>

                    <div className='text-right'>
                        <button onClick={() => setPage('listed-books')} className='btn btn-error'>Back</button>
                    </div>
                </div>
            </div>
        </>
    );
};

export default BookDetails;