import { useState } from 'react'
import './index.css'
import logo from './assets/imgone.jpg'
import cronologias from './assets/cronologia.jpg'
import evoluçãoes from './assets/evolução.png'
import combates from './assets/combat.webp'
import lobbys from './assets/sala inicial.jpg'
import inicial from './assets/curva.png'

export default function App() {
  const [contador, setContador] = useState(0)

  return (
    <div className="pagina">

      <header>
        <h1>Site Monster Hunter</h1>

        <nav>
          <a href="#inicio">Início</a>
          <a href="#sobre">Sobre</a>
          <a href="#contato">Contato</a>
        </nav>
      </header>

      <main id="inicio">
        <section className="hero">
          <h2>Bem-vindo ao meu site!</h2>

          <p>
            Meu projeto e Sobre Monster Hunter
          </p>
          <img src={logo} alt="imgone.jpg" />

          <p>Curtidas: {contador}</p>
        </section>

        <section id="sobre" className="sobre">
          <h2>Sobre o projeto</h2>

          <h2>Monster Hunter qualquer cronologia</h2>
          <img src={cronologias} alt="cronologia.jpg" />

          <p>é um jogo de ação e RPG criado pela Capcom em que você assume o papel de um caçador para rastrear, enfrentar ou capturar monstros gigantes em missões de exploração e combate. O primeiro jogo da franquia estreou em 2004 no PlayStation 2, mas a expressão também costuma aparecer para falar dos primeiros passos e da porta de entrada da série.</p>

          <h2>Como funciona o jogo</h2>

          <p>Ciclo de caça e evolução: você aceita missões, se prepara na base, caça monstros, coleta materiais das criaturas e forja armas e armaduras melhores para encarar alvos mais fortes.</p>
          <img src={evoluçãoes} alt="evolução.png" />

          <p>Combate tático e variedade de armas: há diversos tipos de armas (como espadas, arcos e lâminas) com ritmos próprios, exigindo atenção à estamina, posicionamento, afiação ou munição, além da leitura dos movimentos do monstro.</p>
           <img src={combates} alt="combat.webp" />
          <p>Sem barra de vida nos chefões: os monstros não mostram barra de HP na tela, então você percebe que eles estão enfraquecidos por sinais como mancar, mudar de área ou se cansar.</p>
          <p>Solo ou cooperativo: dá para jogar sozinho ou em grupos (geralmente de até quatro jogadores) para dividir a caçada.</p>

          <h2>O início da jornada</h2>
          <img src={lobbys} alt="sala inicial.jpg" />

          <p>a proposta nasceu focada em caçadas desafiadoras e ritmadas em mapas divididos por áreas, estabelecendo a base do gênero de hunting action.</p>

          <h2>Começando na franquia</h2>
          <img src={inicial} alt="curva.png" />

          <p>A curva inicial costuma ensinar o básico com coletas, preparo de suprimentos e monstros menores antes de liberar criaturas grandes e perigosas. Muitos jogadores usam Monster Hunter: World ou Monster Hunter Rise como porta de entrada moderna para entender a dinâmica.</p>

        </section>

        <section id="contato" className="contato">
          <h2>Contato</h2>
          <p>Entre em contato comigo!</p>
        </section>
      </main>

      <footer>
        <p>© 2026 - Meu Site. Todos os direitos reservados kauã.</p>
      </footer>

    </div>
  )
}