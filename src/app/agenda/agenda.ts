import { Component, OnInit } from '@angular/core';
import { FormsModule } from '@angular/forms';

interface Contato {
  nome: string;
  telefone: string;
  email: string;
  editando?: boolean;
  backup?: {
    nome: string;
    telefone: string;
    email: string;
  };
}

@Component({
  selector: 'app-agenda',
  imports: [FormsModule],
  templateUrl: './agenda.html',
  styleUrl: './agenda.css'
})
export class AgendaContatos implements OnInit {
  nome = '';
  telefone = '';
  email = '';

  tentouEnviar = false;

  contatos: Contato[] = [];

  ngOnInit() {
    const dadosSalvos = localStorage.getItem('contatos');

    if (dadosSalvos) {
      this.contatos = JSON.parse(dadosSalvos);
    }
  }

  inserirContato() {
    this.tentouEnviar = true;

    if (!this.formularioValido()) {
      alert('Preencha todos os campos corretamente!');
      return;
    }

    this.contatos.push({
      nome: this.nome.trim(),
      telefone: this.telefone.trim(),
      email: this.email.trim()
    });

    this.salvarNoStorage();
    this.limparFormulario();
  }

  excluirContato(index: number) {
    const confirmar = confirm('Deseja realmente excluir este contato?');

    if (confirmar) {
      this.contatos.splice(index, 1);
      this.salvarNoStorage();
    }
  }

  editarContato(contato: Contato) {
    contato.backup = {
      nome: contato.nome,
      telefone: contato.telefone,
      email: contato.email
    };

    contato.editando = true;
  }

  salvarEdicao(contato: Contato) {
    if (
      !contato.nome.trim() ||
      !contato.telefone.trim() ||
      !this.emailValido(contato.email)
    ) {
      alert('Preencha todos os campos da edição corretamente!');
      return;
    }

    contato.editando = false;
    contato.backup = undefined;

    this.salvarNoStorage();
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

  aplicarMascaraTelefone() {
    let valor = this.telefone.replace(/\D/g, '');

    if (valor.length > 11) {
      valor = valor.substring(0, 11);
    }

    if (valor.length <= 10) {
      this.telefone = valor.replace(
        /(\d{0,2})(\d{0,4})(\d{0,4})/,
        (_match, ddd, parte1, parte2) => {
          let resultado = '';

          if (ddd) resultado += `(${ddd}`;
          if (ddd.length === 2) resultado += ') ';
          if (parte1) resultado += parte1;
          if (parte2) resultado += `-${parte2}`;

          return resultado;
        }
      );
    } else {
      this.telefone = valor.replace(
        /(\d{0,2})(\d{0,5})(\d{0,4})/,
        (_match, ddd, parte1, parte2) => {
          let resultado = '';

          if (ddd) resultado += `(${ddd}`;
          if (ddd.length === 2) resultado += ') ';
          if (parte1) resultado += parte1;
          if (parte2) resultado += `-${parte2}`;

          return resultado;
        }
      );
    }
  }

  aplicarMascaraTelefoneEdicao(contato: Contato) {
    let valor = contato.telefone.replace(/\D/g, '');

    if (valor.length > 11) {
      valor = valor.substring(0, 11);
    }

    if (valor.length <= 10) {
      contato.telefone = valor.replace(
        /(\d{0,2})(\d{0,4})(\d{0,4})/,
        (_match, ddd, parte1, parte2) => {
          let resultado = '';

          if (ddd) resultado += `(${ddd}`;
          if (ddd.length === 2) resultado += ') ';
          if (parte1) resultado += parte1;
          if (parte2) resultado += `-${parte2}`;

          return resultado;
        }
      );
    } else {
      contato.telefone = valor.replace(
        /(\d{0,2})(\d{0,5})(\d{0,4})/,
        (_match, ddd, parte1, parte2) => {
          let resultado = '';

          if (ddd) resultado += `(${ddd}`;
          if (ddd.length === 2) resultado += ') ';
          if (parte1) resultado += parte1;
          if (parte2) resultado += `-${parte2}`;

          return resultado;
        }
      );
    }
  }

  formularioValido() {
    return (
      this.nome.trim().length >= 3 &&
      this.telefone.trim().length >= 14 &&
      this.emailValido(this.email)
    );
  }

  emailValido(email: string) {
    return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
  }

  campoNomeInvalido() {
    return this.tentouEnviar && this.nome.trim().length < 3;
  }

  campoTelefoneInvalido() {
    return this.tentouEnviar && this.telefone.trim().length < 14;
  }

  campoEmailInvalido() {
    return this.tentouEnviar && !this.emailValido(this.email);
  }

  salvarNoStorage() {
    localStorage.setItem('contatos', JSON.stringify(this.contatos));
  }

  limparFormulario() {
    this.nome = '';
    this.telefone = '';
    this.email = '';
    this.tentouEnviar = false;
  }
}