// Import React and Component
import React, { Component } from "react";

// 1️⃣ Define an interface for the state
// This describes the structure of the component state
interface CounterState {
  count: number;
}

// 2️⃣ Define an interface for props
// Empty because this component does not receive props
interface CounterProps {}

// 3️⃣ Extend Component with Props and State types
class Counter extends Component<CounterProps, CounterState> {
  // 4️⃣ Initialize state with correct type
  state: CounterState = {
    count: 0,
  };

  // 5️⃣ Method to increment the counter
  increment = () => {
    this.setState({ count: this.state.count + 1 });
  };

  // 6️⃣ Render method
  render() {
    return (
      <div>
        <p>Count: {this.state.count}</p>
        <button onClick={this.increment}>Increment</button>
      </div>
    );
  }
}

// 7️⃣ Export the component
export default Counter;
