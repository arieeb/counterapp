import React ,{useState}from 'react';
import Header from './Header';
import Buttons from './Buttons';
import Absolute from './Absolute';
import Status from './Status';
import Display from './Display';

function Counter() {
  const[count,setCount]= useState(0);

  const getStatus=()=>{
    if(count>0) return "positive";
    if(count<0)return "negative";
    return "neutral";
  };

  return (
    <div className="app">
      <div className="counter-box">
        <Header />

        <div className="sub-box">
          <Display value={count}/>
          <Buttons
          onIncrease={()=> setCount(prev=>prev+1)}
          onDecrease={()=> setCount(prev=>prev-1) }
          onReset={()=> setCount(0)}/>
          <div className="divider"></div>
        </div>

        <Absolute value={count}/>
        <Status status={getStatus()} />
      </div>
    </div>
  );
}

export default Counter;
