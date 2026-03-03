import React from 'react';

export const Title = ({text}) => {
    return (
        <div className='title'>
            <h2>{text  || 'Sin titulo'}</h2>
            <div className='title-underline'></div>
        </div>
    )
}