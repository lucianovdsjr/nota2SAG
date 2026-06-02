function calcular(){

    const massa = parseFloat(document.getElementById("massa").value);
    const queijo = parseFloat(document.getElementById("queijo").value);
    const molho = parseFloat(document.getElementById("molho").value);
    const calabresa = parseFloat(document.getElementById("calabresa").value);

    let melhorLucro = 0;
    let melhorX = 0;
    let melhorY = 0;

    for(let x=0; x<=100; x++){

        for(let y=0; y<=100; y++){

            if(
                (0.5*x + 0.5*y <= massa) &&
                (0.3*x + 0.2*y <= queijo) &&
                (0.2*x + 0.2*y <= molho) &&
                (0.15*y <= calabresa)
            ){

                let lucro = (20*x) + (25*y);

                if(lucro > melhorLucro){
                    melhorLucro = lucro;
                    melhorX = x;
                    melhorY = y;
                }
            }
        }
    }

    new Chart(ctx, {
    type: 'bar',
    data: {
        labels: ['Muçarela', 'Calabresa'],
        datasets: [{
            label: 'Quantidade Produzida',
            data: [7,13]
        }]
    }
});

    document.getElementById("resultado").innerHTML = `
        <h2>Resultado da Otimização</h2>

        <p><strong>Pizzas de Muçarela:</strong> ${melhorX}</p>

        <p><strong>Pizzas de Calabresa:</strong> ${melhorY}</p>

        <p><strong>Lucro Máximo:</strong> R$ ${melhorLucro.toFixed(2)}</p>
    `;
}