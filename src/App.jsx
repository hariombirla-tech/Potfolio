import { MapPin, Star, University } from 'lucide-react';
import { useState } from 'react';
import {
  FaInstagram,
  FaLinkedin,
  FaYoutube,
  FaPhoneAlt,
  FaEnvelope,
} from "react-icons/fa";

const App = () => {
  const [rating, setRating] = useState(0);
  const [feedback, setFeedback] = useState("");

  const handleSubmit = () => {
    if (!rating || !feedback.trim()) {
      alert("Please give rating and feedback!");
      return;
    }

    console.log("Feedback submitted:", rating, feedback);
    localStorage.setItem(
      "userFeedback",
      JSON.stringify({
        rating: rating,
        feedback: feedback,
      })
    );

    alert("Feedback submitted successfully!");
    setRating(0);
    setFeedback("");
  };

  return (
    <div className="flex flex-col w-full min-h-screen bg-white">
      {/* HEADER */}
      <section>
        <div className="relative w-full">
          <img
            className="w-full h-48 sm:h-72 object-cover"
            src="/bc.png"
            alt=""
          />

          {/* Profile Pic */}
          <img
            className="w-28 h-28 sm:w-40 sm:h-40 rounded-full border-4 border-sky-200 absolute left-5 sm:left-10 -bottom-14 shadow-lg bg-white"
            src="/pr.jpg"
            alt=""
          />
        </div>

        <div className="mt-20 sm:mt-28 px-6">
          <h1 className="text-2xl font-semibold">
            Hariom Birla
            <br />
            <span className="font-light text-lg">
              MERN STACK DEVELOPER || LARAVEL DEVELOPER
            </span>
          </h1>

          <h2 className="text-gray-500 flex items-center gap-2 mt-3 font-medium">
            <MapPin size={20} /> Indore, Madhya Pradesh, India
          </h2>

          <div className="w-full h-[1px] mt-4 bg-black"></div>
        </div>
      </section>

      {/* EDUCATION */}
      <section className="mt-10 px-6">
        <h1 className="text-2xl font-bold mb-4 font-serif">Education</h1>

        <div className="p-4 space-y-2 border rounded-xl shadow-xl bg-gray-50">
          <h1 className="flex font-semibold gap-2 underline text-xl">
            <University /> IPS Academy Indore
          </h1>

          <div className="ml-4">
            <h2 className="text-md font-medium">
              Bachelor of Computer Applications{" "}
              <span className="text-gray-400">(Completed)</span>
            </h2>
            <h2 className="text-md font-medium">
              Master of Computer Applications - MCA{" "}
              <span className="text-gray-400">(Running)</span>
            </h2>

            <p>
              <strong>Applications:</strong> MCA, Web Page, Digital/Multimedia,
              Information Design
            </p>
            <p>
              <strong>Duration:</strong> Sep 2025 - Jul 2027
            </p>
            <p>
              <strong>Activities:</strong> Social Network, Gaming Esports,
              Cricket
            </p>
          </div>
        </div>
      </section>

      {/* SKILLS */}
      <section className="mt-10 px-6">
        <div className="bg-gray-50 border rounded-2xl shadow-xl p-6 w-full sm:w-[70%] lg:w-[50%]">
          <h1 className="text-3xl font-semibold mb-6 text-gray-800 font-poppins">
            Skills
          </h1>

          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-4">
            {[
              "HTML",
              "CSS",
              "JavaScript",
              "React.js",
              "Node.js",
              "Express.js",
              "MongoDB",
              "Laravel",
            ].map((skill, i) => (
              <div
                key={i}
                className="px-4 py-2 bg-white border rounded-lg shadow hover:shadow-md
                       text-gray-700 font-medium text-center cursor-pointer
                       hover:bg-sky-100 transition-all"
              >
                {skill}
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* PROJECTS */}
      <section className="mt-10 px-6 mb-10">
        <h1 className="text-2xl font-semibold mb-4">Projects</h1>

        <div className="bg-gray-100 p-4 border rounded-xl shadow-sm">
          <h2 className="text-xl font-semibold">Project Highlights</h2>
          <div className="flex flex-col mt-2 space-y-1">
            <p className="text-lg text-gray-700">E-commerce Application</p>
            <p className="text-lg text-gray-700">Annex Website</p>
            <p className="text-lg text-gray-700">UI/UX Login Forms (Figma)</p>
            <p className="text-lg text-gray-700">
              Todo Listing <span className="text-gray-400">Mini Project</span>
            </p>
          </div>
        </div>
      </section>

      {/* FEEDBACK */}
      <section className="px-6 w-full sm:w-[80%] lg:w-[60%] mb-12">
        <h1 className="text-2xl font-semibold font-poppins">Give your Feedback</h1>

        {/* Rating */}
        <div className="flex gap-2 mt-3">
          {[1, 2, 3, 4, 5].map((num) => (
            <Star
              key={num}
              onClick={() => setRating(num)}
              className={`cursor-pointer transition ${
                num <= rating
                  ? "fill-yellow-400 text-yellow-400"
                  : "text-gray-400"
              }`}
              size={32}
            />
          ))}
        </div>

        {/* Feedback Textarea */}
        <textarea
          className="border mt-4 px-4 py-3 rounded-lg w-full focus:ring-2 focus:ring-sky-500"
          rows="4"
          placeholder="Write your feedback here..."
          value={feedback}
          onChange={(e) => setFeedback(e.target.value)}
        ></textarea>

        <button
          onClick={handleSubmit}
          className="mt-4 w-full sm:w-[40%] bg-sky-600 hover:bg-sky-700 
                     text-white py-2 rounded-lg font-semibold transition"
        >
          Submit Feedback
        </button>
      </section>

      {/* FOOTER */}
      <footer className="bg-gray-900 text-white mt-auto">
        <div className="max-w-7xl mx-auto grid grid-cols-1 sm:grid-cols-3 gap-8 py-10 px-6">
          {/* Contact */}
          <div className="text-center sm:text-left">
            <h2 className="text-xl font-bold mb-3 text-sky-400">Contact Us</h2>
            <p className="flex items-center justify-center sm:justify-start gap-2">
              <FaPhoneAlt /> +91 6263139103
            </p>
            <p className="flex items-center justify-center sm:justify-start gap-2 mt-2">
              <FaEnvelope /> hariombirla999@gmail.com
            </p>
          </div>

          {/* Links */}
          <div className="text-center">
            <h2 className="text-xl font-bold mb-3 text-sky-400">Quick Links</h2>
            <ul className="space-y-2">
              <li className="hover:text-sky-500 cursor-pointer">About Us</li>
              <li className="hover:text-sky-500 cursor-pointer">Services</li>
              <li className="hover:text-sky-500 cursor-pointer">Privacy Policy</li>
              <li className="hover:text-sky-500 cursor-pointer">Terms & Conditions</li>
            </ul>
          </div>

          {/* Social */}
          <div className="text-center sm:text-right">
            <h2 className="text-xl font-bold mb-3 text-sky-400">Follow Us</h2>
            <div className="flex justify-center sm:justify-end gap-6 text-3xl">
              <a className="hover:text-pink-500" href="https://www.instagram.com/hariom_birla_45?igsh=MW05c2x5MjFibDlqbQ==">
                <FaInstagram />
              </a>
              <a className="hover:text-blue-600" href="https://www.linkedin.com/in/hariom-birla-ab6aa5384">
                <FaLinkedin />
              </a>
              <a className="hover:text-red-600" href="#">
                <FaYoutube />
              </a>
            </div>
          </div>
        </div>

        <div className="border-t border-gray-700 py-4 text-center text-gray-400">
          © {new Date().getFullYear()} Your Website. All Rights Reserved.
        </div>
      </footer>
    </div>
  );
};

export default App;
