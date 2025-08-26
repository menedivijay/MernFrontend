import './Dashboard.css'
function Dashboard(){
    return(
        <div className="container">
            <div className="d-block text-center content">
                <h1>
                    Welcome
                </h1>
                <h4>To Your Company</h4>
                <p>We are a forward-thinking company dedicated to delivering <br/>innovative solutions that drive success.Our team combines expertise with creativity<br/> to help businesses thrive in today's competitive landscape.</p>
                <button className="btn btn-success shadow-lg">Get Started</button>
            </div>
        </div>
    );
}
export default Dashboard;