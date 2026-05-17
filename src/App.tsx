import { useState } from "react";
import "./App.css";

function App() {
  const [pregunta, setPregunta] = useState("");
  const [respuestaBloomberg, setRespuestaBloomberg] = useState("");
  const [resultado, setResultado] = useState("");

  const buscarBloomberg = () => {
    const texto = pregunta.toLowerCase();

    if (texto.includes("monedas") || texto.includes("cruzadas") || texto.includes("fx")) {
      setRespuestaBloomberg(
        "Para encontrar la matriz de monedas cruzadas en Bloomberg: 1) Abre Bloomberg Terminal. 2) Escribe FXC <GO>. 3) Selecciona las monedas que quieres comparar. 4) Para un par específico como dólar-peso colombiano, escribe USDCOP Curncy <GO>."
      );
    } else if (texto.includes("forward") || texto.includes("fwd")) {
      setRespuestaBloomberg(
        "Para buscar forwards en Bloomberg: 1) Escribe el par de monedas, por ejemplo USDCOP Curncy <GO>. 2) Busca la sección de forwards o curvas. 3) Compara plazos como 1M, 3M, 6M y 12M."
      );
    } else {
      setRespuestaBloomberg(
        "La app recomienda identificar primero el activo, escribir el ticker o palabra clave en Bloomberg y usar <GO>. Si no conoces el comando, puedes buscar por palabra clave o usar HELP."
      );
    }
  };

  const recomendarCobertura = () => {
    setResultado(
      "Para AgroAndes S.A., la app identifica dos riesgos principales: el precio internacional del café y la tasa USD/COP. La estrategia recomendada es usar un forward USD/COP para cubrir aproximadamente el 70% de los ingresos esperados en dólares y un collar de opciones sobre café para protegerse ante caídas del precio, reduciendo el costo de la prima. Esta combinación protege el flujo de caja sin eliminar totalmente la flexibilidad financiera."
    );
  };

  return (
    <div className="app">
      <header className="hero">
        <h1>HedgeMind Fintech</h1>
        <p>IA para Bloomberg y estrategias de cobertura empresarial</p>
      </header>

      <section className="cards">
        <div className="card">
          <h2>Bloomberg Assistant</h2>
          <p>Convierte preguntas en lenguaje natural en rutas y comandos de Bloomberg.</p>
        </div>

        <div className="card">
          <h2>Hedge Advisor</h2>
          <p>Identifica riesgos y recomienda forwards, futuros, opciones o combinaciones.</p>
        </div>

        <div className="card">
          <h2>Criterio financiero</h2>
          <p>Decide según caja, liquidez, tamaño de empresa, transparencia y riesgo.</p>
        </div>
      </section>

      <section className="section">
        <h2>Buscar en Bloomberg</h2>
        <textarea
          placeholder="Ejemplo: ¿Cómo encuentro la matriz de monedas cruzadas en Bloomberg?"
          value={pregunta}
          onChange={(e) => setPregunta(e.target.value)}
        />
        <button onClick={buscarBloomberg}>Generar guía</button>

        {respuestaBloomberg && (
          <div className="resultado">
            <h3>Respuesta de la app</h3>
            <p>{respuestaBloomberg}</p>
          </div>
        )}
      </section>

      <section className="section">
        <h2>Simulación de cobertura: AgroAndes S.A.</h2>

        <div className="info">
          <p><strong>Empresa:</strong> AgroAndes S.A.</p>
          <p><strong>Industria:</strong> Exportadora de café</p>
          <p><strong>Volumen:</strong> 50.000 sacos trimestrales</p>
          <p><strong>Riesgos:</strong> precio del café y USD/COP</p>
        </div>

        <button onClick={recomendarCobertura}>Recomendar estrategia</button>

        {resultado && (
          <div className="resultado">
            <h3>Estrategia recomendada</h3>
            <p>{resultado}</p>
          </div>
        )}
      </section>
    </div>
  );
}

export default App;
