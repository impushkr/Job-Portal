import { useJob } from "../Context/JobContext";

export default function JobList() {
  const { jobs } = useJob();

  return (
    <>
      <div className="bg-gray-100  w-full flex flex-wrap gap-5 justify-center p-5">
        {jobs.map((list) => (
          <>
            <div className="bg-white shadow-lg p-6 w-[40vw] h-[25vh] hover:scale-[1.02] transition-all">
              <div className="flex justify-between items-start">
                <div>
                  <h2 className="text-2xl font-bold text-gray-800">
                    {list.jobTitle}
                  </h2>
                  <div className="text-sm text-gray-500 flex gap-2">
                    <p>{list.jobType}</p>
                    {list.experience === "No" ? (
                      <p></p>
                    ) : (
                      <p>• {list.experience} experience</p>
                    )}
                  </div>
                </div>

                <span className="bg-green-100 text-green-600 px-4 py-1 rounded-full text-sm font-semibold">
                  Active
                </span>
              </div>

              <div className="mt-3 grid grid-cols-2 gap-2 text-xs text-gray-700">
                <p>
                  <span className="font-semibold text-blue-500">Location:</span>{" "}
                  {list.location}
                </p>

                <p>
                  <span className="font-semibold text-blue-500">City:</span>{" "}
                  {list.city}
                </p>

                <p>
                  <span className="font-semibold text-blue-500">Pin Code:</span>{" "}
                  {list.pinCode}
                </p>

                <p>
                  <span className="font-semibold text-blue-500">
                    Qualification:
                  </span>{" "}
                  {list.qualifications}
                </p>

                <p>
                  <span className="font-semibold text-blue-500">Salary:</span> ₹
                  {list.minimumSalary} - ₹{list.maximumSalary}
                </p>

                {list.experience === "No" ? null : (
                  <p>
                    <span className="font-semibold text-blue-500">
                      Experience:
                    </span>{" "}
                    {list.experience}
                  </p>
                )}
              </div>

              <div className="flex justify-end mt-3">
                <button className="bg-blue-500 text-white px-4 py-1 rounded-xl hover:bg-blue-600">
                  Apply
                </button>
              </div>
            </div>
          </>
        ))}
      </div>
    </>
  );
}
