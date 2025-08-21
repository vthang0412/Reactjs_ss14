import { Component } from "react";


export default class Exersice03 extends Component {
    state = {
        company: "Rikkei Academy"
    };

    changeState = () => {
        this.setState({
            company: "RikkeiSoft"
        });
    };

    render() {
        return (
            <div>
                <h1>Company: {this.state.company}</h1>
                <button onClick={this.changeState}>Change state</button>
            </div>
        );
    }
}
