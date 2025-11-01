import React from "react";

const Education = () => {
  return (
    <section id="education" className="section">
      <h1>Education</h1>

      <table style={{margin:"auto",marginTop:"40px",fontSize:"20px",border:"2px solid #0d47a1"}}>
        <thead>
          <tr>
            <th style={{border:"2px solid #0d47a1",padding:"10px"}}>Course</th>
            <th style={{border:"2px solid #0d47a1",padding:"10px"}}>Institute</th>
            <th style={{border:"2px solid #0d47a1",padding:"10px"}}>Year</th>
          </tr>
        </thead>
        <tbody>
          <tr>
            <td style={{border:"2px solid #0d47a1",padding:"10px"}}>B-Tech CSE</td>
            <td style={{border:"2px solid #0d47a1",padding:"10px"}}>PCU</td>
            <td style={{border:"2px solid #0d47a1",padding:"10px"}}>2025</td>
          </tr>
          <tr>
            <td style={{border:"2px solid #0d47a1",padding:"10px"}}>HSC</td>
            <td style={{border:"2px solid #0d47a1",padding:"10px"}}>CSMV</td>
            <td style={{border:"2px solid #0d47a1",padding:"10px"}}>2021</td>
          </tr>
        </tbody>
      </table>
    </section>
  );
};

export default Education;
