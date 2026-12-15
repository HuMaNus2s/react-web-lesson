import { useState } from "react";

function Like() {
  const [count, setCount] = useState(0);
  const [like, setLike] = useState(false);

  function toggle() {
    if (like) { 
      setCount(count - 1);
      setLike(false);
    } else {
      setCount(count + 1);
      setLike(true);
    }
  } 

  return (
    <div className="text-nowrap">
      <button onClick={() => toggle()}
        className={`icon-button rounded-2 border-0 ${like ? "btn-active" : ""}`}  
      >
        {count} 👍
      </button>
    </div>
  );
}

export default Like;