
import React, { Component } from "react";
import '../styles/App.css';

class App extends Component {
    constructor(props) {
        super(props);

        this.state = {
            renderBall: false,
            posi: 0,
            ballPosition: { left: "0px" }
        };

        this.renderChoice = this.renderBallOrButton.bind(this);
        this.buttonClickHandler = this.buttonClickHandler.bind(this);
    }

    // Start button click handler
    buttonClickHandler() {
        this.setState({
            renderBall: true
        });
    }

    // Render button or golf ball
    renderBallOrButton() {
        if (this.state.renderBall) {
            return (
                <div
                    className="ball"
                    style={this.state.ballPosition}
                ></div>
            );
        } else {
            return (
                <button
                    className="start"
                    onClick={this.buttonClickHandler}
                >
                    Start
                </button>
            );
        }
    }

    // Detect Right Arrow key
    handleKeyDown = (event) => {
        if (event.keyCode === 39 && this.state.renderBall) {
            this.setState((prevState) => ({
                posi: prevState.posi + 5,
                ballPosition: {
                    left: `${prevState.posi + 5}px`
                }
            }));
        }
    };

    // Add event listener
    componentDidMount() {
        document.addEventListener("keydown", this.handleKeyDown);
    }

    // Remove event listener
    componentWillUnmount() {
        document.removeEventListener("keydown", this.handleKeyDown);
    }

    render() {
        return (
            <div className="playground">
                {this.renderChoice()}
            </div>
        );
    }
}

export default App;
