/******************************
* Objetivo: Manipular dados em ARRAY e JSON
* Data : 05/03/2026
* Autor: João
* Versão: 1.0
 */

/*

    [] -> representa um objeto do tipo ARRAY
    {} -> representa um objeto do tipo JSON

    Array -> é um espaço na memória para armazenar dados sem a necessidade de criar outros objetos
        Ex: 
            let nome = 'José'
            let nome2 = 'Maria'
            let nome3 = 'João'

                indices    0        1        2
            let nomes = ['José', 'Maria', 'João']

    JSON -> É um espaço na memória para armazenar dados com CHAVE e VALOR
        Ex: 
            let nome = 'José'
            let telefone = '123456789'
            let email = 'jose@gmail.com'


                           Atributo
                           Chave    Valor    Chave       Valor       Chave     Valor
            let cliente = {"nome": "José", "telefone": "123456789", "email": "jose@gmail.com"}

*/

//Criando Objetos do tipo Array
const listaDeAlunos   = ['José', 'Maria', 'Luiz', 'Antônio', 'Carlos Violeiro']
const listaDeClientes = []
const listaDeFornecedores = []

const exibirDados = function(){
    //Exibe o objeto Array com seu conteúdo
    console.log(listaDeAlunos)

    //Exibindo o tipo de dados de um indice
    console.log(typeof(listaDeAlunos[2]))

    //Exibe o obejeto Array em formado de tabela, mostrando índice e conteúdo
    console.table(listaDeAlunos)

    console.log(listaDeAlunos[3])
    console.log(listaDeAlunos[0])

    //Terminando os dados de forma individual pelo indice 
    console.log(`O nome do aluno é: ${listaDeAlunos[0]}`)
    console.log(`O nome do aluno é: ${listaDeAlunos[1]}`)
    console.log(`O nome do aluno é: ${listaDeAlunos[2]}`)
    console.log(`O nome do aluno é: ${listaDeAlunos[3]}`)
    console.log(`O nome do aluno é: ${listaDeAlunos[4]}`)

    //Usando o While
    console.log('**********EXEMPLO COM WHILE****************')

    let cont = 0
    while(cont<listaDeAlunos.length){
        console.log(`O nome do aluno é: ${listaDeAlunos[cont]}`)
        cont +=1
    }
        //Usando o FOR
        console.log('******EXEMPLO COM FOR******************')
        for(let contador =0; contador <5; contador++){
            console.log(`O nome do aluno é: ${listaDeAlunos[contador]}`)
        }
        //Usando o FOR EACH
        console.log('********EXEMPLO COM FOR EACH*************')
        listaDeAlunos.forEach(function(aluno){
            console.log(`O nome do aluno é: ${aluno}`)
        })
    
        //Usando o FOR OF
        console.log('*******EXEMPLO COM FOR OFF************')
        for (aluno of listaDeAlunos){
            console.log(`O nome do aluno é: ${aluno}`)
        }
        //Usando o FOR IN
        console.log('*********EXEMPLO COM FOR IN********')
        for (item in listaDeAlunos){
            console.log(`O nome do aluno é: ${listaDeAlunos[item]}`)
        }
        //retorna a quantidade de itens em um array
        console.log(listaDeAlunos.length)
}

const manipularDados = function(){
    //Adicionando elementos de forma manual pelo indice
    listaDeClientes[0] = 'José da Silva'
    listaDeClientes[1] = 'Maria da Silva'
    listaDeClientes[2] = 'Luiz da Silva'
    listaDeClientes[3] = 'Ana da Silva'
    listaDeClientes[5] = 'Beatriz da Silva'

        console.table(listaDeClientes)
        //Push -> permite adicionar novos elementos no array sempre no final da lista
        listaDeFornecedores.push('Antônio')
        listaDeFornecedores.push('Carlos')
        listaDeFornecedores.push('Luiz')
       //Adicionando de forma individual
        listaDeFornecedores.push('Hugo', 'Maria', 'José', 'André')
      
        console.table(listaDeFornecedores)
      
        //Permite adicionar novos elementos no ARRAY, sempre no INICIO
       //Após adicionar, ele irá reorganiza todos os outros itens
        listaDeFornecedores.unshift('Luciano')
        console.table(listaDeFornecedores)
      
        //Permite adicionar um novo elemento em uma determinada posição do ARRAY
                                // splice ( indice, qtdeDeElementos, 'Novo conteúdo')
        listaDeFornecedores.splice(3,0,'Bernardo')
        console.table(listaDeFornecedores)
       
        //Permite remover um determinado conteúdo com base no índice do elemento do ARRAY
                                 //splice(indice, qtde de elementos a ser removido) 
        listaDeFornecedores.splice(6,1)
        console.table(listaDeFornecedores)

        //Permite remover o último elemento do ARRAY
        listaDeFornecedores.pop()
        console.table(listaDeFornecedores)

        //Permite remover o primeiro elemento do ARRAY
        //Após remover, ele irá reorganizar todos os elementos
        listaDeFornecedores.shift()
        console.table(listaDeFornecedores)
}


/*  Testando através do While


function removerItem (nomeAluno){
   
    nomeAluno = 'Maria'
    let cont = 0
    let qtd = listaDeAlunos.length
    while(cont < qtd){
        if(nomeAluno == listaDeAlunos[cont]){
            listaDeAlunos.splice(cont,1)
       
      }
      cont++
    } 
   
}



console.table(listaDeAlunos)
removerItem()
console.table(listaDeAlunos)
//exibirDados()
*/





 //Testando através do ForIn
const removerItem = function(nomeAluno){
 
    
    //IndexOF()  -> Retorna o indice referente ao conteúdo que está sendo pesquisado
    
    listaDeAlunos.splice(listaDeAlunos.indexOf(nomeAluno),1)
    /*
    for(cont in listaDeAlunos){
        if(nomeAluno == listaDeAlunos[cont]){
            listaDeAlunos.splice(cont,1)
        }
    }
*/
}

const verificarItem = function(nomeAluno){
    //verifica se o conteúdo existe dentro do ARRAY e retorna (true/false)
    return listaDeAlunos.includes(nomeAluno)

}


console.log(verificarItem(''))

// console.table(listaDeAlunos)
// removerItem('Maria')
// console.table(listaDeAlunos)
