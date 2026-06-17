import "../index.css";

function Hero()
{
    return(
<>
<div className ="hero">

<div className = "left hero-sections ">
    <div >
        <h1> MERN STACK TRAINING</h1>
    </div>

    <div className="hero-description"><p>
        Lorem ipsum dolor sit amet, consectetur adipisicing elit.
         Quaerat facere facilis natus, maiores laboriosam officiis modi at odio?
          Quibusdam veniam, earum quae cupiditate a vero! Nam, ea! Dolorem, sunt veniam? Lorem ipsum dolor sit amet consectetur adipisicing elit. Quos quibusdam dolores illum voluptates natus excepturi ipsa dignissimos id, corrupti, maxime sequi repellat vero quo eaque nisi quae at nam quod!
       Lorem ipsum dolor sit amet, consectetur adipisicing elit.
         Quaerat facere facilis natus, maiores laboriosam officiis modi at odio?
          Quibusdam veniam, earum quae cupiditate a vero! Nam, ea! Dolorem, sunt veniam? Lorem ipsum dolor sit amet consectetur adipisicing elit. Quos quibusdam dolores illum voluptates natus excepturi ipsa dignissimos id, corrupti, maxime sequi repellat vero quo eaque nisi quae at nam quod!
        </p>
    </div>
    
    <div className ="hero-meta">
      <div className="hero-meta-data">Date </div>
      <div className="hero-meta-data">Time</div>
      <div className="hero-meta-data">Author </div>

    </div>
</div>

<div className="right hero-sections hero-img">
    
   <img src="https://images.pexels.com/photos/34870437/pexels-photo-34870437.jpeg" /> 
</div>



</div>

</>
    );
}

export default Hero