import"./Experience.css"
function Experience(){
    return(
        <div className="timeline">

  {/* Left Side Years */}
  <div className="years">
    <p>(2023 - Present)</p>
    <p>(2021 - 2023)</p>
    <p>(2017 - 2021)</p>
  </div>

  {/* Right Side Content */}
  <div className="timeline-content">

    <div className="card">
      <h3>Full Stack Developer</h3>
      <h4>Tech Company Inc</h4>
      <p>Building scalable web applications using React and NodeJS.</p>
    </div>

    <div className="card">
      <h3>Frontend Developer</h3>
      <h4>Startup XYZ</h4>
      <p>Developed responsive user interfaces for mobile and web.</p>
    </div>

    <div className="card">
      <h3>Bachelor of Computer Science</h3>
      <h4>University Name</h4>
      <p>Graduated with honors, specialized in Software Engineering.</p>
    </div>

  </div>

</div>
    )
}
export default Experience