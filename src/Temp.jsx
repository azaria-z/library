


// פה אני שמה את כל מה שלא השתמשתי

// המערך של הספרים

  // const bookTypes = {adult:"adult", teens:"teens", children:"children"};//Enums/QuestionTypes.js

  // const [books,setBooks]= useState([
  //   {name:"xxx",price:12,discount:0,amount:30,type:bookTypes.adult,author:"zzz",finalRating:0,users:0},   
  //   {name:"yyy",price:20,discount:20,amount:0,type:bookTypes.children,author:"zzz",finalRating:0,users:0},
  //   {name:"fff",price:100,discount:40,amount:10,type:bookTypes.teens,author:"zzz",finalRating:0,users:0}
  // ])


  //fetch קבלת נתונים מהשרת ע"י 

//קבלת כל הנתונים מהשרת
  // בפעם הראשונה שהשרת עולה
  //  useEffect(() => {
  //     (async function() {
  //         const res = await fetch('http://localhost:3000/api/books');
  //         const data = await res.json();
  //         setBooks(data);
  //     })()}, [])

  //fetch עידכון נתונים ע"י 

  // // שליחת בקשה לעידכון
  // function SetRating(rating,name){
  //   fetch('http://localhost:3000/api/books/setRating', {
  //     method: 'POST',
  //     headers: {
  //       Accept: 'application/json',
  //       'Content-Type': 'application/json',
  //     },
    
  //     body: JSON.stringify({
  //       rating: rating,
  //       bookName: name,
  //     }),
  //   })
  //   .then((res)=>{
  //     if (!res){
  //       throw new Error(`server error: ${res.statuse}`);
  //     }
  //     return res.json();
  //   })
  //   .then((data)=>{
  //     console.log(`success`,data);
  //   })
  //   .catch((error)=>{
  //     console.error('Request failed:',error)
  //   })
  // }
