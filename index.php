<!DOCTYPE html>
<html lang="pt-br">

<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>Calculadora de Metragem</title>
    <link rel="stylesheet" href="style.css">
</head>

<body>
    <div id="caixotes-container">
        <div id="caixotes-list">
            <!-- Caixotes dinâmicos serão inseridos aqui -->
        </div>
        <label>Valor da metragem (R$): <input type="number" step="0.01" id="valorMetragem" value="0.00"></label>
        <button type="button" id="adicionarCaixote">Adicionar outro caixote</button>
        <button type="button" id="calcularTodos">Calcular Soma</button>
        <div id="resultado"></div>
    </div>
    <script src="index.js"></script>
</body>

</html>