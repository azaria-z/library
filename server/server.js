import express from "express";
import books from "./db.js"; // שים לב לסיומת .js בקובץ
import cors from 'cors';

const app = express();
const port = 3000;



app.use(cors());
app.use(express.json())


// פונקציות
// אני צריכה לבדוק איזה פונקציות אני צריכה לעשות
app.get('/api/books',(req,res)=>{
    res.send(books);
})

app.post('/api/books/setRating',(req,res)=>{
    const bookName=req.body.bookName;
    const rating=req.body.rating;

    books.forEach((b)=>{
        if (b.name === bookName) {
            b.rating = rating;
            console.log("success")
        } 
    })
})

app.post("/api/books/AddBook",(req,res)=>{
    const newBook=req.body.newBook;
    if (newBook){
        books.push(newBook);
        console.log(`book ${newBook?.name} add successfully`)
        return res.json({books:books})
    }
    else{
        console.log(`don't get book`)
        console.log({newBook})
    }
        
})

app.post("/api/books/addAmount",(req,res)=>{
    const name=req.body.name;
    const amount=req.body.amount
    if (amount&&name){
        books.forEach((b)=>{
            if (b.name===name){
                b.amount+=amount;
                console.log(`book ${b.name} add ${b.amount}`)
                return res.json({ updatedAmount: b.amount });
            }

        })
    }
    else{
        console.log(`dont get current params`)
    }
})


app.delete("/api/books/remove",(req,res)=>{
    const index=req.body.index;
    if(index>=0 && index<books.length){
        books.splice(index, 1); // מסיר את הספר מהמערך
        return res.json({ books: books });
        }

    else{
        console.log({index})
        console.log(`dont get current params`)
    }

    
})



app.listen(port, () => console.log('our school app is listening at port 3000'))


