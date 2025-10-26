let nome = document.getElementById('espnome')
let dtnc = document.getElementById('espdt')
let idad = document.getElementById('espid')
let list = document.getElementById('dd')
let dados = []

function naLista(n , d , i , l){     
    let Vac = `${n} - ${d} - ${i}`  /* Feito dessa forma (para os valores já encontrados), pois são 3 valores, e um deles diferente */
    if(l.indexOf(Vac) !== -1 ){       
        return true
    } else{
        return false
    }
}

function enviar(){
    if(String(nome.value.length) == " " || Number(dtnc.value) == '' || Number(idad.value) == ''){
        alert('[ERRO] Digite todos os dados!')
    } else if (!naLista(nome.value , dtnc.value , idad.value , dados)){
        let Ndado = `${nome.value} - ${dtnc.value} - ${idad.value}`
        dados.push(Ndado)
        let vdl = document.createElement('option')
        vdl.innerHTML = ` ${nome.value} `
        vdl.innerHTML += ` ${dtnc.value} `
        vdl.innerHTML += ` ${idad.value} ` 
        list.appendChild(vdl)
        nome.focus()
        
    }
    else{
        alert('Dados já encontrados na lista!')
    }
}

function checar(){
    let res = document.getElementById('r')
    res.innerHTML = ''
    if(dados.length === 0){
        res.innerHTML = 'Não há nenhum dado a ser checado!'
    }
    else{
    res.innerHTML += '<strong> Checamento - </strong> '
    res.innerHTML += `<p> Seu nome é: ${nome.value} </p> `
    res.innerHTML += `<p> Nascimento: ${dtnc.value} </p>`
    res.innerHTML += `<p> você tem ${idad.value} anos </p>`
    nome.value = ''
    dtnc.value = ''
    idad.value = ''
    }
}