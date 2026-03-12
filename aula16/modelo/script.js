function botao() {
    var l1 = document.getElementById ("iniciando")
    var l2 = document.getElementById ("finalizando")
    var l3 = document.getElementById ("passo")
    var res = document.getElementById ("c")

    var n1 = Number(l1.value)
    var n2 = Number(l2.value)
    var n3 = Number(l3.value)

    resultado = ''
        while(n1 <= n2) {
        res.innerHTML += `${n1} `
        n1 += n3
    }
}
1