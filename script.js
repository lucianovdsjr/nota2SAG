let chart;

function calcular(){

const massa = Number(document.getElementById("massa").value);
const queijo = Number(document.getElementById("queijo").value);
const molho = Number(document.getElementById("molho").value);
const calabresa = Number(document.getElementById("calabresa").value);

let melhorLucro=0;
let melhorX=0;
let melhorY=0;

for(let x=0;x<=100;x++){

for(let y=0;y<=100;y++){

if(
0.5*x+0.5*y<=massa &&
0.3*x+0.2*y<=queijo &&
0.2*x+0.2*y<=molho &&
0.15*y<=calabresa
){

let lucro=(20*x)+(25*y);

if(lucro>melhorLucro){

melhorLucro=lucro;
melhorX=x;
melhorY=y;

}

}

}

}

document.getElementById("resultado").innerHTML=`
<b>Muçarela:</b> ${melhorX}<br>
<b>Calabresa:</b> ${melhorY}<br>
<b>Lucro Máximo:</b> R$ ${melhorLucro}
`;

const ctx=document.getElementById("grafico");

if(chart){
chart.destroy();
}

chart=new Chart(ctx,{
type:'doughnut',
data:{
labels:['Muçarela','Calabresa'],
datasets:[{
data:[melhorX,melhorY]
}]
}
});

}