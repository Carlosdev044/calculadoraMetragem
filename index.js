let caixoteIndex = 1;

// Função única, não duplicada!
function inteiroParaMetro(valorInput) {
  valorInput = valorInput.replace(/\D/g, "");
  if (valorInput.length === 0) return 0;
  if (valorInput.length === 1) return parseFloat("0.0" + valorInput);
  if (valorInput.length === 2) return parseFloat("0." + valorInput);
  let metros = valorInput.slice(0, -2);
  let centimetros = valorInput.slice(-2);
  return parseFloat(metros + "." + centimetros);
}

function metrosCentimetros(valor) {
  const metros = Math.floor(valor);
  const centimetros = Math.round((valor - metros) * 100);
  return `${metros}m ${centimetros}cm`;
}

function criarCaixoteBox(index) {
  return `
    <div class="caixote-box" style="position: relative;">
      <button type="button" class="remover" title="Remover caixote" onclick="removerCaixote(this)">×</button>
      <h2>Caixote ${index}</h2>
      <label>Altura (ex: 300 para 3,00m): <input type="text" class="altura" /></label>
      <label>Comprimento (ex: 230 para 2,30m): <input type="text" class="comprimento" /></label>
    </div>
  `;
}
function removerCaixote(btn) {
  btn.parentElement.remove();
}

function adicionarCaixote() {
  caixoteIndex++;
  document
    .getElementById("caixotes-list")
    .insertAdjacentHTML("beforeend", criarCaixoteBox(caixoteIndex));
}

function calcularTodos() {
  const caixoteBoxes = document.querySelectorAll(".caixote-box");
  const valor = parseFloat(
    document.getElementById("valorMetragem").value.replace(",", ".")
  );
  let areaTotal = 0;
  let resultadoHtml = "";
  caixoteBoxes.forEach((caixote, index) => {
    const altura = inteiroParaMetro(caixote.querySelector(".altura").value);
    const comprimento = inteiroParaMetro(
      caixote.querySelector(".comprimento").value
    );
    if (altura > 0 && comprimento > 0) {
      const area = altura * comprimento;
      resultadoHtml += `
        <strong>Caixote ${index + 1}:</strong> ${metrosCentimetros(
        altura
      )} x ${metrosCentimetros(comprimento)}
        <br>Área: ${area.toFixed(2).replace(".", ",")} m²<br><br>
      `;
      areaTotal += area;
    }
  });
  const total = areaTotal * valor;
  resultadoHtml += `<strong>Área Total:</strong> ${areaTotal
    .toFixed(2)
    .replace(".", ",")} m²<br>`;
  resultadoHtml += `<strong>Valor Final:</strong> R$ ${total
    .toFixed(2)
    .replace(".", ",")}`;
  document.getElementById("resultado").innerHTML = resultadoHtml;
}

// Inicializa com um caixote ao carregar
document.getElementById("caixotes-list").innerHTML =
  criarCaixoteBox(caixoteIndex);
document.getElementById("adicionarCaixote").onclick = adicionarCaixote;
document.getElementById("calcularTodos").onclick = calcularTodos;

// Bloqueia tudo exceto números nos campos de caixote
document
  .getElementById("caixotes-container")
  .addEventListener("input", function (e) {
    if (
      e.target.classList.contains("altura") ||
      e.target.classList.contains("comprimento")
    ) {
      e.target.value = e.target.value.replace(/\D/g, "");
    }
  });
