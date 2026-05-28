async function buscarCEP(){
  const cep = document.getElementById('cep').value;
  const dados = await fetch(`https://viacep.com.br/ws/${cep}/json/`);
  const endereco = await dados.json();
  
  if(endereco.erro){
    alert("CEP não encontrado");
    return;
  }

  document.getElementById('rua').innerHTML =
  "Rua: " + endereco.logradouro;
  document.getElementById('bairro').innerHTML =
  "Bairro: " + endereco.bairro;
  document.getElementById('cidade').innerHTML =
  "Cidade: " + endereco.localidade;
  document.getElementById('estado').innerHTML =
  "Estado: " + endereco.uf;
}