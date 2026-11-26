import React from 'react'

const Footer = () => {
  return (
    <div className='mt-5'>
        <section className="row bg-dark p-4 text-light">
            <div className="col-md-4">
                <h2 className='text-light'>About us</h2>
                <p>We offer premium offers of natural yoghurts from the kenyan local farmers to bring forth the best products for you.</p>

            </div>
            <div className="col-md-4 text-center">
                <h2 className='text-light'>Contact us</h2>
                <input type="email" className="form-control"  placeholder='Enter your email'/><br />
                <textarea name="" id="" className="form-control" placeholder='Leave a message'></textarea><br />
                <button className='btn btn-danger w-100' type="submit">Send message</button>

            </div>
            <div className="col-md-4">
                <h2 className='text-light'>Stay connected</h2>
                
              <a href="https://www.facebook.com"><img src="/images/fb.svg" alt="" width={100} />
              </a>
               <a href="https://www.instagram.com/"><img src="/images/ig.svg" alt="" width={100} />
               </a>
                <a href="https://www.x.com"><img src="/images/x.svg" alt="" width={100} height={100} />
                </a>
            
            </div>

        </section>
        <footer className='bg-primary p-3 text-center'>
            <b>developed by Walii Ally ©2026</b>
        </footer>
    </div>
  )
}

export default Footer