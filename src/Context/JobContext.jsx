import { createContext, useContext, useState } from "react";
import { useNavigate } from "react-router-dom";

const JobContext = createContext();

export function JobProvider({ children }) {
  const [jobTitle, setJobTitle] = useState("");
  const [jobType, setJobType] = useState("");
  const [location, setLocation] = useState("");
  const [city, setCity] = useState("");
  const [pinCode, setPinCode] = useState("");
  const [minimumSalary, setMinimumSalary] = useState("");
  const [maximumSalary, setMaximumSalary] = useState("");
  const [qualifications, setQualifications] = useState("");
  const [experience, setExperience] = useState("");
  const [error, setError] = useState("");
  const [jobs, setJobs] = useState([
    {
      jobTitle: "Frontend Developer",
      jobType: "Full Time",
      location: "Mohali IT Park",
      city: "Chandigarh",
      pinCode: "160101",
      minimumSalary: "25,000",
      maximumSalary: "45,000",
      qualifications: "BCA/BTech",
      experience: "2 years",
    },
    {
      jobTitle: "Backend Developer",
      jobType: "Full Time",
      location: "Phase 8",
      city: "Mohali",
      pinCode: "160062",
      minimumSalary: "30,000",
      maximumSalary: "55,000",
      qualifications: "BCA/MCA/BTech",
      experience: "No",
    },
    {
      jobTitle: "UI/UX Designer",
      jobType: "Part Time",
      location: "Sector 34",
      city: "Chandigarh",
      pinCode: "160022",
      minimumSalary: "20,000",
      maximumSalary: "35,000",
      qualifications: "Design Degree / Any Graduate",
      experience: "1 year",
    },
    {
      jobTitle: "React Developer",
      jobType: "Remote",
      location: "Work From Home",
      city: "Delhi",
      pinCode: "110001",
      minimumSalary: "40,000",
      maximumSalary: "70,000",
      qualifications: "BCA/BTech/MCA",
      experience: "2+ years",
    },
  ]);
  const navigate = useNavigate();

  function handlesubmit(e) {
    e.preventDefault();
    if (
      jobTitle === "" ||
      location === "" ||
      city === "" ||
      pinCode === "" ||
      minimumSalary === "" ||
      maximumSalary === "" ||
      qualifications === "" ||
      experience === "" ||
      jobType === ""
    ) {
      return setError("All fields are required");
    } else if (pinCode.length < 6) {
      return setError("Enter valid pin code");
    }
    const newjob = {
      jobTitle: jobTitle,
      jobType: jobType,
      location: location,
      city: city,
      pinCode: pinCode,
      minimumSalary: minimumSalary,
      maximumSalary: maximumSalary,
      qualifications: qualifications,
      experience: experience,
    };

    setJobs([...jobs, newjob]);

    alert("New job Posted");

    navigate("/joblist");

    setJobTitle("");
    setJobType("");
    setLocation("");
    setCity("");
    setPinCode("");
    setMinimumSalary("");
    setMaximumSalary("");
    setQualifications("");
    setExperience("");
  }

  return (
    <>
      <JobContext.Provider
        value={{
          jobTitle,
          jobType,
          location,
          city,
          pinCode,
          minimumSalary,
          maximumSalary,
          qualifications,
          experience,
          jobs,
          error,
          setJobTitle,
          setJobType,
          setLocation,
          setCity,
          setPinCode,
          setMinimumSalary,
          setMaximumSalary,
          setQualifications,
          setExperience,
          setJobs,
          setError,
          handlesubmit,
        }}
      >
        {children}
      </JobContext.Provider>
    </>
  );
}

export function useJob() {
  return useContext(JobContext);
}
