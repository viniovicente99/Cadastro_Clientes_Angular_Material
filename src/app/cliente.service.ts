import { Injectable } from '@angular/core'; //Injectable: Marca a classe ClienteService como um serviço que pode ser injetado em outras partes do código. O Angular usa a injeção de dependência para fornecer instâncias desse serviço onde necessário.
import { Cliente } from './cadastro/cliente'; //Cliente: Está sendo importado de um outro arquivo que contém a definição da classe Cliente. Essa classe deve ter os atributos como nome, idade, cpf, etc.
/*A IDEIA DESSE CARA É COLOCAR TODA A LÓGICA AQUI E CHAMAR LÁ NO OUTRO ARQUIVO,
POR EXEMPLO O SALVAR VAI REMOVER A FUNÇÃO QUE FOI CRIADA ANTERIORMENTE PRA SUBSTITUIR PARA A LÓGICA
FICAR CONCENTRADA TODA AQUI*/
@Injectable({
  providedIn: 'root' //A opção providedIn: 'root' garante que o Angular crie uma única instância desse serviço e a forneça para toda a aplicação (isto é, o serviço é global).
})
export class ClienteService {

  static REPO_CLIENTES = "_CLIENTES" /*static significa que pode ser acessado de qualquer lugar do service, e esse REPO_CLIENTES é uma
  variável que vai ser usada la no browser*/

  constructor() { }

  salvar(cliente: Cliente){ //cliente é o nome do parâmetro, Cliente é o tipo (aquele objeto que tem no cliente.ts)
    const storage = this.obterStorage();
    storage.push(cliente);

    localStorage.setItem(ClienteService.REPO_CLIENTES, JSON.stringify(storage)); /*localStorage.setItem adiciona um item para o localStorage
sua estrutura é a seguinte: localStorage.setItem nome da key, e o valor a ser armazenado localStorage.setItem(key, valor)
Então REPO_CLIENTES é o nome da key do localStorage e storage está sendo convertido de ARRAY para uma string JSON.*/
  }

  atualizar(cliente: Cliente){
    const storage = this.obterStorage();
    storage.forEach(c =>{       //o forEach serve para percorrer a lista de todo o array um por um
      if(c.id === cliente.id){
        Object.assign(c, cliente)                         //não precisa importar o Object, ele já é global
      }                     //assign: o c vai ter o valor de cliente ao atualizar
    })
    localStorage.setItem(ClienteService.REPO_CLIENTES, JSON.stringify(storage));     /*toda alteração que tiver no storage tem que colocar
isso*/
  }

  deletar(cliente: Cliente){
    const storage = this.obterStorage();

    const novaLista = storage.filter(c => c.id !== cliente.id) /*basicamente está falando para listar todos os elementos da lista menos
o que foi clicado em deletar */

    localStorage.setItem(ClienteService.REPO_CLIENTES, JSON.stringify(novaLista));
  }

  pesquisarClientes(nomeBusca: string) : Cliente[] {

    const clientes = this.obterStorage();

    if(!nomeBusca){ //se nome (que é o que vai ser usado apra buscar não for preenchido, serão retornados todos os clientes)
      return clientes;
    }

    return clientes.filter(cliente => cliente.nome?.indexOf(nomeBusca) !== -1) //aqui só preencher o indexOf direto, ai ele aparece o ? sozinho

  }

  buscarClientePorID(id: string) : Cliente | undefined { /*implementado na lógica de edição. Ao buscar um cliente, ele deve achar o id
  se não achar, tenho que colocar obrigatoriamente para retornar undefined ali*/
    const clientes = this.obterStorage(); 
    return clientes.find(cliente => cliente.id === id) //o filter serve para retornar mais de um, o find é para achar aquele exato
  }

  private obterStorage(): Cliente[] {  /*essa função vai retornar o array de clientes salvos no localStorage do browser. obterStorage é do tipo
  Cliente que Cliente é um array.*/
    const repositorioClientes = localStorage.getItem(ClienteService.REPO_CLIENTES); /* Isso está pegando aquela variável REPO_CLIENTES
  e falando que é = a essa variavel repositorioClientes, a partir disso vai ser criado um if else para criar esse repositório pela pri
  meira vez quando for criar um cliente e se ja tiver sido criado não criar novamente.*/
    if(repositorioClientes){
      const clientes: Cliente[] = JSON.parse(repositorioClientes); /* ESSE CARA ESTA FALANDO TIPO SE JA TIVER ALGO DENTRO DO
repositorioClientes, CONVERTE ELE PARA JSON E RETORNA ESSES DADOS.
está sendo criada uma variável chamada clientes que é do tipo
Cliente[] que é um array, e tem que ser dessa forma para converter esse repositorioCliente (que foi declarado acima que é os dados
dos clientes que serão armazenados no localStorage) para JSON. Isso porque para salvar no local storage precisa ser
como string e para obter de volta esses dados tem que transformar novamente em array*/
      return clientes;
    }
/*
Não precisa de um else porque o código já segue a lógica de maneira clara, onde se os dados existirem, eles são retornados, e caso
contrário, é inicializado um novo array vazio e salvo no localStorage. Isso é suficiente para garantir o comportamento correto. Mas
poderia ter um else ali. */
      const clientes: Cliente[] = []; /* LEMBRAR QUE TEM QUE INICIALIZAR ELE COMO STRING VAZIO, é aquela coisa padrão do typescript de sempre
declarar um valor
aqui vai ser para criar o repositorio local storage caso for o primeiro cadastro, e para o localstorage
do Browser, precisa converter esse json em string.*/
      localStorage.setItem(ClienteService.REPO_CLIENTES, JSON.stringify(clientes));
      return clientes;
  }
}
