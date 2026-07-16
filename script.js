function redactor(){

let codigo = prompt("🔒 Acceso para redactores\n\nIngrese el código del QR:");

if(codigo=="PERIODICO2026"){

alert("✅ Acceso concedido.\n\nEn la versión final ingresaría al panel del redactor.");

}
else if(codigo==null){

}
else{

alert("❌ Código incorrecto.\n\nEscanee el QR exclusivo para redactores.");

}

}