import './Home.css';
import 'bootstrap/dist/css/bootstrap.min.css';

function Home(){
     return (
     <div className="hero-container">
       <div className="hero-left">
         <span className="hero-tagline">THE BEST SOLUTION</span>
         <h1 className="hero-title">Employee<br />Management System</h1>
         <p className="hero-desc">
           The right mentoring relationship can be a powerful tool for professional growth. Bark up the right tree.
         </p>
        <div className="hero-buttons">
          <button className="btn-green">Explore More</button>
          <button className="btn-outline">
            <span className="btn-icon">&#8594;</span> How We Work
           </button>
         </div>
       </div>
       <div className="hero-right">
         <img
           src="https://github.com/menedivijay/java_mysql/blob/main/output-onlinegiftools.gif?raw=true"
           alt="Professional"
           className="hero-image"
        />
       </div>
     </div>
  );

  
};

export default Home;