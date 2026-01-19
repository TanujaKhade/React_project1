import React from 'react'
import Footer from './Footer'
import './About.css'
import { useNavigate } from "react-router-dom";
const About = () => {

  

  const nav = useNavigate()

  const GoHome=()=>{
    nav('/')
  }
    
  return (
    <div>
<div className='container-fluid'>
    <div className='row'>
        <div className='col-md-12'>
            <h3 className='text-center'>About</h3>
            
            
             <div className='d-flex justify-content-center'>
        <button className='btn btn-info-outline btn-sm ' onClick={()=>GoHome()}>Home</button>
      </div>
                </div>

    </div>

</div>




      <div className='container-fluid'>
        
            
            <div className='justify-content-center '>
                <img src="about1.png" alt="center" className='img-fluid'  />

          
          

        </div>


      </div>


      {/* ******************** About Furnisy ***************** */}

       <div className='container-fluid pt-5 mt-5'>
<div className='row justify-content-around'>
  <div className='col-md-5'>
    <img src="AbC.png" className='w-100' alt="" />

  </div>
  <div className='col-md-5'>
    <div>
      <h1>About Furnisy</h1>
      <p>Our goal is to provide you with furniture that not only looks stunning but also serves your needs and lasts for years to come. We prioritize quality in everything we do. From the materials we use to the craftsmanship of our products, we ensure that every piece meets our high standards of excellence.

you with furniture that not only looks stunning but also serves your needs and lasts for years to come. We prioritize quality in everything we do. From the materials we use to the craftsmanship of our products, we ensure that every piece meets our high standards of excellence.</p>
    
    
    </div>

    <div className='pt-5 mt-5'>
       

    </div>



    

    

    

  </div>

</div>
  </div>

{/* *******************************Discover The Furnisy Shopping Experience******** */}

<div className='container-fluid pt-5'>
  <div className=' d-flex'>
    <div className='col-md-6'>
<h3>Discover The Furnisy Shopping Experience</h3>
<p>Explore our carefully curated collections, featuring the latest furniture design home decor. Our diverse range of styles fits every taste and space.</p>

<ul>
  <li  className='pt-3'>User-Friendly Website</li>
    <li  className='pt-3'>Fast & Free Shipping</li>
      <li  className='pt-3'>24/7 Customer Support</li>
        <li className='pt-3'> High-Quality Furniture</li>
          <li  className='pt-3'>Exchanges & Returns</li>
</ul>  


    </div>
    <div className='col-md-6'>
      <img src="ab2.png" alt="" className='img-fluid w-75 h-100' />
          </div>


  </div>

</div>


<div className='container-fluid '>

  <h1 className='text-center pt-5'>What People Are Saying</h1>

  {/* ******************88 coursol****************** */}



  <div id="carouselExample" class="carousel slide">
  <div className="carousel-inner ">
    <div className="carousel-item active ">
      <img src="c1.png" className="d-block w-75  mx-auto" alt="..."/>
    </div>
    <div className="carousel-item ">
      <img src="c2.png" className="d-block w-75  mx-auto" alt="..."/>
    </div>
    <div className="carousel-item">
      <img src="c3.png" className="d-block w-75  mx-auto" alt="..."/>
    </div>
  </div>
    <span className="carousel-control-prev-icon" aria-hidden="true"></span>
    <span className="visually-hidden">Previous</span>
  <button className="carousel-control-prev" type="button" data-bs-target="#carouselExample" data-bs-slide="prev">
  </button>
  <button className="carousel-control-next" type="button" data-bs-target="#carouselExample" data-bs-slide="next">
    <span className="carousel-control-next-icon" aria-hidden="true"></span>
    <span className="visually-hidden">Next</span>
  </button>
</div>
</div>


  {/* ******************************* */}

  {/* **************Subscribe to our newsletter and Grab 30% OFF*************** */}


  <div className='container-fluid' style={{ backgroundColor: "#f8f8f8" }}> 
    <div className=' d-flex'>
      <div className='col-md-6' >
<h1>Subscribe to our newsletter and Grab 30% OFF</h1>
We believe in keeping you at the forefront of innovation information, and inspiration. That's why we invite you to.
 </div>

      <div className='col-md-6'  >
<form action="" className='text-center p-5 mt-5' >
  
  <input type="email" name="email" placeholder='your email address' style={{borderRadius:'10px'}}  />
   <button className='bg bg-dark-lg' style={{borderRadius:'30px', backgroundColor:'black', color:'white'}}>Subscribe</button>
</form>
      </div>

    </div>

  </div>



  {/* *********** Furniture Gallery***********8 */}

 <div className='container-fluid pt-5'>
  <h1>Furniture Gallery</h1>

  <div className='d-flex pt-3 gap-1'>
    <div className='col-md-3'>
      <div className='card hover-card'>
        <div className='card-body p-0 m-0'>
          <img src="g1.png" className='hover-img' alt="" />
        </div>
      </div>
    </div>

    <div className='col-md-3'>
      <div className='card hover-card'>
        <div className='card-body p-0 m-0'>
          <img src="g2.png" className='hover-img' alt="" />
        </div>
      </div>
    </div>

    <div className='col-md-3'>
      <div className='card hover-card'>
        <div className='card-body p-0 m-0'>
          <img src="g3.png" className='hover-img' alt="" />
        </div>
      </div>
    </div>

    <div className='col-md-3'>
      <div className='card hover-card'>
        <div className='card-body p-0 m-0'>
          <img src="g4.png" className='hover-img' alt="" />
        </div>
      </div>
    </div>
  </div>
</div>



<div>
  <Footer></Footer>
</div>
    </div>
  )
}

export default About
