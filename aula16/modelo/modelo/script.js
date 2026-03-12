function botao() {
    var campo1 = document.getElementById("num1")
    var campo2 = document.getElementById("num2")
    var divResultado = document.getElementById("res")

    var numero1 = Number(campo1.value)
    var numero2 = Number(campo2.value)

    var res = numero1 * numero2

    divResultado.innerHTML = `O resultado é ${res}`
}