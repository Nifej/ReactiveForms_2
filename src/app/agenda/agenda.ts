import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';

interface Contato {
  nome: string;
  telefone: string;
  email: string;
  editando?: boolean;
  backup?: Contato;
}

@Component({
  selector: 'app-agenda',
  imports: [FormsModule],
  templateUrl: './agenda.html',
  styleUrl: './agenda.css'
})
export class AgendaContatos {
  nome = '';
  telefone = '';
  email = '';

  contatos: Contato[] = [];

  inserirContato() {
    if (!this.nome.trim() || !this.telefone.trim() || !this.email.trim()) {
      alert('Preencha todos os campos!');
      return;
    }

    this.contatos.push({
      nome: this.nome,
      telefone: this.telefone,
      email: this.email
    });

    this.nome = '';
    this.telefone = '';
    this.email = '';
  }

  excluirContato(index: number) {
    const confirmar = confirm('Deseja realmente excluir este contato?');

    if (confirmar) {
      this.contatos.splice(index, 1);
    }
  }

  editarContato(contato: Contato) {
    contato.backup = { ...contato };
    contato.editando = true;
  }

  salvarEdicao(contato: Contato) {
    if (!contato.nome.trim() || !contato.telefone.trim() || !contato.email.trim()) {
      alert('Todos os campos são obrigatórios!');
      return;
    }

    contato.editando = false;
    contato.backup = undefined;
  }

  cancelarEdicao(contato: Contato) {
    if (contato.backup) {
      contato.nome = contato.backup.nome;
      contato.telefone = contato.backup.telefone;
      contato.email = contato.backup.email;
    }

    contato.editando = false;
    contato.backup = undefined;
  }
}