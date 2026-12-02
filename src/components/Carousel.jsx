import React from 'react'

const Carousel = () => {
  return (
   <div className='mt-5'  id="carouselExampleAutoplaying" class="carousel slide" data-bs-ride="carousel">
  <div class="carousel-inner">
    <div class="carousel-item active"> 
      {/* hgygyff */}
      <img src="/images/carousel1.png" class="d-block w-100" alt="..." height={1200}/>
    </div>
    <div class="carousel-item">
      <img src="/images/carousel2.png" class="d-block w-100" alt="..." height={1200}/>
    </div>
    <div class="carousel-item">
      <img src="/images/carousel3.png" class="d-block w-100" alt="..." height={1200}/>
    </div>
     <div class="carousel-item">
      <img src="/images/carousel4.png" class="d-block w-100" alt="..." height={1200}/>
    </div>
     <div class="carousel-item">
      <img src="/images/carousel5.png" class="d-block w-100" alt="..." height={1200}/>
    </div>
  </div>
  <button class="carousel-control-prev" type="button" data-bs-target="#carouselExampleAutoplaying" data-bs-slide="prev">
    <span class="carousel-control-prev-icon bg-primary" aria-hidden="true"></span>
    <span class="visually-hidden">Previous</span>
  </button>
  <button class="carousel-control-next" type="button" data-bs-target="#carouselExampleAutoplaying" data-bs-slide="next">
    <span class="carousel-control-next-icon bg-primary" aria-hidden="true"></span>
    <span class="visually-hidden">Next</span>
  </button>
</div>
  )
}

export default Carousel