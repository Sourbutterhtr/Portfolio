<script>
        function calcular() {
            let num1 = parseFloat(document.getElementById("num1").value);
            let num2 = parseFloat(document.getElementById("num2").value);
            let op = document.getElementById("op").value;

            if (isNaN(num1) || isNaN(num2)) {
                document.getElementById("resultado").innerText = "Ingresa ambos números.";
                return;
            }

            let resultado;

            switch (op) {
                case "+":
                    resultado = num1 + num2;
                    break;
                case "-":
                    resultado = num1 - num2;
                    break;
                case "*":
                    resultado = num1 * num2;
                    break;
                case "/":
                    resultado = num2 !== 0 ? num1 / num2 : "Error: división entre 0";
                    break;
            }

            document.getElementById("resultado").innerText = "Resultado: " + resultado;
        }
    </script>