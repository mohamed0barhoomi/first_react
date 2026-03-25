import logo from "./logo.svg";
import GetName from "./Getname";
import Getprix from "./Getprix";
import Getdescreption from "./Getdescreption";
import Geturl from "./Geturl";
import Prod from "./Produit";
import "bootstrap/dist/css/bootstrap.min.css";
import Button from "react-bootstrap/Button";
import Card from "react-bootstrap/Card";
import "./Csscard.css";

function App() {
  return (
    <div>
      <div className="mycard">
      <Card style={{ width: "18rem" }}>
        <Card.Img variant="top" src={Prod.url} />
        <Card.Body>
          <Card.Title>
            {" "}
            <GetName />{" "}
          </Card.Title>
          <Card.Text>
            <Getdescreption />
          </Card.Text>
          <Button variant="primary">Go somewhere</Button>
        </Card.Body>
      </Card>

      <Card style={{ width: "18rem" }}>
        <Card.Img variant="top" src={Prod.url} />
        <Card.Body>
          <Card.Title>
            {" "}
            <GetName />{" "}
          </Card.Title>
          <Card.Text>
            <Getdescreption />
          </Card.Text>
          <Button variant="primary">Go somewhere</Button>
        </Card.Body>
      </Card>
      
    </div>
    <br/>
      <div className="me">
        <img src="me.jpeg" style={{width : "400px"}}></img>
        <div>
           <h3>hello my name is mohamed im the owner of this app .<br></br>this is descreption about me</h3>
           <button>follow me</button>
        </div>
        
        
        </div>  
    </div>
    
  );
}

export default App;
