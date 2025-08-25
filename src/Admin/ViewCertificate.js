import axios from "axios";
import React, { useEffect, useState } from "react";

const ViewCertificate = () => {
  const [data, setData] = useState([]);
  const [details, setDetails] = useState({});
  const {
    name,
    email,
    mobileNo,
    courseName,
    startDate,
    endDate,
    issueDate,
    certificateCode,
    id,
  } = details;

  useEffect(() => {
    axios
      .get(`http://localhost:4000/certificates`)
      .then((res) => setData(res.data))
      .catch((err) => console.log(err));
  });
  const deleteCertificate = (cid) => {
    axios
      .delete(`http://localhost:4000/certificates/${cid}`)
      .then(() => alert("Certificate Deleted Successfully"))
      .catch((err) => console.log(err));
  };
  const getOneCertificate = (cid) => {
    axios.get(`http://localhost:4000/certificates/${cid}`).then((res) => {
      setDetails(res.data);
    });
  };
  const updateCertificate = (e) => {
    setDetails({ ...details, [e.target.name]: e.target.value });
  };
  const submitHandler = (e) => {
    e.preventDefault();
    axios
      .put(`http://localhost:4000/certificates/${id}`, details)
      .then(() => alert("Certificate Updated Successfully"))
      .catch((err) => console.log(err));
  };
  return (
    <div className="view-certificate container px-4 py-5">
      <table className=" table table-bordered">
        <thead>
          <tr>
            <th>Name</th>
            <th>Email</th>
            <th>Mobile No.</th>
            <th>Course Name</th>
            <th>Start Date</th>
            <th>End Date</th>
            <th>Issuing Date</th>
            <th>Certificate ID</th>
            <th>Actions</th>
          </tr>
        </thead>
        <tbody>
          {data.map((cer, index) => {
            return (
              <tr key={index}>
                <td>{cer.name}</td>
                <td>{cer.email}</td>
                <td>{cer.mobileNo}</td>
                <td>{cer.courseName}</td>
                <td>{cer.startDate}</td>
                <td>{cer.endDate}</td>
                <td>{cer.issueDate}</td>
                <td>{cer.certificateCode}</td>
                <td>
                  <button
                    onClick={() => getOneCertificate(cer.id)}
                    className="btn btn-primary"
                    data-bs-target="#update"
                    data-bs-toggle="modal"
                  >
                    Edit
                  </button>
                  <button
                    className="btn btn-danger ms-2"
                    onClick={() => deleteCertificate(cer.id)}
                  >
                    Delete
                  </button>
                </td>
              </tr>
            );
          })}
        </tbody>
      </table>
      <div className=" modal fade" id="update">
        <div className=" modal-dialog">
          <div className=" modal-content">
            <div className=" modal-body">
            <form onSubmit={submitHandler} className="   m-auto">
        <h1 className="mb-4 text-center">Update Certificate</h1>
        <input
          type="text"
          name="name"
          value={name}
          onChange={updateCertificate}
          className="form-control"
          placeholder="Enter the Name"
        />
        <input
          type="text"
          name="email"
          value={email}
          onChange={updateCertificate}
          className="form-control"
          placeholder="Enter Email"
        />
        <input
          type="text"
          name="mobileNo"
          value={mobileNo}
          onChange={updateCertificate}
          className="form-control"
          placeholder="Enter Mobile No."
        />
        <input
          type="text"
          name="courseName"
          value={courseName}
          onChange={updateCertificate}
          className="form-control"
          placeholder="Enter Your Course Name"
        />
        <input
          type="date"
          name="startDate"
          value={startDate}
          onChange={updateCertificate}
          placeholder="Enter Start Date of Course"
          className="form-control"
        />
        <input
          type="date"
          name="endDate"
          value={endDate}
          onChange={updateCertificate}
          className="form-control"
        />
        <input
          type="date"
          name="issueDate"
          value={issueDate}
          onChange={updateCertificate}
          className=" form-control"
          placeholder="Enter Issuing Date"
        />
        <input
          type="text"
          name="certificateCode"
          value={certificateCode}
          onChange={updateCertificate}
          className=" form-control"
          placeholder="Enter Certificate Code"
        />
        <input
          type="submit"
          value="Update Certificate"
          className="btn btn-primary"
        />
      </form>
            </div>
          </div>
        </div>
      </div>
    
    </div>
  );
};

export default ViewCertificate;
