import React from 'react'

function page() {
  return (
    <div
      style={{
        width: "100vw",
        height: "100vh",
        display: "flex",
        flexDirection: "column",
        justifyContent: "space-between",
      }}
    >
      <div>Chat Room</div>
      <div>
        <input type="text" />
      </div>
    </div>
  );
}

export default page
