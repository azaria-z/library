
import React,{useState,useEffect}  from 'react'
import Axios from "axios"
import style from './Book.module.css'
import { useParams } from 'react-router-dom'


// דף של תצוגת ספר נפרד

export default function Book(props) {

    const{name="BookName",price=30,discount=0,amount=0,type="",author="anonymous",finalRating=0,updateRating  }=props
    console.log(amount)


    const [currentAmount,setCurrentAmount]=useState(amount)
    const [inputAmount, setInputAmount] = useState('');
    const[flag,setFlag]= useState(false)

    const [rating,setRating]=useState(0)
    // const [finalRating,setFinalRating]=useState(0)



    function RatingHandle() {
      updateRating(Number(rating));
        setRating(0);
      }


  function AddBook(){
    if (amount>0){
      alert(`Add ${name} to beg`)
    }
  }

    function ChangeFlag(){
      setFlag(!flag)
    }

    function handleChange(e){
      setInputAmount(e.target.value)
    }

    
    function handleMakeChange(){
      const parsed = parseInt(inputAmount);
      Axios.post("http://localhost:3000/api/books/addAmount",{
        name:name,
        amount:parsed
      })
      .then((res)=>{
        console.log(res);
        setCurrentAmount(res.data.updatedAmount);
        console.log(res.data)      

        
      })
    .catch((error)=>{
      console.log(error);
    })
      setInputAmount('');
    }
  
  // function Remove(){

  // }

    return (
        <div className={discount > 30? style.book: style.specialBook}
             style={{opacity:currentAmount == 0? 0.5 : 1 , background:flag? "linear-gradient(135deg, #eafcf9ff 0%, #59a3e1ff 100%)" : undefined}}>
          <div className={style.headerRow}>
            <h2 className={style.name}>{name}</h2>
            <div className={style.ratingBox}>{finalRating}</div>
          </div>
          {discount>0?
          <>
            <del > original price {price} </del>
            <p className={style.newPrice}> New Price: {price*(discount/100)}</p>
            <p className={style.discount}>Discount: {discount}%</p>
          </>
          :
          <p> price {price}</p>
          }
          {currentAmount > 0? <p> amount:{currentAmount}</p> : <p>Out of stock</p> }
        <p>type: {type}</p>
        <p>author: {author}</p>
        <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
          <input type='number' value={inputAmount} min="0" onChange={handleChange}  placeholder='enter amount'   />
          <button onClick={handleMakeChange}>Add</button>
            
        </div>  
{/* <br/> */}

        <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
            <input type="range" min={0} max={10} value={rating} onChange={(e)=>{setRating(e.target.value)}}/>
            <p>{rating}</p>
            <button onClick={RatingHandle}>to rank</button>
        </div>
        <button hidden={currentAmount === 0}
            className={style.button}
            onClick={AddBook}>Add Book</button>
        <button hidden={currentAmount === 0} 
                className={style.question}
                onClick={ChangeFlag}
                >❓</button>
        {/* <button onClick={Remove}>Remove</button> */}
        
        </div>
    )
}
