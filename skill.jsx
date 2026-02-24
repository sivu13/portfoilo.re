import"./Skill.css";
function Skill(){
    return(
        <div className="skills-section">
  <h2>Skills & Technologies</h2>

  <div className="skills-container">
    <div className="tab">
      <ul className="ts">
        <li><strong>Frontend</strong></li>
        <li>HTML</li>
        <li>CSS</li>
        <li>JavaScript</li>
        <li>ReactJS</li>
        <li>Tailwind CSS</li>
      </ul>
    </div>

    <div className="tab">
      <ul className="ts">
        <li><strong>Backend</strong></li>
        <li>NodeJS</li>
        <li>REST API</li>
        <li>ExpressJS</li>
        <li>PostgreSQL</li>
        <li>MongoDB</li>
      </ul>
    </div>

    <div className="tab">
      <ul className="ts">
        <li><strong>Tools & Others</strong></li>
        <li>Git & GitHub</li>
        <li>VS Code</li>
        <li>Postman</li>
        <li>Docker</li>
        <li>AWS</li>
      </ul>
    </div>
  </div>
</div>
    )
}
export default Skill