import React,{useState} from 'react'
import "./AddBook.css"
import useBooks from '../../Hooks/UseBooks';


//דף זה  עוסק בטיפול בטופס להוספת ספר

export default function AddBook() {

 

    const {handleAddBook}=useBooks()
    const [name, setName] = useState('');
    const [price, setPrice] = useState('');
    const [amount, setAmount] = useState('');
    const [author, setAuthor] = useState('');
    const [type, setType] = useState('');


    function handleSubmit(e) {
        e.preventDefault(); // מונע רענון דף

        const newBook = {
          name,
          price: parseFloat(price),
          amount: parseInt(amount),
          author,
          type: type
        };

        if (handleAddBook) {
          handleAddBook(newBook); // שלח את הספר החוצה לקומפוננטת האב
        }

        // איפוס הטופס
        setName('');
        setPrice('');
        setAmount('');
        setType('');
        setAuthor('');
        }

   
    
    function Reset(){
           setName('');
           setPrice('');
           setAmount('');
           setType('');
           setAmount('');
   } 
    
  return (
    <div className='container'>
    <form onSubmit={handleSubmit}>
        <h2>Add Book</h2>

        <label>Name:</label>
        <input type="text" id="name" value={name} onChange={(e)=>setName(e.target.value)} placeholder='Enter name' required/>

        <label>Price:</label>
        <input type="number" min={0} value={price} onChange={(e)=>setPrice(e.target.value)} step="0.01" id="price" placeholder='Enter price' required/>

        <label>Amount:</label>
        <input type="number" min={0} value={amount} onChange={(e)=>setAmount(e.target.value)} id="amount" placeholder='Enter amount'/>

        <label>author:</label>
        <input type="text" id="author" value={author} onChange={(e)=>setAuthor(e.target.value)} placeholder='Enter author' required/>

        <label>Type:</label>
        <select onChange={(e)=>setType(e.target.value)} required>
            <option value="children" >children</option>
            <option value="teens" >teens</option>
            <option value="adult" >children</option>
        </select>
        {/* <input  type="number" min={0} max={3} value={type} onChange={(e)=>setType(e.target.value)} id="type" placeholder='Enter type' required/> */}

        <button type='reset' onClick={Reset}>Cancel</button>
        <button type='submit'>Submit</button>
    </form>
  </div>
  )
}
