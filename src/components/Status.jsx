import React from "react";

function Status({status}) {
  return (
    <div className="status-box neutral">
      Status<br/>
      {status}
    </div>
  );
}

export default Status;
