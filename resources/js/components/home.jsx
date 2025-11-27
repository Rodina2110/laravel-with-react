import { useState } from "react";
import "bootstrap/dist/css/bootstrap.min.css"; // Ensure Bootstrap is imported

export default function Home() {
    const [comments] = useState([
        "This company is pretty good in fixing. They fixed my computer.",
        "Excellent customer support! They resolved my issue in no time.",
        "Highly recommended for IT repairs. Fast and reliable service!",
        "Affordable and professional service. Will use them again."
    ]);
    const [currentIndex, setCurrentIndex] = useState(0);

    const nextComment = () => {
        setCurrentIndex((currentIndex + 1) % comments.length);
    };

    const prevComment = () => {
        setCurrentIndex((currentIndex - 1 + comments.length) % comments.length);
    };

    var goto = () =>{
        window.location.href = "/register";
    }
    return (
        <>
            {/* About Us & Services Section */}
            <div id="aboutus" className="container d-lg-flex flex-lg-row flex-column py-5">
                <div style={{ backgroundColor: "#99D98C", borderRadius: "50px" }} className="m-5 p-4">
                    <h3>About Us</h3>
                    <h5>
                        Dern-Support is a small IT technical support company that repairs computer systems for businesses and individual customers. The company provides on-site support for business customers. Individuals must either drop their computer off at one of the company’s offices or arrange for it to be delivered by a courier.
                    </h5>
                </div>
                <div style={{ backgroundColor: "#76C893", borderRadius: "50px" }} className="m-5 p-4">
                    <h3>Our Services</h3>
                    <h5>
                        Dern-Support offers a comprehensive range of IT technical support services tailored for both businesses and individual customers. From on-site repairs and network troubleshooting for businesses to personal computer diagnostics and remote support, the company ensures efficient and reliable solutions. With additional cybersecurity, data recovery, and consulting services, Dern-Support is well-positioned to meet the growing IT needs of its clients. The implementation of a new software solution will further enhance service efficiency, customer satisfaction, and business growth. 🚀
                    </h5>
                </div>
            </div>

            {/* Comments Section */}
            <div id="comments" className="container text-center py-5" style={{ backgroundColor: "#D9ED92" }}>
                <h2 className="mb-4">Comments</h2>
                <div className="rounded-4 p-4 mx-auto" style={{ backgroundColor: "#52B69A", width: "80%" }}>
                    <div className="d-flex align-items-center justify-content-between p-4 rounded-4" style={{ backgroundColor: "#168AAD" }}>
                        {/* Left Arrow */}
                        <button onClick={prevComment} className="btn text-white fs-4">
                            ❮
                        </button>

                        {/* Comment with Avatar */}
                        <div className="d-flex align-items-center">
                            <img
                                src="../images/person.jpg"
                                alt="User Avatar"
                                className="rounded-circle me-3"
                                width="50"
                                height="50"
                            />
                            <p className="text-white m-0 fs-5">{comments[currentIndex]}</p>
                        </div>

                        {/* Right Arrow */}
                        <button onClick={nextComment} className="btn text-white fs-4">
                            ❯
                        </button>
                    </div>
                </div>
            </div>

            {/* Ask for Help Section */}
            <div id="askforhelp" className="container text-center py-5" style={{ backgroundColor: "#B5E48C" }}>
                <h3 className="fw-bold">Want some help?</h3>
                <h4 className="mb-4">Choose any kind of service you want</h4>

                {/* Services Grid */}
                <div className="row justify-content-center">
                    {/* Individuals */}
                    <div className="col-md-5 mx-2 p-4 rounded-4 text-center" style={{ backgroundColor: "#99D98C" }}>
                        <h5 className="fw-bold">Individuals</h5>
                        <p>You come to us or we come to you to fix your device</p>
                    </div>

                    {/* Companies */}
                    <div className="col-md-5 mx-2 p-4 rounded-4 text-center" style={{ backgroundColor: "#99D98C" }}>
                        <h5 className="fw-bold">Companies</h5>
                        <p>We come to you to see what your problems are</p>
                    </div>
                </div>

                {/* Ask for Help Button with Hover Effect */}
                <div className="mt-4">
                    <button onClick={goto} className="btn text-white fw-bold px-5 py-3 rounded-pill ask-for-help-btn" style={{ backgroundColor: "#52B69A", fontSize: "20px" }}>
                        Ask for Help
                    </button>
                </div>
            </div>

            {/* Custom Hover Effect */}
            <style>
                {`
                    .ask-for-help-btn {
                        transition: all 0.3s ease-in-out;
                    }
                    .ask-for-help-btn:hover {
                        background-color: #168AAD !important;
                        transform: scale(1.05);
                    }
                `}
            </style>
        </>
    );
}
