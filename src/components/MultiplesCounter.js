import React, { Component } from "react";


class MultiplesCounter extends Component {
  constructor(props) {
    super(props);
    this.state = {
      inputList: "",
      result: {},
    };
  }

  calculateMultiples = () => {
    const arr = this.state.inputList
      .split(",")
      .map((num) => parseInt(num.trim()))
      .filter((num) => !isNaN(num));

    const output = {};

    for (let i = 1; i <= 9; i++) {
      let count = 0;
      arr.forEach((num) => {
        if (num % i === 0) count++;
      });
      output[i] = count;
    }

    this.setState({ result: output });
  };

  render() {
    return (
      <div className="mc-container">
        <h2 className="title">Multiples Counter (1–9)</h2>

        <div className="input-group">
          <label>Enter numbers (comma separated):</label>
          <input
            type="text"
            placeholder="Example: 1,2,8,9,12,46,76,82,15,20,30"
            value={this.state.inputList}
            onChange={(e) => this.setState({ inputList: e.target.value })}
          />
        </div>

        <button className="calculate-btn" onClick={this.calculateMultiples}>
          Calculate
        </button>

        <div className="result-box">
          {Object.keys(this.state.result).length > 0 &&
            Object.entries(this.state.result).map(([num, cnt]) => (
              <div key={num} className="result-item">
                <span>{num}:</span> <strong>{cnt}</strong>
              </div>
            ))}
        </div>
      </div>
    );
  }
}

export default MultiplesCounter;
