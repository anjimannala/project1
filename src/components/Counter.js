import React, { Component } from 'react';
import {Link} from 'react-router-dom'

class Counter extends Component {
    state={count:0};

    incrase=()=>{
        this.setState(prev=>({count:prev.count+1}))
    }
    decrease=()=>{
        this.setState(prev=>({count:prev.count-1}))
    }
    reset=()=>{
        this.setState({count:0})
    }


    render() {
        const {count}=this.state;
        return (
            <div>
              <h1>Count:{count}</h1> 
              <button onClick={this.incrase}>Increase</button> 
              <button onClick={this.decrease}>Decrease</button>
              <button onClick={this.reset}>Reset</button>
              <Link className='button' to="/"> Go To Home</Link>

            </div>
        );
    }
}

export default Counter;
