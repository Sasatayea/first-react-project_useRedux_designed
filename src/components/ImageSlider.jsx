import React, { useState } from 'react'

const ImageSlider = () => {
    const ImageArray = ['/img1.jpg', '/img2.jpg', '/img3.jpg', '/img4.jpg'];

    const [curuntIndex, setCuruntIndex] = useState(0);

    const next = () => {
        setCuruntIndex((curuntIndex) => {

            if (curuntIndex == ImageArray.length - 1) {
                return 0;
            } else {
                return curuntIndex + 1;
            }
        })

        console.log("next");
    }

    const back = () => {
        setCuruntIndex((curuntIndex) => {
            if (curuntIndex == 0) {
                return ImageArray.length - 1;
            } else {
                return curuntIndex - 1;
            }
        })

        console.log("prev");
    }
    return (
        <div style={{
            display: "flex",
            justifyContent: "center",
            alignItems: "center",
            height: "100vh",
            backgroundColor: "#111"
        }}>
            <div style={{
                position: "relative",
                width: "600px",
                height: "350px",
                borderRadius: "15px",
                overflow: "hidden",
                boxShadow: "0 10px 30px rgba(0,0,0,0.7)"
            }}>
                {/* Image */}
                <img
                    src={ImageArray[curuntIndex]}
                    alt="slider"
                    style={{
                        width: "100%",
                        height: "100%",
                        objectFit: "cover",
                        transition: "0.5s"
                    }}
                />

                {/* Next Button */}
                <button onClick={next} style={{
                    position: "absolute",
                    top: "50%",
                    right: "10px",
                    transform: "translateY(-50%)",
                    backgroundColor: "rgba(0,0,0,0.5)",
                    color: "#fff",
                    border: "none",
                    padding: "10px 15px",
                    borderRadius: "50%",
                    cursor: "pointer",
                    fontSize: "18px"
                }}>
                    ▶
                </button>

                {/* Back Button */}
                <button onClick={back} style={{
                    position: "absolute",
                    top: "50%",
                    left: "10px",
                    transform: "translateY(-50%)",
                    backgroundColor: "rgba(0,0,0,0.5)",
                    color: "#fff",
                    border: "none",
                    padding: "10px 15px",
                    borderRadius: "50%",
                    cursor: "pointer",
                    fontSize: "18px"
                }}>
                    ◀
                </button>
            </div>
        </div>
    );
};

export default ImageSlider;


