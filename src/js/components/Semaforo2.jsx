import React, { useState } from "react";

const Semaforo2 = () => {

    const colores = ["rojo", "ambar", "verde"];
    const [indexColor, setIndexColor] = useState(null);

    const handelclick = () => {
        if (indexColor === null) setIndexColor(0)  // if else porque el brillo iniciaba en el primer color
        else setIndexColor((indexColor + 1) % colores.length);
    };

    return (
        <div className="container d-flex flex-column align-items-center py-5 sombra">
            {/* Poste */}
            <div className="bg-dark" style={{ width: 20, height: 180 }}></div>
            {/* Caja del semáforo */}
            <div
                className="bg-dark border border-3 border-black rounded-4 p-3 d-flex flex-column align-items-center justify-content-between sombra"
                style={{ width: 120, height: 320 }}
            >
                {/* Luz roja */}
                <div
                    className={`bg-danger rounded-circle border border-2 border-secondary ${colores[indexColor] === "rojo" ? "brillo" : ""
                        }`}
                    style={{ width: 80, height: 80, cursor: "pointer" }}
                    onClick={handelclick}
                ></div>
                {/* Luz amarilla */}
                <div
                    className={`bg-warning rounded-circle border border-2 border-secondary ${colores[indexColor] === "ambar" ? "brillo" : ""
                        }`}
                    style={{ width: 80, height: 80, cursor: "pointer" }}
                    onClick={handelclick}
                ></div>
                {/* Luz verde */}
                <div
                    className={`bg-success rounded-circle border border-2 border-secondary ${colores[indexColor] === "verde" ? "brillo" : ""
                        }`}
                    style={{ width: 80, height: 80, cursor: "pointer" }}
                    onClick={handelclick}
                ></div>
            </div>
        </div>
    );
};

export default Semaforo2;

