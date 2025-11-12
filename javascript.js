window.addEventListener("DOMContentLoaded",function(){
	
	/*Calculadora*/
	calcular();
	
	/*Formulario*/
	const formulario = document.getElementById("frmFormulario");
	formulario.addEventListener("submit",function(e){
		e.preventDefault();
		const check = document.getElementById("lblCheck");
		const nombre = document.getElementById("txtNombre").value.trim();
		check.textContent = "¡Felicidades! "+nombre+". Has sido registrado correctamente";
		check.style.color = "green";
	});

	/*Fechas*/
	const btnFch = document.querySelector("#btnFecha"); /*Uso querySelector*/
	btnFch.addEventListener("click",function(){
		const fecha1 = document.getElementById("dtFecha1").value;
		const fecha2 = document.getElementById("dtFecha2").value;
		const txtMostrar = document.getElementById("txtResultadoFecha");
		
		if(fecha1 != "" && fecha2 != ""){ /*Campos vacios*/
			const dtFecha1 = new Date(fecha1);
			const dtFecha2 = new Date(fecha2);
			var diasTotal = 0;
			const diaFecha1 = Number(dtFecha1.getDate());
			const diaFecha2 = Number(dtFecha2.getDate());
			if(diaFecha1 >= diaFecha2){
				diasTotal= diaFecha1 - diaFecha2;
			}else{
				diasTotal= diaFecha2 - diaFecha1;
			}
			const mesFecha1 = Number(dtFecha1.getMonth());
			const mesFecha2 = Number(dtFecha2.getMonth());
			var difMeses = 0;
			if(mesFecha1 >= mesFecha2){
				difMeses=mesFecha1 - mesFecha2;
			}else{
				difMeses=mesFecha2 - mesFecha1;
			}
			diasTotal = diasTotal + (30 * difMeses);
			const añoFecha1 = Number(dtFecha1.getFullYear());
			const añoFecha2 = Number(dtFecha2.getFullYear());	
			var difAños = 0;
			if(añoFecha1 >= añoFecha2){
				difAños=añoFecha1 - añoFecha2;
			}else{
				difAños=añoFecha2 - añoFecha1;
			}
			diasTotal= diasTotal + (365 * difAños);
			
			txtMostrar.value = diasTotal;

		}else{
			alert("Rellena los campos");
		}
		
		
		
	});
	
	
});

/*Calculadora funcion*/
function calcular(){
	const sumar= document.getElementById("btnSumar");
	const restar= document.getElementById("btnRestar");
	const multiplicar= document.getElementById("btnMultiplicar");
	const dividir= document.getElementById("btnDividir");
	const txtResult = document.getElementById("txtResultado");
	var result= "";
	
	sumar.addEventListener("click",function(e){
		e.preventDefault();
		const numero1Str= document.getElementById("nmb1").value.trim();
		const numero2Str= document.getElementById("nmb2").value.trim();
		const numero1= Number(document.getElementById("nmb1").value);
		const numero2= Number(document.getElementById("nmb2").value);
		if(numero1Str.length == "" || numero2Str.length == ""){
			alert("Rellene los campos");
			return;
		}
		result= numero1 + numero2;
		txtResult.value = result;
	});

	restar.addEventListener("click",function(e){
		e.preventDefault();
		const numero1Str= document.getElementById("nmb1").value.trim();
		const numero2Str= document.getElementById("nmb2").value.trim();
		const numero1= Number(document.getElementById("nmb1").value);
		const numero2= Number(document.getElementById("nmb2").value);
		if(numero1Str.length == "" || numero2Str.length == ""){
			alert("Rellene los campos");
			return;
		}
		result= numero1 - numero2;
		txtResult.value = result;
	});
	
	multiplicar.addEventListener("click",function(e){
		e.preventDefault();
		const numero1Str= document.getElementById("nmb1").value.trim();
		const numero2Str= document.getElementById("nmb2").value.trim();
		const numero1= Number(document.getElementById("nmb1").value);
		const numero2= Number(document.getElementById("nmb2").value);
		if(numero1Str.length == "" || numero2Str.length == ""){
			alert("Rellene los campos");
			return;
		}
		result= numero1 * numero2;
		txtResult.value = result;
	});
	
	dividir.addEventListener("click",function(e){
		e.preventDefault();
		const numero1Str= document.getElementById("nmb1").value.trim();
		const numero2Str= document.getElementById("nmb2").value.trim();
		const numero1= Number(document.getElementById("nmb1").value);
		const numero2= Number(document.getElementById("nmb2").value);
		if(numero1Str.length == "" || numero2Str.length == ""){
			alert("Rellene los campos");
			return;
		}
		if(numero2 == 0){
			alert("División para cero no es posible");
			return;
		}
		result= numero1 / numero2;
		txtResult.value = result;
	});
}
