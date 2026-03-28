import React from 'react';
import { UserStar  } from 'lucide-react';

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

const Book = ({ book }) => {
    return (
        <div className='h-full'>
            <div className="card w-full shadow-sm h-full flex flex-col">
                <figure className='h-64'>
                    <div className='flex h-full w-full items-center justify-center p-5 bg-base-300'>
                        <div className='h-full w-40'>
                            <img
                                src={book.image}
                                alt="Shoes"
                                className='h-full w-full object-contain' />
                        </div>
                    </div>
                </figure>
                <div className="card-body flex-1">
                    <div className='flex justify-start items-center gap-3 mb-3'>
                        {
                            book.tags.map((tag, index) => {
                                return (
                                    <div key={index} className='py-2 px-5 bg-base-200 rounded-full text-green-400'>
                                        {tag}
                                    </div>
                                )
                            })
                        }
                    </div>
                    <h2 className="card-title">{book.bookName}</h2>
                    <p className='opacity-80'>Author : {book.author}</p>
                    <div className='flex items-center justify-between border-t border-base-content/30 my-4 pt-4 border-dashed'>
                        <h1>
                            {book.category}
                        </h1>

                        <div className='flex items-center gap-2'>
                            <p>{book.rating}</p>
                            <UserStar  />
                        </div>
                    </div>
                    <div className="card-actions justify-end">
                        <button className="btn btn-primary btn-ghost">Buy Now</button>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default Book;