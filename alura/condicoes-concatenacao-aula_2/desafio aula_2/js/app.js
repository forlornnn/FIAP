// =================================================================================================================================
// Desafio 1 - Caso a pessoa diga que é sabado ou domingo dar "Bom final de semana", caso contrario dar "Boa semana"
// =================================================================================================================================

// let diaSemana = prompt('Que dia é hoje da semana? ')
// if (diaSemana == 'Sábado') {
//     alert(`Bom final de semana, aproveite seu ${diaSemana}!!`)
//     console.log("Bom final de semana bobão");
// } else if (diaSemana == 'Domingo') {
//     alert(`Bom final de semana, aproveite seu ${diaSemana}!!`)
//     console.log("Bom final de semana bobão");
// } else {
//     alert(`Boa semana, aproveita sua ${diaSemana}!!!`)
//     console.log("Boa semana otario");
// }

// =================================================================================================================================
// Desafio 2 - Verifique se um número digitado pelo usuário é positivo ou negativo. Mostre um alerta informando.
// =================================================================================================================================

// let numero = prompt('Digite um numero: ')
// if (numero > 0) {
//     alert(`O numero: ${numero} é positivo!`)
//     console.log('Seu numero é positivo')
// } else if(numero < 0) {
//     alert(`O numero: ${numero} é negativo!`)
//     console.log('Seu numero é negativo')    
// } else {
//     alert('0 é 0 né bobão')
// }

// =================================================================================================================================
// 3. Crie um sistema de pontuação para um jogo. Se a pontuação for maior ou igual a 100, mostre "Parabéns, você venceu!". 
// Caso contrário, mostre "Tente novamente para ganhar.".
// =================================================================================================================================

let pontuacaoNumeroUm = prompt('Me fale um numero até 15 para sua pontuação: ')
console.log(pontuacaoNumeroUm);

let pontuacaoNumeroDois = prompt('Me fale um numero até 10 para sua pontuação: ')
console.log(pontuacaoNumeroDois);

let pontuacaoFinal = (pontuacaoNumeroUm * pontuacaoNumeroDois)
console.log(pontuacaoFinal);

if (pontuacaoFinal >= 100) {
    alert(`Parabens você venceu!! sua pontuação foi de: ` + pontuacaoFinal)
} else {
    alert(`Tente novamente para ganhar, sua pontuação foi de ${pontuacaoFinal}`)
}




