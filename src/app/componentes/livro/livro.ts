import { Component } from '@angular/core';

@Component({
  selector: 'app-livro',
  imports: [],
  templateUrl: './livro.html',
  styleUrl: './livro.css',
})
export class Livro {
  livro = {
    titulo: "O Médico e o Monstro",
    autoria: "Robert Louis",
    imagem: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTngy_b_Jg_RMBhGtWpVWw5Pa7lNHTFuDkL0g&s"
  }
}
