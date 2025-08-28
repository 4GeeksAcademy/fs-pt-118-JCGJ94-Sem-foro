import React, { useState } from "react";
/* import React from 'react'; */
import Semaforo from "./Semaforo";
/* import Semaforo2 from "./Semaforo2"; */


 const Home = () => {

	const [colorActivo, setColorActivo] = useState(' ');

	const handleColorClick = (color) => {
		setColorActivo(color);
		console.log("Color activo:", color);
	};

	return (
		<>
			<Semaforo colorActivo={colorActivo} onClickColor={handleColorClick} />	
		</>
	);
};

export default Home; 
 
/* 
 const Home = () => {
	

	return (
		<div className="container text-center">
			<Semaforo2 />
		</div>
	);
 };

export default Home;  */