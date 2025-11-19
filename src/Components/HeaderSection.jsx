import React from 'react'
import logoImage from "./msic_logo.jpeg"

export const HeaderSection = () => {
  return (
    <div>
      <h2>Quotation</h2>
              <div className="addr-owner">
                <div className='addr-left'>
                  MEET SOLUTION IN CORPORATION <br />
                   RAMLINGKIND GALLI ,Belagavi, Karnataka 
                </div>
                <div className='addr-right'>
                 <img src={logoImage} alt="" />
                 <input type="text" placeholder='Estimate No.' />
                </div>
              </div>
    </div>
  )
}
