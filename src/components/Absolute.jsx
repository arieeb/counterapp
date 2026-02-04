import React from 'react';

function Absolute({value,count}) {
  return (
    <div className="status-box absolute-box">
      Absolute<br/>
     {Math.abs(value)}
    </div>
  );
}


export default Absolute;
