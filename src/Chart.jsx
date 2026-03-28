
import { use, useState, useEffect } from 'react';
import { Bar, BarChart, ResponsiveContainer, Tooltip, XAxis, YAxis } from 'recharts';

// {
//     "bookId": 8,
//     "bookName": "The Alchemist",
//     "author": "Paulo Coelho",
//     "image": "https://i.ibb.co.com/zS9jsdK/18144590.jpg",
//     "review": "Paulo Coelho's 'The Alchemist' is an inspiring and deeply spiritual fable about following one's dreams and listening to the soul of the world. The story follows Santiago, a young Andalusian shepherd, on his transformative journey across the desert to find a hidden treasure near the Egyptian pyramids. Along the way, he encounters wise mentors and life-changing experiences that illuminate the importance of pursuing one's Personal Legend. Coelho's prose is simple yet profoundly moving, weaving philosophical insight into an accessible and beautifully told adventure. A book that has touched millions of hearts worldwide, 'The Alchemist' is a timeless reminder that the journey itself is the greatest treasure.",
//     "totalPages": 177,
//     "rating": 4.6,
//     "category": "Fiction",
//     "tags": ["Philosophical", "Adventure"],
//     "publisher": "HarperCollins",
//     "yearOfPublishing": 1988
//   }

function CustomToolTip({ payload, label, active }) {
    console.log(payload)
    if (active && payload && payload.length) {
        return (
            <div className="custom-tooltip"
                style={{
                    border: '1px solid #d88488',
                    backgroundColor: '#fff',
                    padding: '10px',
                    borderRadius: '5px',
                    boxShadow: '1px 1px 2px #d88488',
                    minWidth: '180px',
                }}
            >
                <p className="label" style={{ margin: '0 0 6px', fontWeight: '700', color: '#0f172a' }}>
                    {label}
                </p>

                <div style={{ borderTop: '1px dashed #e5e7eb', paddingTop: '6px' }}>
                    {payload.map((entry) => {
                        // Show actual rating value, not scaled version
                        const displayValue = entry.dataKey === 'ratingScaled' 
                            ? (entry.value / 100).toFixed(1) 
                            : entry.value;
                        const displayName = entry.dataKey === 'ratingScaled' ? 'rating' : entry.name;
                        
                        return (
                            <p
                                key={entry.dataKey}
                                style={{
                                    margin: '4px 0',
                                    color: '#334155',
                                    display: 'flex',
                                    justifyContent: 'space-between',
                                    alignItems: 'center',
                                    gap: '10px',
                                }}
                            >
                                <span style={{ display: 'flex', alignItems: 'center', gap: '6px' }}>
                                    <span
                                        style={{
                                            width: '9px',
                                            height: '9px',
                                            borderRadius: '9999px',
                                            backgroundColor: entry.color,
                                            display: 'inline-block',
                                        }}
                                    ></span>
                                    {displayName}
                                </span>
                                <strong style={{ color: '#0f172a' }}>{displayValue}</strong>
                            </p>
                        );
                    })}
                </div>

            </div>
        )
    }

    return null;
}

const Chart = ({ booksPromise }) => {
    const booksDataRes = use(booksPromise)
    const booksData = booksDataRes.data
    // console.log(booksData)

    const [isMobile, setIsMobile] = useState(false);

    useEffect(() => {
        const checkMobile = () => {
            setIsMobile(window.innerWidth < 768);
        };
        
        checkMobile();
        window.addEventListener('resize', checkMobile);
        
        return () => window.removeEventListener('resize', checkMobile);
    }, []);

    const chartData = booksData.map(data => {
        const bookData = {
            id: data.bookId,
            name: data.bookName,
            rating: data.rating,
            ratingScaled: isMobile ? data.rating * 100 : data.rating, // Scale up for mobile visibility
            pages: data.totalPages,
            year: data.yearOfPublishing
        }

        return bookData
    })
    return (
        <div className='border w-full max-w-5xl md:mx-auto border-amber-400 py-3 px-0'>
            <ResponsiveContainer width="100%" height={isMobile ? 500 : 400}>
                <BarChart 
                    data={chartData} 
                    layout={isMobile ? "vertical" : "horizontal"}
                    margin={isMobile ? { top: 5, right: 10, left: 0, bottom: 5 } : { top: 5, right: 20, left: 0, bottom: 5 }}
                >
                    {isMobile ? (
                        <>
                            <XAxis type="number" tick={{ fontSize: 10 }} />
                            <YAxis 
                                type="category" 
                                dataKey={'name'}
                                width={100}
                                tick={{ fontSize: 10 }}
                                tickFormatter={(value) => value.length > 12 ? `${value.slice(0, 12)}...` : value}
                            />
                        </>
                    ) : (
                        <>
                            <XAxis
                                dataKey={'name'}
                                interval={0}
                                angle={-35}
                                textAnchor='end'
                                height={90}
                                tick={{ fontSize: 15 }}
                                tickFormatter={(value) => value.length > 16 ? `${value.slice(0, 16)}...` : value}
                            />
                            <YAxis yAxisId='left' tick={{ fontSize: 12 }} />
                            <YAxis yAxisId='right' orientation='right' tick={{ fontSize: 12 }} />
                        </>
                    )}
                    <Tooltip content={CustomToolTip} />
                    {isMobile ? (
                        <>
                            <Bar dataKey={'ratingScaled'} fill='#2563EB' name='rating' />
                            <Bar dataKey={'pages'} fill='#F59E0B' />
                            <Bar dataKey={'year'} fill='#10B981' />
                        </>
                    ) : (
                        <>
                            <Bar yAxisId='left' dataKey={'rating'} fill='#2563EB' />
                            <Bar yAxisId='right' dataKey={'pages'} fill='#F59E0B' />
                            <Bar yAxisId='right' dataKey={'year'} fill='#10B981' />
                        </>
                    )}
                </BarChart>
            </ResponsiveContainer>
        </div>
    )

};

export default Chart;