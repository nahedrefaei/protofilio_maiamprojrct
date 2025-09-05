import profile from "../Home/profile.jpg";
import { Container } from "@mui/material";
import "../Navbar/Navbar.css";
import Button from "@mui/material/Button";
import { useContext } from "react";
import { responsiveContext } from "../contexts/context";
import { Link } from "react-scroll";
import { motion } from "framer-motion";
export default function About() {
  const isMobile = useContext(responsiveContext);

  return (
    <Container maxWidth='xl' className="bg-[linear-gradient(to_right,#8080800a_1px,transparent_1px),linear-gradient(to_bottom,#8080800a_1px,transparent_1px)]  min-h-screen py-10">
      <div className="flex flex-col items-center justify-center">
        <h1 className="text-white text-4xl sm:text-5xl mt-8 pb-10 text-center">About Me</h1>
        <div className={`flex ${isMobile ? 'flex-col items-center' : 'flex-row'} gap-8 px-4 sm:px-10 lg:px-20`}>
          <div className={`${isMobile ? 'w-full flex justify-center' : 'w-1/3 flex justify-end'}`}>
           
        <motion.img // Use motion.img for Framer Motion animations
            src={profile}
            alt="Nahed"
            // Tailwind CSS classes for responsive dimensions and styling
            className="w-48 h-48 sm:w-64 sm:h-64 md:w-72 md:h-72 lg:w-80 lg:h-80 
                       rounded-full mx-auto mb-6 border-4 border-slate-700 
                       shadow-2xl shadow-purple-900/20 object-cover 
                       transform transition duration-500 hover:scale-110"
            // Framer Motion animation properties
            initial={{ scale: 0, opacity: 0, rotate: -180 }} // Added initial rotation
            animate={{ scale: 1, opacity: 1, rotate: 0 }}   // Animate to no rotation
            transition={{ duration: 0.8, type: 'spring', stiffness: 120, damping: 10 }} // Adjusted transition
        />
          </div>
          <div className={`${isMobile ? 'w-full text-center' : 'w-2/3 text-start'} pt-2`}>
            <h2 className="text-white text-3xl sm:text-4xl lg:text-5xl mb-4">Where AI Meets the Web</h2>
            <p className="text-gray-400 text-base sm:text-lg mb-3">
              I am a dedicated and versatile professional with expertise in data science, machine learning and web development. With a strong foundation in both theoretical concepts and practical skills, I combine hands-on experience with modern technologies to develop innovative solutions.
            </p>
            <p className="text-gray-400 text-base sm:text-lg mb-3">
              I’ve built intelligent solutions such as recommendation systems, market analysis and forecasting tools, healthcare prediction applications, and mental health analysis models.
            </p>
            <p className="text-gray-400 text-base sm:text-lg mb-3">
              But I don’t stop at building the backend logic — I bring these systems to life by developing user-friendly web applications that allow users to interact with them seamlessly.
            </p>
            <p className="text-gray-400 text-base sm:text-lg mb-6">
              My projects are designed to be intuitive, responsive, and visually appealing, ensuring a smooth and engaging user experience from start to finish.
            </p>
            <Link to="contact">
            <Button
              variant="outlined"
              sx={{
                mt: 2,
                width: isMobile ? "100%" : "200px",
                height: "50px",
                fontSize: "20px",
                border: "2px solid purple",
                color: "purple",
                borderRadius: "50px",
                "&:hover": {
                  backgroundColor: "purple",
                  color: "white",
                  border: "2px solid purple",
                },
              }}
            >
              Let's connect
            </Button>
            </Link>
          </div>
        </div>
      </div>
    </Container>
  );
}