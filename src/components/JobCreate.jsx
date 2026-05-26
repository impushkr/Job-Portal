import { useState } from "react";
import { useJob } from "../Context/JobContext";

export default function JobCreate() {
  const {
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
  } = useJob();

  return (
    <>
      <div className="bg-gray-100 min-h-screen w-full flex justify-center">
        <form
          onSubmit={handlesubmit}
          className="bg-white w-[50vw] h-[65vh] p-8 flex flex-col items-center gap-7 mt-[10vh] shadow"
        >
          <h1 className="text-4xl font-semibold text-blue-600 mb-3">
            Post a New Job
          </h1>

          <div className="flex gap-5">
            <div className="flex items-center gap-3 ">
              <label className="text-xl text-blue-500 font-semibold">
                Title
              </label>
              <input
                type="text"
                placeholder="eg. frontend developer , fullstack developer"
                value={jobTitle}
                onChange={(e) => setJobTitle(e.target.value)}
                className=" h-[6vh] w-[30vw] rounded-2xl pl-4 hover:shadow border border-gray-500"
              />
            </div>
            <div className="flex items-center gap-2">
              <label className="text-xl text-blue-500 font-semibold">
                Type
              </label>
              <select
                value={jobType}
                onChange={(e) => setJobType(e.target.value)}
                className="border border-gray-500 rounded-2xl h-[6vh]"
              >
                <option>Full Time</option>
                <option>Part Time</option>
                <option>Remote</option>
                <option>Internship</option>
                <option>Contract</option>
              </select>
            </div>
          </div>

          <div className="flex gap-5">
            <div className="flex gap-3 items-center">
              <label className="text-xl text-blue-500 font-semibold">
                Location
              </label>
              <input
                type="text"
                placeholder="e.g. Phase 8, Mohali"
                value={location}
                onChange={(e) => setLocation(e.target.value)}
                className="border border-gray-500 h-[6vh] rounded-2xl pl-3 w-[23vw]"
              />
            </div>

            <div className="flex gap-3 items-center">
              <label className="text-xl text-blue-500 font-semibold">
                City
              </label>
              <input
                type="text"
                placeholder="City"
                value={city}
                onChange={(e) => setCity(e.target.value)}
                className="border border-gray-500 h-[6vh] rounded-2xl pl-3 w-[10vw]"
              />
            </div>
          </div>

          <div className="flex gap-5">
            <div className="flex gap-3 items-center">
              <label className="text-xl text-blue-500 font-semibold">Pin</label>
              <input
                type="number"
                placeholder="Pin Code"
                value={pinCode}
                onChange={(e) => {
                  if (e.target.value.length <= 6) {
                    setPinCode(e.target.value);
                  }
                }}
                className="border border-gray-500 h-[6vh] w-[10vw] rounded-2xl pl-3"
              />
            </div>
            <div className="flex items-center gap-3">
              <label className="text-xl text-blue-500 font-semibold">
                Qualification
              </label>
              <input
                type="text"
                placeholder="Required qualification"
                value={qualifications}
                onChange={(e) => setQualifications(e.target.value)}
                className="border border-gray-500 h-[6vh] w-[20vw] rounded-2xl pl-3"
              />
            </div>
          </div>

          <div className="flex gap-5">
            <div className="flex gap-3 items-center">
              <label className="text-2xl text-blue-500 font-semibold">
                Salary
              </label>
              <input
                type="number"
                placeholder="Min"
                value={minimumSalary}
                onChange={(e) => setMinimumSalary(e.target.value)}
                className="border border-gray-500 h-[6vh] w-[8vw] rounded-2xl pl-3"
              />
              <input
                type="number"
                placeholder="Max"
                value={maximumSalary}
                onChange={(e) => setMaximumSalary(e.target.value)}
                className="border border-gray-500 h-[6vh] w-[8vw] rounded-2xl pl-3"
              />
            </div>

            <div className="flex gap-3 items-center">
              <label className="text-xl text-blue-500 font-semibold">
                Expirience
              </label>
              <select
                value={experience}
                onChange={(e) => setExperience(e.target.value)}
                className="border border-gray-500 rounded-2xl h-[6vh] w-[5vw]"
              >
                <option>No</option>
                <option>1 year</option>
                <option>2 year</option>
                <option>3 year</option>
                <option>4 year</option>
                <option>5 year</option>
                <option>6 year</option>
                <option>7 year</option>
                <option>8 year</option>
                <option>9 year</option>
                <option>10 year</option>
              </select>
            </div>
          </div>

          <p className="text-sm text-red-500">{error}</p>

          <button className="bg-blue-500 text-white w-[10vw] h-[5vh] font-semibold text-lg rounded-2xl hover:scale-95">
            Post Job
          </button>
        </form>
      </div>
    </>
  );
}
