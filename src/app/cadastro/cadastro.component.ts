/*ng add @angular/flex-layout@15.0.0-beta.42  -> ajuda a organizar os componentes em forma de grid
ng add uuid@11.0.2  -> vai ajudar na lógica de criar um ID para o cliente.*/
import { Component, OnInit, inject } from '@angular/core';
import { FlexLayoutModule } from '@angular/flex-layout'; //importando o flexlayout
import { MatCardModule } from '@angular/material/card';
import { FormsModule } from '@angular/forms';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatInputModule } from '@angular/material/input';
import { MatIconModule } from "@angular/material/icon";
import { MatButtonModule } from "@angular/material/button";
import { MatSnackBar } from "@angular/material/snack-bar";
import { MatSelectChange, MatSelectModule } from '@angular/material/select';
import { CommonModule } from '@angular/common';
import { Cliente } from "./cliente";
import { ClienteService } from "../cliente.service";
import { ActivatedRoute, Router } from '@angular/router';
import { NgxMaskDirective, provideNgxMask } from 'ngx-mask' /*serve para colocar mascara nos campos de cadastro, para instalar:
ng add ngx-mask@19.0.0*/
import { BrasilapiService } from '../brasilapi.service';
import { Estado, Municipio } from '../brasilapi.models';





@Component({
  selector: 'app-cadastro',
  imports: [
    FlexLayoutModule,
    MatCardModule,
    FormsModule,
    MatFormFieldModule,
    MatInputModule,
    MatIconModule,
    MatButtonModule,
    NgxMaskDirective,
    MatSelectModule,
    CommonModule
], providers: [
  provideNgxMask()
],
  templateUrl: './cadastro.component.html',
  styleUrl: './cadastro.component.scss'
})
export class CadastroComponent implements OnInit { /*esse OnInit será usado porque toda vez que eu clico em editar, é inicializada
a página da tela de edição, lembrando que o OnInit é para realizar alguma ação quando a página é inicializada, ele foi implementado
depois, quando foi feita a lógica de edição do cadastro*/

  cliente: Cliente = Cliente.newCliente();
  atualizando: boolean = false; //foi colocado depois, na lógica do ngOnInit de editar
  snack: MatSnackBar = inject(MatSnackBar);
  estados: Estado[] = [];
  municipios: Municipio[] = [];

  constructor(
    private service: ClienteService, //para injetar esse service aqui para poder usar
    private brasilApiService: BrasilapiService, //injetar o service do brasilAPi, verificar também se foi importado acima ^^
    private route: ActivatedRoute,
    private router: Router /*isso é para injetar os dados da rota que foi ativada ao clicar em editar. Route é para navegar
e esse route será para capturar os dados da rota que foi acessada*/
  ){  

  }

  ngOnInit(): void { //tem que ter esse void se não da erro
      this.route.queryParamMap.subscribe( (query: any) =>{ //tem que dar o tipo desse cara, nesse caso any
        const params = query['params'] //pegando os valores dessa params para a const params
        const id = params['id'] /* por que esá sendo aberto esse colchete? Porque o query ali em cima não é tipado, se ela não é tipada
o Angular não vai saber o que ela é, então colocando dessa forma significa basicamente que dentro do query pode ter uma propriedade
chamada params, e ali pode ter o id*/
      if(id){
        let clienteEncontrado = this.service.buscarClientePorID(id);
        if(clienteEncontrado){
          this.atualizando = true;
          this.cliente = clienteEncontrado;
          if(this.cliente.uf){
            const event = { value: this.cliente.uf}
            this.carregarMunicipios(event as MatSelectChange)
          }
        }
        }

            
  })
      this.carregarUfS();
  
      
        /*map é uma estrutura que tem chave e valor, a chave é o "codigo" e o valor é o id de cada
  cliente, subscribe é para subescrever e ele é uma função que recebe a queryParam como parâmetro
  lembrando que query é o que vem depois do ? na url ("codigo" e id do cliente*/
  
  }

  carregarUfS(){
      // observable
      this.brasilApiService.listarUFs().subscribe({
        next: listaEstados => this.estados = listaEstados,
        error: erro => console.log("Ocorreu um erro: ", erro)

      })
    }

    carregarMunicipios( event: MatSelectChange){
      const ufSelecionada = event.value;
      this.brasilApiService.listarMunicipios(ufSelecionada).subscribe({
        next: listaMunicipios => this.municipios = listaMunicipios,
        error: erro => console.log("Ocorreu um erro: ", erro)

      })
    }

  salvar(){
    if(!this.atualizando){
      this.service.salvar(this.cliente);
      this.cliente = Cliente.newCliente();
      this.mostrarMensagem('Salvo com sucesso.');
    } else{
        this.service.atualizar(this.cliente);
        this.router.navigate(['/consulta']);
        this.mostrarMensagem('Aualizado com sucesso.');
     }
    }

    mostrarMensagem(mensagem: string){
      this.snack.open(mensagem, "Ok")
    }


}

