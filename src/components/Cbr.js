import React, { Component } from 'react';

class Cbr extends Component {
    state={error:true};
    clicked=()=>{
        this.setState(prev=>({error: !prev.error}));
    }


    render() {
        console.log("rendered")
        const {error}=this.state;
        return (
            <div>
               {error ? <p>error occured</p>:<p>error not occured</p>}
               <button onClick={this.clicked}>Click Me</button> 
            </div>
        );
    }
}

export default Cbr;
