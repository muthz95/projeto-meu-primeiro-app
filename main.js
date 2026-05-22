const formulario = document.getElementById("formulario");

formulario.addEventListener("submit", function (event) {
  event.preventDefault();

  const numero1 = Number(document.getElementById("numero1").value);
  const numero2 = Number(document.getElementById("numero2").value);

  const soma = numero1 + numero2;

  document.getElementById("resultado").innerText = "resultado  " + soma;
});
