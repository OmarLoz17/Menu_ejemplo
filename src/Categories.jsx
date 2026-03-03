import React from 'react';

export const Categories = ({categories, filterItems}) => {
    return(
        <div className="btn-container">
            {
                categories.map((categorie) => {
                    return(
                        <button
                        className='btn'
                        onClick={() => filterItems(categorie)}
                        key={categorie}                
                        type='button'     
                        >
                            {categorie}
                        </button>
                    )
                })
            }
        </div>
    )
}