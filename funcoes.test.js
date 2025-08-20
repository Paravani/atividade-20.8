
const funcoes = require('./funcoes')

test('verificar se numero é par', function() {
    const numeroPar = funcoes.ehPar(8);
    const numeroImpar = funcoes.ehPar(5);

    expect(numeroPar).toBe(true);
    expect(numeroImpar).toBe(false);
})

test('verificar se tem mais de 5 letras', function() {
    const palavraCincoMais = funcoes.temMaisDeCincoLetras('quarto');
    const palavraCincoMenos = funcoes.temMaisDeCincoLetras('voce');

    expect(palavraCincoMais).toBe(true);
    expect(palavraCincoMenos).toBe(false);
})

test('verificar se é maior de idade', function() {
    const maiordeidade = funcoes.verificarIdade(18);
    const menordeidade = funcoes.verificarIdade(17);

    expect(maiordeidade).toBe("maior de idade");
    expect(menordeidade).toBe("menor de idade");
})

test('verificar soma de números', function() {
    const soma1 = funcoes.somar(2, 3);
    const soma2 = funcoes.somar(-1, 5);

    expect(soma1).toBe(5);
    expect(soma2).toBe(4);
})

test('verificar se nome começa com A', function() {
    const comA = funcoes.nomeComecaComA('Ana');
    const semA = funcoes.nomeComecaComA('Bruno');

    expect(comA).toBe(true);
    expect(semA).toBe(false);
})

test('verificar se campo está vazio', function() {
    const vazio = funcoes.campoVazio('');
    const preenchido = funcoes.campoVazio('texto');

    expect(vazio).toBe(true);
    expect(preenchido).toBe(false);
})

test('verificar se senha é válida', function() {
    const valida = funcoes.senhaValida('senha123');
    const invalida = funcoes.senhaValida('123');

    expect(valida).toBe(true);
    expect(invalida).toBe(false);
})

test('verificar tipo do número', function() {
    const positivo = funcoes.tipoNumero(5);
    const negativo = funcoes.tipoNumero(-3);
    const zero = funcoes.tipoNumero(0);

    expect(positivo).toBe("positivo");
    expect(negativo).toBe("negativo");
    expect(zero).toBe("zero");
})

test('verificar multiplicação', function() {
    const resultado1 = funcoes.multiplicar(2, 3);
    const resultado2 = funcoes.multiplicar(-2, 4);

    expect(resultado1).toBe(6);
    expect(resultado2).toBe(-8);
})

test('verificar se email é válido', function() {
    const valido = funcoes.emailValido('teste@email.com');
    const invalido = funcoes.emailValido('email.com');

    expect(valido).toBe(true);
    expect(invalido).toBe(false);
})

test('verificar se pode votar', function() {
    const pode = funcoes.podeVotar(16);
    const naoPode = funcoes.podeVotar(15);

    expect(pode).toBe(true);
    expect(naoPode).toBe(false);
})

test('verificar se está em maiúsculo', function() {
    const maiusculo = funcoes.estaMaiusculo('TESTE');
    const minusculo = funcoes.estaMaiusculo('teste');

    expect(maiusculo).toBe(true);
    expect(minusculo).toBe(false);
})

test('verificar se passou de ano', function() {
    const passou = funcoes.passou(7);
    const naoPassou = funcoes.passou(6.9);

    expect(passou).toBe(true);
    expect(naoPassou).toBe(false);
})

test('verificar se está entre 10 e 20', function() {
    const dentro = funcoes.entreDezEVinte(15);
    const fora = funcoes.entreDezEVinte(25);

    expect(dentro).toBe(true);
    expect(fora).toBe(false);
})

test('verificar se nome está na lista', function() {
    const naLista = funcoes.nomeNaLista('Maria');
    const foraLista = funcoes.nomeNaLista('Carlos');

    expect(naLista).toBe(true);
    expect(foraLista).toBe(false);
})