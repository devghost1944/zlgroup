 function toggleMenu() {
  document.getElementById("menu").classList.toggle("active");
}

document.getElementById("contacto").addEventListener("submit", function(e) {
  e.preventDefault();

  const nome = document.getElementById("nome").value;
  const email = document.getElementById("email").value;
  const telefone = document.getElementById("telefone").value;
  const assunto = document.getElementById("assunto").value;
  const mensagem = document.getElementById("mensagem").value;

  const mailto = `
mailto:zlbusinessventures@hotmail.com
?subject=${assunto}
&body=Nome: ${nome}%0D%0AEmail: ${email}%0D%0ATelefone: ${telefone}%0D%0A%0D%0AMensagem:%0D%0A${mensagem}
`;

  window.location.href = mailto;
});
