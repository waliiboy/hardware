const Videos = () => {
  return (
    <div className="container mt-5">
      {/* Section 1 */}
      <h2 className="text-center text-success mb-4">SAMPLE VIDEOS</h2>
      <section className="row">
        {/* Child 1 goes here (col-md-4) */}
        <div className="col-md-4 mb-4">
           <video
            className="w-100 rounded-1 shadow"
            style={{ height: "220px", objectFit: "cover" }}
            controls
          >
            <source src="/images/video1.mp4" type="video/mp4" /> 
          </video>
        
          <h5 className="mt-2 text-center">kapeche enterprise</h5>
          <p className="text-center text-muted">
            Get our products from our shops.
          </p>
        </div>

        {/* Child 2 goes here (col-md-4) */}
        <div className="col-md-4 mb-4">
           <video
            className="w-100 rounded-1 shadow"
            style={{ height: "220px", objectFit: "cover" }}
            controls
          >
            <source src="/images/video2.mp4" type="video/mp4" />
          </video>


           <h5 className="mt-2 text-center">kapeche enterprise</h5>
          <p className="text-center text-muted">
            Get our products from our shops.
          </p>
        </div>

        {/* Child 3 goes here (col-md-4) */}
        <div className="col-md-4 mb-4">
             <video
            className="w-100 rounded-1 shadow"
            style={{ height: "220px", objectFit: "cover" }}
            controls
          >
            <source src="/images/video3.mp4" type="video/mp4" />
          </video>
           <h5 className="mt-2 text-center">kapeche enterprise</h5>
          <p className="text-center text-muted">
            Get our products from our shops.
          </p>
        </div>
      </section>
      {/* end of section 1 */}

      <hr className="my-5" />

      {/* Section 2 */}
      {/* NB: You can copy paste section 1 and pasted it here */}
    </div>
  );
};

export default Videos;