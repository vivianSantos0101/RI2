function Endereco(estado, cidade, rua, numero) {
  this.estado = estado;
  this.cidade = cidade;
  this.rua = rua;
  this.numero = numero;

  this.getEndereco = function() {
    return this.rua + ", " + this.numero + ", " + this.cidade + " - " + this.estado;
  };
  this.getEstado = function() { return this.estado; };
  this.getCidade = function() { return this.cidade; };
  this.getRua = function() { return this.rua; };
  this.getNumero = function() { return this.numero; };

  this.setEstado = function(novoEstado) { this.estado = novoEstado; };
  this.setCidade = function(novaCidade) { this.cidade = novaCidade; };
  this.setRua = function(novaRua) { this.rua = novaRua; };
  this.setNumero = function(novoNumero) { this.numero = novoNumero; };

  this.getEstadoMaiusculo = function() { return this.estado.toUpperCase(); };
  this.getEstadoMinusculo = function() { return this.estado.toLowerCase(); };
  this.getCidadeMaiusculo = function() { return this.cidade.toUpperCase(); };
  this.getCidadeMinusculo = function() { return this.cidade.toLowerCase(); };
  this.getRuaMaiusculo = function() { return this.rua.toUpperCase(); };
  this.getRuaMinusculo = function() { return this.rua.toLowerCase(); };
}

function TelefoneCelular(ddd, numero) {
  this.ddd = ddd;
  this.numero = numero;

  this.getTelefone = function() {
    return "(" + this.ddd + ") " + this.numero;
  };
  this.getDDD = function() { return this.ddd; };
  this.getNumero = function() { return this.numero; };

  this.setDDD = function(novoDDD) { this.ddd = novoDDD; };
  this.setNumero = function(novoNumero) { this.numero = novoNumero; };

  this.getDDDMaiusculo = function() { return this.ddd; };
  this.getDDDMinusculo = function() { return this.ddd; };
  this.getNumeroMaiusculo = function() { return this.numero; };
  this.getNumeroMinusculo = function() { return this.numero; };
}

function Cliente(nome, telefoneCelular, email, endereco) {
  this.nome = nome;
  this.telefoneCelular = telefoneCelular;
  this.email = email;
  this.endereco = endereco;

  this.getDescricao = function() {
    return "Informações do Cliente:\n" +
           "Nome: " + this.nome + "\n" +
           "\nTelefone:\n" +
           "DDD: " + this.telefoneCelular.getDDD() + "\n" +
           "Número: " + this.telefoneCelular.getNumero() + "\n" +
           "\nEndereço:\n" +
           "Rua: " + this.endereco.getRua() + "\n" +
           "Número: " + this.endereco.getNumero() + "\n" +
           "Cidade: " + this.endereco.getCidade() + "\n" +
           "Estado: " + this.endereco.getEstado();
  };

  this.getNome = function() { return this.nome; };
  this.getTelefoneCelular = function() { return this.telefoneCelular; };
  this.getEmail = function() { return this.email; };
  this.getEndereco = function() { return this.endereco; };

  this.setNome = function(novoNome) { this.nome = novoNome; };
  this.setTelefoneCelular = function(novoTelefone) { this.telefoneCelular = novoTelefone; };
  this.setEmail = function(novoEmail) { this.email = novoEmail; };
  this.setEndereco = function(novoEndereco) { this.endereco = novoEndereco; };

  this.getNomeMaiusculo = function() { return this.nome.toUpperCase(); };
  this.getNomeMinusculo = function() { return this.nome.toLowerCase(); };
  this.getEmailMaiusculo = function() { return this.email.toUpperCase(); };
  this.getEmailMinusculo = function() { return this.email.toLowerCase(); };
}

function ordenarClientesPorNome(clientesArray) {
  return clientesArray.slice().sort(function(a, b) {
    const nomeA = a.getNome().toLowerCase();
    const nomeB = b.getNome().toLowerCase();

    if (nomeA < nomeB) {
      return -1;
    }
    if (nomeA > nomeB) {
      return 1;
    }
    return 0;
  });
}

console.log("--- testezinho das functions ---");

let telefone1 = new TelefoneCelular('11', '999999999');
let endereco1 = new Endereco('SP', 'São Paulo', 'Av. Paulista', '987');
let cliente1 = new Cliente('Carlos Conrado Heinz', telefone1, 'carlos.conrado@app.com', endereco1);

console.log(cliente1.getDescricao());
console.log("\nNome do Cliente1 em Maiúsculas: " + cliente1.getNomeMaiusculo());
console.log("Email do Cliente1 em Minúsculas: " + cliente1.getEmailMinusculo());
console.log("Estado do Endereço do Cliente1 em Maiúsculas: " + cliente1.getEndereco().getEstadoMaiusculo());

let telefone2 = new TelefoneCelular('21', '888888888');
let endereco2 = new Endereco('RJ', 'Rio de Janeiro', 'Rua da Praia', '100');
let cliente2 = new Cliente('Ana Paula Costa', telefone2, 'ana.paula@app.com', endereco2);

let telefone3 = new TelefoneCelular('31', '777777777');
let endereco3 = new Endereco('MG', 'Belo Horizonte', 'Av. Afonso Pena', '500');
let cliente3 = new Cliente('Bruno Silva Oliveira', telefone3, 'bruno.silva@app.com', endereco3);


let clientes = [cliente1, cliente2, cliente3];

console.log("\n teste nessa bagaça de array");

console.log("\nClientes antes da ordenação:");
clientes.forEach(function(cliente) {
  console.log("- " + cliente.getNome());
});

let clientesOrdenados = ordenarClientesPorNome(clientes);

console.log("\nClientes arrumadinhos por nome:");
clientesOrdenados.forEach(function(cliente) {
  console.log("- " + cliente.getNome());
});

console.log("\nDescrição completa do primeiro cliente ordenado:");
console.log(clientesOrdenados[0].getDescricao());
