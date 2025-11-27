
export default function Navbar() {
    return (
      <nav className="navbar navbar-expand-lg fixed-top" style={{ backgroundColor: "#184E77" }}> {/* Custom color */}
        <div className="container-fluid">
          <a className="navbar-brand" style={{color:"#D9ED92"}} href="#">Dern-Support</a> {/* White text for contrast */}
          <button className="navbar-toggler" type="button" data-bs-toggle="collapse" data-bs-target="#navbarNav" aria-controls="navbarNav" aria-expanded="false" aria-label="Toggle navigation">
            <span className="navbar-toggler-icon"></span>
          </button>
          <div className="collapse navbar-collapse" id="navbarNav">
            <ul className="navbar-nav ms-auto">
              <li className="nav-item">
                <a className="nav-link active" style={{color:"#D9ED92"}} href="/#aboutus">Home</a>
              </li>
              <li className="nav-item">
                <a className="nav-link "style={{color:"#D9ED92"}} href="/#comments">Comments</a>
              </li>
              <li className="nav-item">
                <a className="nav-link"style={{color:"#D9ED92"}} href="/#askforhelp">Ask For Help</a>
              </li>
            </ul>
          </div>
        </div>
      </nav>
    );
  }
  