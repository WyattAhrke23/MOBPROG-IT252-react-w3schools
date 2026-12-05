import { Component } from "react";

export default class LegacyBadge extends Component {
  state = { likes: 0 };

  like = () => this.setState(({ likes }) => ({ likes: likes + 1 }));

  render() {
    const { label = "Badge" } = this.props;
    return (
      <button onClick={this.like}>
        {label}: {this.state.likes} 👍
      </button>
    );
  }
}