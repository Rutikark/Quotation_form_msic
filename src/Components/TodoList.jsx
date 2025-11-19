import React,{useState} from 'react'

function TodoList() {
  
  const[input, setInput] = useState("")
  
  const[listOfItems, setListOfItems] =useState([])
  const addNewItem = ()=>{
    const item = {
      SLNO :1,
      Item:"",
      Quantity:0,
      unit:1,
      Rate:0.00,
      Amount:0.00
    }
    setListOfItems((prev)=>[...prev,item])
    console.log("button clicked")
  }
  return (
    <div>
        <table className='item-table'>
          <tr>
            <th>SLNO</th>
            <th>Item</th>
            <th>Quantity</th>
            <th>Unit</th>
            <th>Rate</th>
            <th>Amount</th>
          </tr>
            <tr>
              <td><input type="text" className='item-space' /></td>
              
              <td><input type="text"   onChange={(e)=>setInput(e.target.value)}/></td>
              
              <td><input type="text"  onChange={(e)=>setInput(e.target.value)}/></td>
              
              <td><input type="text" onChange={(e)=>setInput(e.target.value)}/></td>
              
              <td><input type="text" onChange={(e)=>setInput(e.target.value)}/></td>
              <td><input type="text" onChange={(e)=>setInput(e.target.value)}/></td>
             </tr>
           {listOfItems.map((t)=>{
             <tr>
              <td>{t.SLNO}</td>
              <td>{t.Item}</td>
              <td>{t.Quantity}</td>
              <td>{t.Unit}</td>
              <td>{t.Rate}</td>
              <td>{t.Amount}</td>
             </tr>
           })}
        </table>
    
        <button onClick={()=>{addNewItem()}}>+ Add Item</button>
    </div>
  )
}

export default TodoList