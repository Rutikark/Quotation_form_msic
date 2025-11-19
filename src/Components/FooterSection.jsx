import React ,{useState} from 'react'

export const FooterSection = () => {
    const [terms, setTerms] = useState(
     `1)Prices are valid for 7 days from the date of quotation.\n2)Warranty as per manufacturer tems.
     \n3Transportation and handling charges are extra.\n4)Instalation charges are additional unless specifically mentioned in quotation.)`
  )

  return (
    <div className='more-info'>
         {/* <div className="notes">
          <h2>Notes:</h2>
          <input type="text" />
         </div> */}
         
         <div className="company-name">
        <pre>If you have any questions about this price quote, please contact <br />
          Rohit Katagennavar, Phone:8147273808, E-mail:rohitkatagennavar@gmail. <br />
          Thank You For Your Business!
        </pre>
          <p>Powered by <span>Meet Solutions</span></p>
         </div>
    </div>
  )
}
