import React, { useState } from "react";

function Age() {
  const [dob, setDob] = useState("");
  const [age, setAge] = useState(null);
  const [clicked, setClicked] = useState(false);  // NEW STATE

  const calculateAge = () => {
    setClicked(true); // Mark button clicked

    if (!dob) {
      setAge(null);
      return;
    }

    const today = new Date();
    const birthDate = new Date(dob);

    let years = today.getFullYear() - birthDate.getFullYear();
    let months = today.getMonth() - birthDate.getMonth();
    let days = today.getDate() - birthDate.getDate();


    setAge({ years, months, days });
  };

  return (
    <div style={styles.container}>
      <h2>Age Calculator</h2>

      <input
        type="date"
        value={dob}
        onChange={(e) => setDob(e.target.value)}
        style={styles.input}
      />

      <button onClick={calculateAge} style={styles.button}>
        Calculate Age
      </button>

      {/* Show NOT only after button click, and no age */}
      {clicked && !age && <p>NOT</p>}

      {/* Show age only if calculated */}
      {age && (
        <div style={styles.result}>
          <h3>Your Age:</h3>
          <p>
            {age.years} Years, {age.months} Months, {age.days} Days
          </p>
        </div>
      )}
    </div>
  );
}

const styles = {
  container: {
    width: "320px",
    margin: "40px auto",
    padding: "20px",
    border: "1px solid #ccc",
    borderRadius: "10px",
    textAlign: "center",
    fontFamily: "Arial",
  },
  input: {
    padding: "10px",
    width: "90%",
    marginBottom: "20px",
    borderRadius: "5px",
    border: "1px solid #aaa",
  },
  button: {
    padding: "10px 20px",
    background: "#4CAF50",
    color: "#fff",
    border: "none",
    borderRadius: "5px",
    cursor: "pointer",
    marginBottom: "20px",
  },
  result: {
    marginTop: "20px",
    fontSize: "18px",
  },
};

export default Age;
