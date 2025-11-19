import React from 'react'
import AddItems from './AddItems'
import { HeaderSection } from './HeaderSection'
import { FooterSection } from './FooterSection'

function Quotation_form() {
  return (
    <div className='form_body'>
        <HeaderSection/>
        <AddItems/>
        <FooterSection/>
    </div>
  )
}

export default Quotation_form