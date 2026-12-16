alert('Boas vindas senhoras e senhores ao jogo do numero secreto!');
let numeroSecreto = 5;
let chute = prompt('Escreva um numero de 1 a 10');

// se o chute for igual o numero secreto
if (chute == numeroSecreto) {
    alert(`Parabens! Você acertou o numero secreto: ${numeroSecreto}!!!`)
    console.log(`Parabens! Você acertou o numero secreto: ${numeroSecreto}!!!`);
} else {
// se o chute for diferente do numero secreto
    alert('O numero continua secreto :)')
    console.log('É bobão o numero ainda é secreto');
    
}
