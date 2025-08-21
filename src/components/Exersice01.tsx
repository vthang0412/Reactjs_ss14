import { Component } from 'react';

type State = {
  userName: string;
}

export default class Exersice01 extends Component<{}, State> {
  constructor(props: {}) {
    super(props);
    this.state = {
      userName: ''
    };
  }

  componentDidMount(): void {
    this.setState({
      userName: 'Đặng Văn Thắng'
    });
  }

  render() {
    return (
      <div>
        <h2>Tôi tên là :{this.state.userName}</h2>
      </div>
    );
  }
}
