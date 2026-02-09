import React from 'react';
import { Link } from 'react-router';


const NewsDetailsCard = ({news}) => {

    console.log(news);
    return (
        <div className="bg-white p-4 rounded-lg shadow-md space-y-5">
            <img className='w-full h-[350px] object-cover' src={news.image_url} alt="" />
            <h2 className='text-2xl'>{news.title}</h2>
            <p>{news.details}</p>
            <Link to={`/category/${news.category_id}`} className="btn btn-secondary">All News in this category</Link>
        </div>
    );
};

export default NewsDetailsCard;