// Limpar campos de entrada e saída
function limpar_geral() {
    document.getElementById("input_a").value = ""
    document.getElementById("output_a").value = ""
}

function limpar_preco() {
    document.getElementById("preco").value = "";
    document.getElementById("desconto").value = "";
    document.getElementById("moeda").value = "€"; // opcional: volta à moeda padrão
}


// Sucessor
function somar() {

    var a, res1

//parseInt - converte o texto em nº inteiro
    var a = parseInt(document.getElementById("input_a").value)

    if (isNaN(a)) {  
        alert('Por favor insira um valor numérico válido.');
        return
    }

//var é para declarar a variável//     //res1 é o resultado//
    var res1 = a + 1

document.getElementById("output_a").value = res1
}



//antecessor
function subtrair() {

    var b, res2

    var b = parseInt(document.getElementById("input_b").value)

    if (isNaN(b)) {  
        alert('Por favor insira um valor numérico válido.');
        return
    }

    var res2 = b - 1

    document.getElementById("output_b").value = res2
}



// Cálculo da área e perímetro do retângulo//
function calcularRect() {
    
    var base, altura, area, perimetro
    
    var base = parseFloat(document.getElementById("base").value)
    var altura = parseFloat(document.getElementById("altura").value)

    // Verifica se os valores são numéricos//
    if (isNaN(base) || isNaN(altura)) {  
        alert('Por favor insira valores numéricos válidos para base e altura.');  //aparece caixa de alerta//
        return
    }

    // Verifica se algum dos valores é negativo
    if (base < 0 || altura < 0) {
        alert('Por favor insira valores não negativos para base e altura.');
        return
    }

    var area = base * altura
    var perimetro = 2 * (base + altura)

    document.getElementById("area1").value = area
    document.getElementById("perimetro1").value = perimetro
}



// Idade de anos para dias
function calcular_dias() {  
    
    var idadeanos = parseInt(document.getElementById("idadeanos").value, 10)

    if (isNaN(idadeanos)) {
        alert('Por favor insira uma idade válida em anos.');
        return
    }

    if (idadeanos < 0) {
        alert('Por favor insira uma idade não negativa.');
        return
    }

    var dias = idadeanos * 365

    document.getElementById("dias").value = dias
}



// Idade de dias para anos
function calcular_anos() {

    var idadedias = parseInt(document.getElementById("idadedias").value, 10)

    if (isNaN(idadedias)) {
        alert('Por favor insira um número válido de dias.');
        return
    }

    if (idadedias < 0) {
        alert('Por favor insira um número de dias não negativo.');
        return
    }

    var anos = (idadedias / 365) 

    document.getElementById("anos").value = Math.round(anos) // arredonda para o número inteiro mais próximo (tava a dar muitas casas decimais)
}



// Desconto de 10%
function calcular_desconto() {

    var preco, desconto;

    var preco = parseFloat(document.getElementById("preco").value);
    var simbolo = document.getElementById("moeda").value; // pega o símbolo selecionado

    if (isNaN(preco)) {
        alert('Por favor insira um preço válido.');
        return;
    }

    if (preco < 0) {
        alert('Pelo amor de Deus, o preço não é negativo.');
        return;
    }

    var desconto = preco - (preco * 0.10); // cálculo do desconto de 10%

    // mostra o valor com símbolo e 2 casas decimais
    document.getElementById("desconto").value = simbolo + " " + desconto.toFixed(2);
}




// Cálculo da área e perímetro do retângulo//
function calcularNum() {
    
    var metade, dobro, quadrado, cubo
    
    var numero = parseFloat(document.getElementById("numero").value)

    // Verifica se os valores são numéricos//
    if (isNaN(numero)) {  
        alert('Por favor insira um valor numérico válido.');  //aparece caixa de alerta//
        return
    }

    var metade = numero / 2
    var dobro = 2 * (numero)
    var quadrado = (numero) ** 2
    var cubo = (numero) ** 3    // elevado é dois asteriscos **//

    document.getElementById("metade").value = metade
    document.getElementById("dobro").value = dobro
    document.getElementById("quadrado").value = quadrado
    document.getElementById("cubo").value = cubo
}



// Cálculo da área e perímetro do círculo//
function calcularCirc() {
    
    var raio, perimetro2, area2 
    
    var raio = parseFloat(document.getElementById("raio").value)

    // Verifica se os valores são numéricos//
    if (isNaN(raio)) {  
        alert('Por favor insira um valor numérico válido para o raio.');  //aparece caixa de alerta//
        return
    }

    // Verifica se algum dos valores é negativo
    if (raio < 0 ) {
        alert('Por favor insira um valor não negativo para o raio.');
        return
    }
    
    var perimetro2 = (raio + raio) * 3.1416

    var area2 = raio * 3.1416 * raio
    
    // Arredonda para 2 casas decimais (muda o número se quiser mais ou menos)
    document.getElementById("area2").value = area2.toFixed(2);
    document.getElementById("perimetro2").value = perimetro2.toFixed(2);
}