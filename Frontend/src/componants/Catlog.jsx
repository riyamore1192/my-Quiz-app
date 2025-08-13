import React from 'react';
import "./Catlog.css"
import img1 from "../assets/html.jpg"
import img2 from "../assets/css.png";
import img3 from "../assets/javascript.png";
import img4 from "../assets/react.png";
import img5 from "../assets/node.png";
import img6 from "../assets/mysql.jpg";
import img7 from "../assets/mongodb.png";
import img8 from "../assets/tailwind.png"
import img9 from "../assets/express.webp"

const cardData = [
    {
        img: img1,
        title: "HTML",
        discription: " Builds the basic structure of each page in the quiz app.",
    }, {
        img: img2,
        title: "CSS",
        discription: "Adds styling and makes the app look clean and responsive.",
    },
    {
        img: img3,
        title: "JAVASCRIPT",
        discription: " Brings the quiz to life with interactivity and logic.",
    },
    {
        img: img4,
        title: "REACT JS",
        discription: "Powers the dynamic user interface and handles quiz components.",
    },
    {
        img: img5,
        title: "NODE JS",
        discription: "Runs the backend server and manages app logic.",
    },
    {
        img: img6,
        title: "MYSQL",
        discription: "Stores structured data like user accounts and scores securely.",
    },
    {
        img: img7,
        title: "MONGODB",
        discription: "Stores quiz questions and user data in a flexible NoSQL format.",
    },
    {
        img: img9,
        title: "EXPRESS JS",
        discription: "Handles API routes and connects frontend to backend.",
    },
    {
        img: img8,
        title: "TAILWIND CSS",
        discription: "Utility-first CSS framework used to style the app quickly with clean, responsive design.",
    }
]

const Catlog = () => {
    return (
        <>
            <div className="logo">Quiz Catelog</div>
             <hr className='cat-hr'/>
            <div className='Main-card'>
                {
                    cardData.map((data, id) => (
                        <>

                            <div key={id} className='card'>
                                <div className='card-img'>
                                    <img src={data.img} style={{ width: "20vw", height: "21vh",borderRadius:"10px" }} />
                                </div>
                                <div className='card-title'>
                                    {data.title}
                                </div>
                                <div className='card-dis'>
                                    {data.discription}
                                </div>
                            </div >

                        </>
                    ))

                }
            </div>
        </>

    )
}

export default Catlog;