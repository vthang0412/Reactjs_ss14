import { Component } from "react";

interface StateType {
  slogan: string;
}

export default class Exersice04 extends Component<{}, StateType> {
  state: StateType = {
    slogan: "Học code để đi làm"
  };

  changeState = (event: React.MouseEvent<HTMLButtonElement>) => {
    event.preventDefault();
    this.setState({
      slogan: "Học code để đi làm"
    });
  };

  shouldComponentUpdate(nextState: StateType) {
    console.log("Học code sẽ thành công. Cố lên!!");
    return nextState.slogan !== this.state.slogan;
  }

  render() {
    return (
      <div>
        <h1>Slogan: {this.state.slogan}</h1>
        <button onClick={this.changeState}>Change state</button>
      </div>
    );
  }
}
