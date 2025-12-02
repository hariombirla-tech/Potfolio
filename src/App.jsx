import { MapPin, Star, University } from 'lucide-react';
import { useState } from 'react';
   import { FaInstagram, FaLinkedin, FaYoutube, FaPhoneAlt, FaEnvelope } from "react-icons/fa";


const App = () => {


  const [rating, setRating] = useState(0);
  const [feedback, setFeedback] = useState("");

  const handleSubmit = () => {
    if (!rating || !feedback.trim()) {
      alert("Please give rating and feedback!");
      return;
    }

   console.log("Feedback submited:", rating ,feedback);
   localStorage.setItem('userFeedback', JSON.stringify(
    {
      rating: rating,
      feedback: feedback
    }
   ))
   alert("Feedback submitted successfully..!")
    setRating(0);
    setFeedback("");
  };
  return (
    <div className="flex flex-col w-full min-h-screen">
      {/* header */}
      <section className="reletive">
        <div className="flex flex-col ">
<img className="w-full h-70 object-cover shadow-xl" src="/bc.png" alt="" />
<img  className=" mx-auto bottom-70 ml-6 absolute border-4 border-sky-200  w-50 h-50 rounded-full" src="/pr.jpg" alt="" />

  <h1 className="mt-20 ml-10 font-semibold text-2xl">Hariom Birla <br /><span className=" font-light text-lg">MERN STACK DEVLOPER || LARAVEL DEVLOPER</span></h1><br />
  <h1 className=" text-gray-400 flex ml-10 font-semibold "><MapPin/>Indore, Madhya Pradesh, India</h1>
  <div className="w-full h-1 mt-4 bg-black"></div>
</div>
    
      </section>

      {/* top section */}
       <section className="mt-10 px-6">
      
        <h1 className="text-2xl font-serif mb-2 font-bold">Education</h1>
        <div className="p-4  space-y-2 flex flex-col border rounded-lg  shadow-xl">
        
          <h1 className='flex font-semibold gap-2  underline text-xl '><University  />IPS Academy Indore </h1> 
          <div className='ml-5'>
<h2 className='text-md font-medium '>Bachelor of Computer Applications <span className='text-gray-300'>(completed)</span></h2>
<h2 className='text-md font-medium '>Master of Computer Applications - (MCA) <span className='text-gray-300'>(Running)</span></h2>
<p> <strong>Applications - </strong> MCA, Web Page, Digital/Multimedia and Information Resources Design </p>
<p><strong>Duration: </strong> Sep 2025 - Jul 2027Sep 2025 - Jul 2027 </p>

<p><strong>Activities and societies: </strong> Social Network, Gaming Esports and CricketActivities</p>
</div>
          
 </div>
      </section>

      {/* skill */}
   <section className="mt-10 px-6">
  <div className="bg-gray-50 border rounded-2xl w-[50%] shadow-xl p-6">
    
    <h1 className="text-3xl font-semibold mb-6 text-gray-800 font-poppins">
      Skills
    </h1>

    <div className="grid grid-cols-2 gap-4">
      
 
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
                     hover:bg-blue-100 transition-all font-poppins"
        >
          {skill}
        </div>
      ))}

    </div>
  </div>
</section>


   {/* project section */}
      <section className="mt-10 px-6 mb-10">
        <h1 className="text-2xl font-semibold mb-4">Projects</h1>
        <div className="bg-gray-100 p-4 border rounded-lg shadow-sm">
          <h2 className="text-xl font-semibold">Project Name</h2>
          <div className='flex flex-col'> 
          <p className="text-lg text-gray-700">E-commerce Applications</p>
          <p className="text-lg text-gray-700">Annex web page</p>
          <p className="text-lg text-gray-700">Login forms from figma</p>
          <p className="text-lg text-gray-700">Todo listing <span className='text-gray-300'>Mini project</span></p>
          </div>
        </div>
      </section>

      {/* Feedback section */}
   <div className="flex flex-col ml-4 space-y-4 w-[60%]">
      <h1 className="text-2xl pl-4 flex font-semibold font-poppins">
        Give your Feedback...
      </h1>


      <div className="flex gap-2 pl-4">
        {[1, 2, 3, 4, 5].map((num) => (
          <Star
            key={num}
            onClick={() => setRating(num)}
            className={`cursor-pointer transition 
              ${num <= rating ? "fill-yellow-400 text-yellow-400" : "text-gray-400"}`}
            size={32}
          />
        ))}
      </div>

  
      <textarea
        className="border ml-2 px-3 py-2 rounded-lg w-[80%] focus:ring-2 focus:ring-sky-500"
        rows="4"
        placeholder="Write your feedback here..."
        value={feedback}
        onChange={(e) => setFeedback(e.target.value)}
       
      ></textarea>

      <button
       onClick={handleSubmit}
        className="ml-2 w-[30%] bg-sky-600 hover:bg-sky-700 text-white py-2 rounded-lg font-semibold transition"
      >
        Submit Feedback
      </button>
    </div>




      {/* Footer */}
   

   <footer className="bg-gray-900 text-white mt-10">
      <div className="max-w-7xl mx-auto grid grid-cols-1 sm:grid-cols-3 gap-8 py-10 px-6">

        {/* Contact Section  */}
        <div className="text-left">
          <h2 className="text-xl font-bold mb-3 text-sky-400">Contact Us</h2>
          <p className="flex items-center justify-center sm:justify-start gap-2">
            <FaPhoneAlt /> +91 98765 43210
          </p>
          <p className="flex items-center justify-center sm:justify-start gap-2 mt-2">
            <FaEnvelope /> support@example.com
          </p>
        </div>

        {/*  Quick Links */}
        <div className="text-center">
          <h2 className="text-xl font-bold mb-3 text-sky-400">Quick Links</h2>
          <ul className="space-y-2">
            <li className="hover:text-sky-500 cursor-pointer">About Us</li>
            <li className="hover:text-sky-500 cursor-pointer">Services</li>
            <li className="hover:text-sky-500 cursor-pointer">Privacy Policy</li>
            <li className="hover:text-sky-500 cursor-pointer">Terms & Conditions</li>
          </ul>
        </div>

        {/* Social Media */}
        <div className="text-right">
          <h2 className="text-xl font-bold mb-3 text-sky-400">Follow Us</h2>
          <div className="flex justify-end gap-6 text-3xl">
            <a href="https://www.instagram.com/hariom_birla_45?igsh=MW05c2x5MjFibDlqbQ==" className="hover:text-pink-500"><FaInstagram /></a>
            <a href="https://www.linkedin.com/in/hariom-birla-ab6aa5384?utm_source=share&utm_campaign=share_via&utm_content=profile&utm_medium=android_app" className="hover:text-blue-600"><FaLinkedin /></a>
            <a href="#" className="hover:text-red-600"><FaYoutube /></a>
          </div>
        </div>
      </div>

      {/* Bottom Bar */}
      <div className="border-t border-gray-700 py-4 text-center text-gray-400">
        © {new Date().getFullYear()} Your Website. All Rights Reserved.
      </div>
    </footer>




    
    </div>
  )
}

export default App


