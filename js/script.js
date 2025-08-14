function calcularRadio() {
    let radio = parseFloat(document.getElementById("input-radio").value);

    // Validar entrada
    if (isNaN(radio) || radio <= 0) {
        document.getElementById("resultado-radio").innerHTML = "⚠️ Ingresa un número válido";
        return;
    }

    // Calcular área
    let area = Math.PI * Math.pow(radio, 2);

    // Mostrar resultado
    document.getElementById("resultado-radio").innerHTML = `Área: ${area.toFixed(2)} unidades²`;
}

function calcularHipotenusa() {
    let a = parseFloat(document.getElementById("cateto-a").value);
    let b = parseFloat(document.getElementById("cateto-b").value);

    if (isNaN(a) || isNaN(b) || a <= 0 || b <= 0) {
        document.getElementById("resultado-hipotenusa").innerHTML = "⚠️ Ingresa valores válidos";
        return;
    }

    let c = Math.sqrt(Math.pow(a, 2) + Math.pow(b, 2));
    document.getElementById("resultado-hipotenusa").innerHTML = `Hipotenusa: ${c.toFixed(2)}`;
}


function convertirRadianes() {
    let grados = parseFloat(document.getElementById("grados").value);

    if (isNaN(grados)) {
        document.getElementById("resultado-radianes").innerHTML = "⚠️ Ingresa un valor válido";
        return;
    }

    let radianes = grados * (Math.PI / 180);
    document.getElementById("resultado-radianes").innerHTML = `${grados}° = ${radianes.toFixed(4)} rad`;
}


function calcularTrigonometria() {
    let grados = parseFloat(document.getElementById("angulo").value);

    if (isNaN(grados)) {
        document.getElementById("resultado-trig").innerHTML = "⚠️ Ingresa un valor válido";
        return;
    }

    // Convertir a radianes
    let radianes = grados * (Math.PI / 180);

    // Calcular seno y coseno
    let seno = Math.sin(radianes);
    let coseno = Math.cos(radianes);

    document.getElementById("resultado-trig").innerHTML = `
        Ángulo: ${grados}° <br>
        Seno: ${seno.toFixed(4)} <br>
        Coseno: ${coseno.toFixed(4)}
    `;
}

function calcularCaidaLibre() {
    let t = parseFloat(document.getElementById("tiempo").value);
    const g = 9.81; // m/s²

    if (isNaN(t) || t <= 0) {
        document.getElementById("resultado-caida").innerHTML = "⚠️ Ingresa un tiempo válido";
        return;
    }

    let distancia = 0.5 * g * Math.pow(t, 2);
    document.getElementById("resultado-caida").innerHTML = `Distancia recorrida: ${distancia.toFixed(2)} m`;
}

function calcularVolumenEsfera() {
    let r = parseFloat(document.getElementById("radio-esfera").value);

    if (isNaN(r) || r <= 0) {
        document.getElementById("resultado-esfera").innerHTML = "⚠️ Ingresa un radio válido";
        return;
    }

    let volumen = (4 / 3) * Math.PI * Math.pow(r, 3);
    document.getElementById("resultado-esfera").innerHTML = `Volumen: ${volumen.toFixed(2)} unidades³`;
}

function calcularDistanciaPuntos() {
  const x1 = parseFloat(document.getElementById("x1").value);
  const y1 = parseFloat(document.getElementById("y1").value);
  const x2 = parseFloat(document.getElementById("x2").value);
  const y2 = parseFloat(document.getElementById("y2").value);

  if ([x1, y1, x2, y2].some(v => isNaN(v))) {
    document.getElementById("resultado-distancia").innerHTML = "⚠️ Ingresa todos los valores.";
    return;
  }

  const dx = x2 - x1;
  const dy = y2 - y1;
  const d = Math.sqrt(dx*dx + dy*dy);

  document.getElementById("resultado-distancia").innerHTML =
    `Distancia: ${d.toFixed(4)} (Δx = ${dx}, Δy = ${dy})`;
}

function calcularEnergiaCinetica() {
  const masa = parseFloat(document.getElementById("masa").value);
  const velocidad = parseFloat(document.getElementById("velocidad").value);

  if (isNaN(masa) || isNaN(velocidad)) {
    document.getElementById("resultado-energia").innerHTML = "⚠️ Ingresa valores válidos para masa y velocidad.";
    return;
  }

  const energia = 0.5 * masa * Math.pow(velocidad, 2);

  document.getElementById("resultado-energia").innerHTML =
    `Energía cinética: ${energia.toFixed(2)} Joules (J)`;
}

function calcularAreaRectangulo() {
  const lado = parseFloat(document.getElementById("lado-rect").value);
  const diagonal = parseFloat(document.getElementById("diagonal-rect").value);

  if (isNaN(lado) || isNaN(diagonal) || diagonal <= lado) {
    document.getElementById("resultado-rect").innerHTML = "⚠️ Verifica los valores: la diagonal debe ser mayor que el lado.";
    return;
  }

  const otroLado = Math.sqrt(Math.pow(diagonal, 2) - Math.pow(lado, 2));
  const area = lado * otroLado;

  document.getElementById("resultado-rect").innerHTML =
    `El otro lado es: ${otroLado.toFixed(2)}<br>Área del rectángulo: ${area.toFixed(2)} unidades²`;
}

function calcularAreaHeron() {
  const a = parseFloat(document.getElementById("lado1-heron").value);
  const b = parseFloat(document.getElementById("lado2-heron").value);
  const c = parseFloat(document.getElementById("lado3-heron").value);

  if (isNaN(a) || isNaN(b) || isNaN(c) || a <= 0 || b <= 0 || c <= 0) {
    document.getElementById("resultado-heron").innerHTML = "⚠️ Ingresa valores válidos.";
    return;
  }

  if (a + b <= c || a + c <= b || b + c <= a) {
    document.getElementById("resultado-heron").innerHTML = "⚠️ Los lados no forman un triángulo válido.";
    return;
  }

  const s = (a + b + c) / 2;
  const area = Math.sqrt(s * (s - a) * (s - b) * (s - c));

  document.getElementById("resultado-heron").innerHTML =
    `Semiperímetro: ${s.toFixed(2)}<br>Área: ${area.toFixed(2)} unidades²`;
}
