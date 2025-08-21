import React, { Component } from "react";
type Product = {
  id: string;
  name: string;
  price: number;
  quantity: number;
};
export default class Form extends Component<object, Product> {
  constructor(props: object) {
    super(props);
    this.state = {
      id: "",
      name: "",
      price: 0,
      quantity: 0,
    };
  }
  Submit = (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    console.log(this.state);
  };
  handleChange = (event: React.ChangeEvent<HTMLInputElement>) => {
    console.log(event.target.name);
    const { name, value } = event.target;
    this.setState({
      ...this.state,
      [name]: value,
    });
  };
  render() {
    return (
      <div>
        <form action="" onSubmit={this.Submit}>
          <h1>Thêm sản phẩm mới</h1>
          <label htmlFor="">Mã Sản Phẩm</label>
          <br />
          <input
            type="text"
            name="id"
            onChange={this.handleChange}
            value={this.state.id}
          />
          <br />
          <label htmlFor="">Tên Sản Phẩm</label>
          <br />
          <input
            type="text"
            name="name"
            onChange={this.handleChange}
            value={this.state.name}
          />
          <br />
          <label htmlFor="">Giá Sản Phẩm</label>
          <br />
          <input
            type="text"
            name="price"
            onChange={this.handleChange}
            value={this.state.price}
          />
          <br />
          <label htmlFor="">Số lượng Sản Phẩm</label>
          <br />
          <input
            type="number"
            name="quantity"
            onChange={this.handleChange}
            value={this.state.quantity}
          />
          <br />
          <button>Đăng ký</button>
        </form>
      </div>
    );
  }
}