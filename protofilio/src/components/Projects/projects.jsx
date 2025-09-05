import Projectscard from "./projectscard";
import { Container } from "@mui/material";
// motion import is kept if you plan to use Framer Motion within Projectscard or for animations here
import { motion } from "framer-motion";
import plane from "./plane.jpg";
import movie from "./movie.jpg";
import { useContext } from "react"; // Import useContext
import { responsiveContext } from "../contexts/context"; // Import responsiveContext

export default function Projects() {
    const isMobile = useContext(responsiveContext); // Use the context for responsiveness

    const project = [
        {
            title: "Airline Passenger Satisfaction",
            description: "A full-stack ML project that predicts airline passenger satisfaction using a dataset of flight reviews. It includes Exploratory Data Analysis (EDA), data preprocessing, model training, and evaluation. The project is deployed as a web application using Flask, allowing users to input flight details and receive satisfaction predictions based on the trained model.",
            tags: ["Machine Learning", "Data Science", "Web Development","Python", "Flask"],
            img: plane,
            link: "https://68152d01f55efb29326e2f29--voluble-tiramisu-612e2c.netlify.app/"
        },
        {
            title: "Movie Recommendation System",
            description: "The project aims to develop a personalized movie recommendation platform using machine learning. It utilizes Python libraries like Pandas, NumPy, and Scikit-learn for Exploratory Data Analysis (EDA), data preprocessing, models training and evaluation, MongoDB for data storage, and Flask for web development. The system will predict genres, cluster similar movies, and forecast ratings. Results and visualizations will be presented in a Jupyter Notebook, ensuring an efficient and scalable approach to data management and analysis.",
            tags: [ "Machine Learning", "Data Science", "Data Analysis", "Data Visualization", "MongoDB","Python", "Flask"],
            img: movie,
            link: "https://68152d01f55efb29326e2f29--voluble-tiramisu-612e2c.netlify.app/"
        }
    ];

    return (
        <div className="bg-slate-900 min-h-screen py-16 text-white text-center flex flex-col items-center justify-center ">
            <h1 className="text-4xl sm:text-5xl mb-12  pb-15 text-center">My Projects</h1>
            <Container
                maxWidth='lg'
                // Responsive grid: 1 column on mobile, 2 columns on medium screens and up
                className={`grid ${isMobile ? 'grid-cols-1' : 'grid-cols-1 md:grid-cols-2'} gap-10 px-10 sm:px-6 overflow-hidden`}
            >
                
                {project.map((p, index) => (
                    <Projectscard
                        key={index} // Added key prop for list rendering
                        title={p.title}
                        description={p.description}
                        tags={p.tags} // Tags are already an array of strings, no need to map again
                        img={p.img}
                        link={p.link}
                    />
                ))}
            </Container>
        </div>
    );
}