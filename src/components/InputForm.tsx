import React, { Component } from "react";
type gender = {
  gender: string;
};
export default class InputForm extends Component<object, gender> {
  constructor(props: object) {
    super(props);
    this.state = {
      gender: "",
    };
  }
  ClickSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    console.log(this.state);
  };
  handleChange = (event: React.ChangeEvent<HTMLInputElement>) => {
    console.log(event.target.value);
    this.setState({
      gender: event.target.value,
    });
  };
  render() {
    return (
      <div>
        Giới tính: {this.state.gender}
        <form action="" onSubmit={this.ClickSubmit}>
          <input
            type="radio"
            name="gender"
            value="Nam"
            onChange={this.handleChange}
          />
          <label htmlFor="">Nam</label>
          <br />
          <input
            type="radio"
            name="gender"
            value="Nữ"
            onChange={this.handleChange}
          />
          <label htmlFor="">Nữ</label>
          <br />
          <input
            type="radio"
            name="gender"
            value="Khác"
            onChange={this.handleChange}
          />
          <label htmlFor="">Khác</label>
          <button>Submit</button>
        </form>
      </div>
    );
  }
}