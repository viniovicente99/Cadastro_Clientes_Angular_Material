import { Component } from '@angular/core';
import { RouterOutlet, RouterLink } from '@angular/router';
import { MatToolbar, MatToolbarModule } from '@angular/material/toolbar';
import { MatIconModule, MatIcon } from '@angular/material/icon'

/* tem que importar tanto o routeroutlet quanto o routerlink,
o routeroutlet tem q ser configurado no app.routes e o routerlink vai ser
chamado no html com o nome da variavel que foi dado no app.route.
*/

/*para mudar o tema do angular material:
@import'@angular/material/prebuilt-themes/deeppurple-amber.css';
*/


@Component({
  selector: 'app-root',
  imports: [RouterOutlet, RouterLink, MatToolbar, MatIcon],
  templateUrl: './app.component.html',
  styleUrl: './app.component.scss'
})
export class AppComponent {
  title = 'crud-angular-material';
}
