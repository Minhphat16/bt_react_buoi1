import React from 'react'

const BaiTapThucHanhLayout = () => {
  return (
    <div>

      {/* HEADER */}
      <nav className="navbar navbar-dark bg-dark navbar-expand-lg">
        <div className="container">
          <a className="navbar-brand" href="#">Start Bootstrap</a>

          <ul className="navbar-nav ms-auto">
            <li className="nav-item">
              <a className="nav-link" href="#">Home</a>
            </li>

            <li className="nav-item">
              <a className="nav-link" href="#">About</a>
            </li>

            <li className="nav-item">
              <a className="nav-link" href="#">Services</a>
            </li>

            <li className="nav-item">
              <a className="nav-link" href="#">Contact</a>
            </li>
          </ul>
        </div>
      </nav>


      {/* BANNER */}
      <div className="container mt-4">
        <div className="bg-light p-5 text-center rounded">
          <h1>A Warm Welcome!</h1>
          <p>
            Lorem ipsum dolor sit amet consectetur adipisicing elit.
          </p>

          <button className="btn btn-primary">
            Call to action!
          </button>
        </div>
      </div>


      {/* CARD */}
      <div className="container mt-4">
        <div className="row">

          <div className="col-md-3">
            <div className="card text-center">
              <img
                src="https://via.placeholder.com/500x325"
                className="card-img-top"
                alt=""
              />

              <div className="card-body">
                <h5 className="card-title">Card title</h5>

                <p className="card-text">
                  Lorem ipsum dolor sit amet consectetur.
                </p>

                <button className="btn btn-primary">
                  Find Out More!
                </button>
              </div>
            </div>
          </div>


          <div className="col-md-3">
            <div className="card text-center">
              <img
                src="https://via.placeholder.com/500x325"
                className="card-img-top"
                alt=""
              />

              <div className="card-body">
                <h5 className="card-title">Card title</h5>

                <p className="card-text">
                  Lorem ipsum dolor sit amet consectetur.
                </p>

                <button className="btn btn-primary">
                  Find Out More!
                </button>
              </div>
            </div>
          </div>


          <div className="col-md-3">
            <div className="card text-center">
              <img
                src="https://via.placeholder.com/500x325"
                className="card-img-top"
                alt=""
              />

              <div className="card-body">
                <h5 className="card-title">Card title</h5>

                <p className="card-text">
                  Lorem ipsum dolor sit amet consectetur.
                </p>

                <button className="btn btn-primary">
                  Find Out More!
                </button>
              </div>
            </div>
          </div>


          <div className="col-md-3">
            <div className="card text-center">
              <img
                src="https://via.placeholder.com/500x325"
                className="card-img-top"
                alt=""
              />

              <div className="card-body">
                <h5 className="card-title">Card title</h5>

                <p className="card-text">
                  Lorem ipsum dolor sit amet consectetur.
                </p>

                <button className="btn btn-primary">
                  Find Out More!
                </button>
              </div>
            </div>
          </div>

        </div>
      </div>


      {/* FOOTER */}
      <footer className="bg-dark text-white text-center p-3 mt-4">
        Copyright © Your Website 2024
      </footer>

    </div>
  )
}

export default BaiTapThucHanhLayout