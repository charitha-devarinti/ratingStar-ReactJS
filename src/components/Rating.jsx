import { useState } from "react";
import Star from "./Star";
import Modal from "./Modal";
import Button from "./Button";
const Rating = ()=>{
 const [rating,setRating]=useState(0);
 const [hover,setHover]=useState(0);
 const [submitted,setSubmitted]=useState(false)


  const stars=Array.from( {length:5},(_,i)=>i+1 );
  const feedbackMessages=['Terrible','Poor','Fair','Good','Excellent']
  console.log(stars)

  const handleSubmit =()=>{
    if(rating >0 ){
      setSubmitted(true)
    }
  }

  //close model and reset UI
  const closeModal =()=>{
    setSubmitted(false);
    setRating(0);
    setHover(0);
  }
   
    return (
        <div className='rating-container'>
          <h2>Rate your Experience</h2>
          
          <div className="stars">
          
            {stars.map((star)=>(
              <Star 
              key={star}
               star={star}
                rating={rating} 
                hover={hover}
                ratingClick={setRating}
                hoverEnter={setHover}
                hoverLeave={()=>setHover(null)}/>
              // <span 
              //   onClick={()=>setRating(star)}
              //   onMouseEnter={()=>setHover(star)}
              //   onMouseLeave={()=>setHover(0)}
              //    key={star} className={`star ${star <= (hover || rating) ?'active':''}`}> 

              //    {'\u2605'}

              // </span>
         ))}
          </div>
          {rating > 0 && <p className="feedback">{feedbackMessages[rating-1]}</p>}

          {
            
          //   <button className="submit-btn"
          //  onClick={handleSubmit} 
          // disabled={rating===0}
          //  >
          //   Submit
          //  </button>
          
          }
           {/* Passing data as children  we are creating above button as child*/}

           <Button
            className='submit-btn'
            onClick={handleSubmit}
            disabled={rating===0}
            >
              Submit
            </Button>

          {/* modal */}
          {/* {
             submitted && (
              <div className="modal-overlay">
                <div className="modal">
                  <h2>Thank You</h2>
                  <p>You rated us {rating} star{rating > 1 ?'s':''}</p>
                  <button className="close-btn" onClick={closeModal}>Close</button>
                </div>
              </div>
             ) */}
          <Modal isOpen={submitted} onClose={closeModal} rating={rating}/>
           
        </div>
    )
}

export default Rating