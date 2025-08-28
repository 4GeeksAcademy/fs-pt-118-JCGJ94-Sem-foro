
import React from 'react'; 

const Semaforo = ({ colorActivo, onClickColor }) => {

    return (
        <div className="container d-flex flex-column align-items-center py-5 ">
            {/* Poste */}
            <div className="bg-dark sombra" style={{ width: 20, height: 180 }}></div>
            {/* Caja del semaforo */}
            <div
                className="bg-dark border border-3 border-black rounded-4 p-3 d-flex flex-column align-items-center justify-content-between sombra"
                style={{ width: 120, height: 320 }}>
                {/* Luz roja */}
                <div
                    className={`bg-danger rounded-circle border  border-2 border-secondary ${colorActivo === 'rojo' ? 'brillo' : ''}`}
                    style={{ width: 80, height: 80, cursor: "pointer" }}
                    onClick={() => onClickColor('rojo')} >
                </div>
                {/* Luz ambar */}
                <div
                    className={`bg-warning rounded-circle border border-2  border-secondary ${colorActivo === 'ambar' ? 'brillo' : ''}`}
                    style={{ width: 80, height: 80, cursor: "pointer" }}
                    onClick={() => onClickColor('ambar')}
                >
                </div>
                {/* Luz verde */}
                <div
                    className={`bg-success rounded-circle border border-2 border-secondary ${colorActivo === 'verde' ? 'brillo' : ''}`}
                    style={{ width: 80, height: 80, cursor: "pointer" }}
                    onClick={() => onClickColor('verde')}>
                </div>
            </div>
        </div>
    );
}
export default Semaforo;