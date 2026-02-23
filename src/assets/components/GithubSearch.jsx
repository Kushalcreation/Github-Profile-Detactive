import React, { useState } from "react";
import axios from "axios";
import { FaMapMarkerAlt } from "react-icons/fa";
import { PiBuildingFill } from "react-icons/pi";
import { FaGithub } from "react-icons/fa";

const GithubSearch = () => {
  const [username, setUsername] = useState("");
  const [profile, setProfile] = useState(null);
  const [error, setError] = useState(null);

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      const response = await axios.get(
        `https://api.github.com/users/${username}`,
      );
      setProfile(response.data);
      setError(null);
    } catch (err) {
      setProfile(null);
      if (err.response?.status === 404) {
        setError("User Not Found");
      } else {
        setError("Something went wrong");
      }
    }
  };

  return (
    <div className=" flex flex-col  bg-[#141d2f] h-[600px] text-[#fefefe]  items-center relative ">
      <h1 className=" w-full font-bold text-gray-500 text-center mt-7">
        GITHUB PROGILE DETACTIVE
      </h1>
      <form onSubmit={handleSubmit} className="mt-10 space-x-8 flex flex-wrap">
        <input
          type="text"
          className="px-8 py-4 outline-none border-none text-xl text-[#fefefe] rounded-[20px] bg-[#2b3d65] shadow-[0_16px_30px_-10px_rgba(0,0,0,0.2)]"
          placeholder="Enter Github Username...."
          value={username}
          onChange={(e) => setUsername(e.target.value)}
        />
        <button
          type="submit"
          className="bg-[#2b3d65] hover:bg-[#2b3d55] p-[14px] cursor-pointer rounded-2xl border-0 text-center text-[#fefefe]"
        >
          Search
        </button>
      </form>

      {/* Git
       */}

      {error && <p className="text-xl mt-10 text-[#fefefe]">{error}</p>}
      {profile && (
        <div className="w-[720px] mt-10 h-auto mx-auto p-[30px] bg-[#1e2a47] rounded-[20px] text-[15px] shadow-[0_16px_30px_-10px_rgba(0,0,0,0.2)]">
          <div className="flex justify-start gap-[25px]">
            <div className="h-full">
              <img
                src={profile.avatar_url}
                alt="Avatar"
                className="w-[100px] rounded-full border-[3px] border-[#20428a] shadow-[0_16px_30px_-10px_rgba(0,0,0,0.2)]"
              />
            </div>
            <div className="flex flex-col">
              <div className="flex justify-around w-[500px] gap-[100px]">
                <h2 className="font-semibold text-[30px]">{profile.name}</h2>
                <p className="text-center mt-4">
                  Joined: {new Date(profile.created_at).toLocaleDateString()}
                </p>
              </div>
              <a
                href={profile.html_url}
                target="_blank"
                rel="noreferrer"
                className="text-[#fefefe] no-underline mt-2.5 ml-6"
              >
                @{profile.login}
              </a>
              <p className="mt-10 mr-5 mb-5 ml-[5px] text-[#b1a7a7] leading-6">
                {profile.bio}
              </p>

              <div
                className="flex justify-evenly items-center mt-5 h-[100px] w-[500px] 
rounded-[10px] bg-[#141d2f] text-[13px] leading-10 
text-center shadow-[0_16px_30px_-10px_rgba(0,0,0,0.2)] "
              >
                <p className="text-[#cecaca] text-[20px] font-bold">
                  Repositories <br />
                  <span className="text-[#1b47a4] text-3xl font-extrabold">
                    {profile.public_repos}
                  </span>
                </p>
                <p className="text-[#cecaca] text-[20px] font-bold">
                  Followers <br />
                  <span className="text-[#1b47a4] text-3xl font-extrabold">
                    {profile.followers}
                  </span>
                </p>
                <p className="text-[#cecaca] text-[20px] font-bold">
                  Following <br />
                  <span className="text-[#1b47a4] text-3xl font-extrabold">
                    {profile.following}
                  </span>
                </p>
              </div>

              <div className="flex justify-start mt-5 gap-[80px] ">
                <p className="">
                  <FaMapMarkerAlt />
                  {profile.location}
                </p>
                <p className="">
                  <PiBuildingFill />
                  {profile.company}
                </p>
              </div>

              <div className="flex justify-start items-start flex-col gap-5 mt-7.5">
                <a
                  href={profile.html_url}
                  target="_blank"
                  rel="noreferrer"
                  className="bg-[#141d2f] w-[300px] flex gap-2.5 justify-center items-center 
px-5 py-2.5 text-[#fefefe] no-underline 
rounded-[20px] shadow-[0_16px_30px_-10px_rgba(0,0,0,0.2)]"
                >
                  <FaGithub />
                  View Profile
                </a>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default GithubSearch;
