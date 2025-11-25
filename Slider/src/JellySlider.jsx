import React, { useState } from "react";
import { motion } from "framer-motion";

// export default function JellySlider() {
//   const [value, setValue] = useState(50);
//   const [dragging, setDragging] = useState(false);

//   const handleChange = (e) => {
//     setValue(Number(e.target.value));
//   };

//   return (
//     <div style={{ width: "500px", margin: "30px auto" }}>
//       <div style={{ textAlign: "center", fontSize: "18px", marginBottom: "15px" }}>
//         {value}%
//       </div>

//       <div style={{ position: "relative", height: "32px" }}>

//         {/* Track */}
//         <div
//           style={{
//             position: "absolute",
//             inset: 0,
//             borderRadius: "20px",
//             background: "#f1e8e8ff"
//           }}
//         />

//         {/* Gradient Fill */}
//         <motion.div
//           style={{
//             position: "absolute",
//             height: "100%",
//             borderRadius: "20px",
//             background: "linear-gradient(90deg, #14b8a6, #3b82f6)"
//           }}
//           animate={{ width: `${value}%` }}
//           transition={{ type: "spring", stiffness: 120, damping: 12 }}
//         />

//         {/* Jelly Thumb */}
//         <motion.div
//           style={{
//             position: "absolute",
//             top: "50%",
//             left: `${value}%`,
//             width: "40px",
//             height: "40px",
//             background: "ffffd",
//             borderRadius: "50%",
//             boxShadow: "0 4px 10px rgba(0,0,0,0.2)"
//           }}
//           animate={{
//             scaleX: dragging ? 1.4 : 1,
//             scaleY: dragging ? 0.8 : 1
//           }}
//           transition={{
//             type: "spring",
//             stiffness: 180,
//             damping: 10
//           }}
//           /* ✅ This keeps thumb perfectly centered */
//           transformTemplate={(props, generated) => {
//             return `translate(-50%, -50%) ${generated}`;
//           }}
//         />

//         {/* Range Input */}
//         <input
//           type="range"
//           min="0"
//           max="100"
//           value={value}
//           onChange={handleChange}
//           onMouseDown={() => setDragging(true)}
//           onMouseUp={() => setDragging(false)}
//           style={{
//             position: "absolute",
//             inset: 0,
//             width: "100%",
//             height: "100%",
//             opacity: 0,
//             cursor: "pointer"
//           }}
//         />
//       </div>
//     </div>
//   );
// }


  export default function JellySlider() {

    const [value, setValue] = useState(50);
    const [dragging, setDragging] = useState(false)

    function handleChange(e) {
      setValue(Number(e.target.value));
    }

    return (
      <>
        <div style={{ width: "500px", margin: "50px auto" }}>
          <div style={{ textAlign: "center", fontSize: "18px", margin: "18px" }}>
            {value}%
          </div>
          <div style={{ position: "relative", height: "32px" }}>

            <div
              style={{
                position: "absolute",
                inset: "0",
                borderRadius: "20px",
                background: "rgba(243, 244, 243, 1)",
                border: "solid rgba(44, 246, 44, 0.25)"

              }}
            />


            <motion.div
              style={{
                position: "absolute",
                height: "100%",
                borderRadius: "20px",
                background: "linear-gradient(90deg, #14b8a6, #3b82f6)"
              }}
              animate={{ width: `${value}%` }}
              transition={{ type: "spring", stiffness: 120, damping: 12 }}
            />


            <motion.div
              style={{
                position: "absolute",
                top: "50%",
                left: `${value}%`,
                width: "40px",
                height: "40px",
                background: "ffffd",
                borderRadius: "50%",
                boxShadow: "0 4px 10px rgba(0,0,0,0.2)"
              }}
              animate={{
                scaleX: dragging ? 1.4 : 1,
                scaleY: dragging ? 0.8 : 1
              }}
              transition={{
                type: "spring",
                stiffness: 150,
                damping: 10
              }}
              transformTemplate={(props, generated) => {
                return `translate(-50%, -50%) ${generated}`;
              }}
            />



            <input type="range"
              min="0"
              max="100%"
              value={value}
              onChange={handleChange}
              onMouseDown={() => setDragging(true)}
              onMouseUp={() => setDragging(false)}
              style={{
                position: "absolute",
                inset: 0,
                width: "100%",
                height: "100%",
                opacity: 0,
                cursor: "pointer"
              }}
            >
            </input>
          </div>

        </div>
      </>
    )
  }
