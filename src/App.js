import React, { Component } from "react";
import "./App.css";
import Counter from "./components/Counter";
import { Button } from "react-bootstrap";
export default class App extends Component {
  constructor(props) {
    super(props);
    this.state = {
      show: false
    };
  }
  handleClick = () => {
    this.setState({show:!this.state.show})
  }
  render() {
    // console.log(this.state.show)
    return (
      <div className="App">
        <h1>WS STATE</h1>

        <Button variant={this.state.show?"warning":"info"} onClick={this.handleClick}>
         {this.state.show?"Masquer":"Afficher"}

        </Button>
        <hr/>
        {this.state.show && <Counter />}
      </div>
    );
  }
}
