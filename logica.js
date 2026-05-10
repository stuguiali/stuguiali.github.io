// IDENTIFICADORE
const btnPromedio = document.querySelector("#btn-promedio")

const txtCriterio1 = document.querySelector("#txt-cri1")
const txtCriterio2 = document.querySelector("#txt-cri2")
const txtCriterio3 = document.querySelector("#txt-cri3")

const txtResultado = document.querySelector("#txt-resultado")

document.addEventListener("DOMContentLoaded", () => {

    console.log("Hola People")
    
    // Eventos
    btnPromedio.addEventListener("click", (e)=>{
        e.preventDefault()
        let v1, v2, v3, promedio
        v1 = txtCriterio1.value
        v2 = txtCriterio2.value
        v3 = txtCriterio3.value
        promedio = calcularPromedio(v1, v2, v3)
        txtResultado.innerHTML = promedio
    })
})

function calcularPromedio(n1, n2, n3){
    n1 = parseFloat(n1)
    n2 = parseFloat(n2)
    n3 = parseFloat(n3)
    return (n1 + n2 + n3)/3
}