import axios from "axios";
import React, { useEffect, useState } from "react";
import { NavLink } from "react-router-dom";

const CertificateCheck = () => {
  const [data, setData] = useState([]);
  const [findId, setFindId] = useState("");
  const [oneData, setOneData] = useState({});
  const status = document.getElementById("status");
  const show_cer = document.getElementById("show-cer")
  useEffect(() => {
    axios
      .get(`http://localhost:4000/certificates`)
      .then((res) => setData(res.data))
      .catch((err) => console.log(err));
  });

  const checkCertificate = (e) => {
    e.preventDefault();
    const filterCertificateId = data.filter((d)=> 
      d.certificateCode === findId
    );
    if (filterCertificateId.length > 0) {
      status.textContent = "Certificate Found";
      status.classList = "certificate-status-true";
      show_cer.classList= "d-block btn btn-primary";
      setOneData(filterCertificateId[0]);
    } 
    else {
      status.textContent = "Certificate Not Found";
      status.classList="certificate-status-false"
    }
  };
  return (
    <>
      <main>
        <div className="container h-100 d-flex">
          <div className="w-100 justify-content-center align-content-center">
            <form onSubmit={checkCertificate} className="m-auto">
              <h1 className="text-center mb-4">Certificate Verification</h1>
              <input
                type="text"
                placeholder="Enter Certificate ID To Verifiy"
                onChange={(e) => setFindId(e.target.value)}
                name="certificateCode"
                className="form-control mb-4"
              />
             <div className="d-flex justify-content-between">
             <input type="submit" className="btn btn-success w-50 text-center" value="Verify"/>

              <NavLink to={`/certificate/${oneData.id}`}>
              <button  id="show-cer" className="btn btn-primary d-none">
                Show Certificate
              </button>
              </NavLink>
             </div>
            </form>
            <p id="status"></p>
          </div>
        </div>
      </main>
    </>
  );
};

export default CertificateCheck;
