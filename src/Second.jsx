import React from 'react'
import './Second.css'
function Second({username,userimgurl}) {
    return (
        <div>
            <div className='Main2'>
                <h1>{username}</h1>
                <img src={userimgurl} alt="" />
            </div>
        </div>
            
        
    )
}
export default Second