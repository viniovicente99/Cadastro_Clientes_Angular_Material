import { Component, OnInit, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { MatInputModule } from '@angular/material/input';
import { MatCardModule } from '@angular/material/card';
import { FlexLayoutModule } from '@angular/flex-layout';
import { MatIconModule } from '@angular/material/icon';
import { FormsModule } from '@angular/forms';
import { MatTableModule } from '@angular/material/table';
import { MatButton } from "@angular/material/button";
import { ClienteService } from '../cliente.service';
import { Cliente } from '../cadastro/cliente';
import { Router } from '@angular/router';
import { MatSnackBar } from "@angular/material/snack-bar";



@Component({
  selector: 'app-consulta',
  imports: [
    MatInputModule,
    MatCardModule,
    FlexLayoutModule,
    MatIconModule,
    FormsModule,
    MatTableModule,
    MatButton,
    CommonModule,   
    ],
  templateUrl: './consulta.component.html',
  styleUrl: './consulta.component.scss'
})
export class ConsultaComponent implements OnInit{ /*esse implements onInit foi colocado depois onInit e em teoria tem que ser
  adicionado para o onInit funcionar*/

  nomeBusca: string = ''; //esse nome busca vai ser colocado no input para ser carregado
  listaClientes : Cliente[] = [];
  colunasTable: string[] = ["id", "nome", "cpf", "dataNascimento", "email", "acoes"];
  snack: MatSnackBar = inject(MatSnackBar);

  constructor( //Um constructor é um método especial dentro de uma classe.Ele serve para inicializar a classe quando ela é criada.
      private service: ClienteService,
      private router: Router /*Se uma classe é como uma receita, o constructor é a parte que diz:
"Quando você for usar essa receita, aqui estão os ingredientes que você precisa, e o que fazer logo no começo."*/
    ){

    }


  ngOnInit(){  /*ngOnInit: Serve para realizar uma ação quando o site é carregado inicialmente. Para usar precisa importar acima
separado por , do mesmo import do component (EM TEORIA NÃO PRECISA MAIS IMPORTAR ELE MAS NÃO CUSTA COLOCAR). 
Ele deve ficar fora do constructor para não pesar tanto o site e não lagar muito*/
    this.listaClientes = this.service.pesquisarClientes(''); /*o array vazio de listaClientes está sendo igualado a função de retornar os
clientes*/
  }

  pesquisar(){
    this.listaClientes = this.service.pesquisarClientes(this.nomeBusca)
  }

  preparaEditar(id: string){
    this.router.navigate(['/cadastro'], {queryParams: { "id" : id}}) /*ESSA CADASTRO É A ROTA QUE FOI CADASTRADO NO ARQUIVO APP.ROUTES E PRECISA TER O MESMO NOME DE LA
  desse jeito com navigate para a rota que foi cadastrada e com queryparams os parâmetros que serão passados, como foi
  definido para identificar e editar por id esses serão os parâmetros.*/
  }

  preparaDeletar(cliente: Cliente){
    cliente.deletando = true;
  }
  
  deletar(cliente: Cliente){
    this.service.deletar(cliente);
    this.listaClientes = this.service.pesquisarClientes('');
    this.snack.open('Deletado com sucesso.', 'ok')
  }
}
