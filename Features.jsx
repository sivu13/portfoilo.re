import"/.Features.css"
function Features (){
    return(<div className="projects-section">
  <h2 style={{ textAlign: "center", marginTop: "50px" }}>
    Featured Projects
  </h2>

  <div className="big">

    <div className="table">
      <div className="small">Ecommerce Project</div>
      <h4>Ecommerce Platform</h4>
      <p>
        Full-stack shopping application with cart and payment integration.
      </p>
      <div className="btn-group">
        <button>View Demo</button>
        <button>GitHub</button>
      </div>
    </div>

    <div className="table">
      <div className="small">Weather App</div>
      <h4>Weather Dashboard</h4>
      <p>
        Real-time weather app with location tracking and forecast.
      </p>
      <div className="btn-group">
        <button>View Demo</button>
        <button>GitHub</button>
      </div>
    </div>

    <div className="table">
      <div className="small">Task Manager</div>
      <h4>Task Management App</h4>
      <p>
        Productivity app with task organization and team collaboration.
      </p>
      <div className="btn-group">
        <button>View Demo</button>
        <button>GitHub</button>
      </div>
    </div>

  </div>
</div>)
    
}
export default Features