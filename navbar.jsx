
import './navbar.css';

function Button(props) {
  return (
   
    <div className="butn">
      <button>{props.name}</button>
    </div>
  );
}

function Navbar() {
  return (
    <>
      <div className="tab">
        <header>
          <nav>
            <a className="si">jd</a>

            <ul className="links">
              <li><a href="#">Home</a></li>
              <li><a href="#">About</a></li>
              <li><a href="#">Skills</a></li>
              <li><a href="#">Projects</a></li>
              <li><a href="#">Contact</a></li>
            </ul>
          </nav>
        </header>
      </div>

      <div className="state">
        <h3>siva</h3>
        <h2>Full stack developer</h2>
        <p>Passionate about creating elegant solutions to complex problems.</p>
        <p>Specialized in modern web technologies and architecture.</p>
        <br />

        <Button name="GitHub" />
        <Button name="LinkedIn" />
        <Button name="Twitter" />
      </div>
      </>


  );
}

export { Navbar, Button };