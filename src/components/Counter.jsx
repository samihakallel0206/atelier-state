import { Component } from "react";
import { Button } from "react-bootstrap";

export default class Counter extends Component {
  constructor(props) {
    super(props);
    this.state = {
      counter: 0,
    };
  }
  //fonction increment
  increment = () => {
    this.setState({ counter: this.state.counter + 1 });
  };
  //fonction decrement
  decrement = () =>
    this.setState({
      counter: this.state.counter > 0 ? this.state.counter - 1 : 0,
    });
  //composant en vue
  componentDidMount = () => {
    console.log("Je suis la vous me voyez 😊");
  };
  //composant updated
  componentDidUpdate = () => {
    console.log("Je suis entrain de changer 🫣");
  };
  //composant qui disparait
  componentWillUnmount = () => {
    console.log("Je suis mort 💀");
  };
  render() {
    return (
      <div>
        <Button variant="secondary" onClick={this.increment}>
          Increment
        </Button>
        <h4>{this.state.counter}</h4>
        <Button variant="secondary" onClick={this.decrement}>
          Decrement
        </Button>
      </div>
    );
  }
}
