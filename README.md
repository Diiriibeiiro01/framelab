<h1 align="center">🖥️ FrameLab</h1>

O FrameLab é uma aplicação web para quem quer avaliar o desempenho de um PC antes de trocar peças ou contratar manutenção. O projeto reúne **estimativas de FPS por jogo**, **comparação de configurações** e **orçamentos de serviços** com valores de referência de Brasília, DF.

<p align="center"><strong><a href="https://diiriibeiiro01.github.io/framelab/">🚀 Abrir o FrameLab</a></strong> &nbsp; · &nbsp; <a href="versoes/">Histórico de versões</a></p>

| 🎮 Jogos e FPS | ⚙️ Upgrades | 🛠️ Manutenção |
| :---: | :---: | :---: |
| [<img src="./guia-fps.webp" width="180" alt="PC exibindo um jogo de corrida">](./guia-fps.webp?raw=true) | [<img src="./guia-upgrade.webp" width="180" alt="Placa de vídeo e processador em uma bancada">](./guia-upgrade.webp?raw=true) | [<img src="./guia-servicos.webp" width="180" alt="Limpeza de um gabinete aberto com pincel">](./guia-servicos.webp?raw=true) |

<br>

## 🧰 Funcionalidades

| Área | Recursos |
| --- | --- |
| **Jogos e FPS** | Estimativa por processador, placa de vídeo, memória e qualidade gráfica, com comparação entre 1080p, 1440p e 2160p. |
| **Upgrades** | Comparação do FPS antes e depois da troca de CPU ou GPU, incluindo a diferença percentual e a relação com a taxa de atualização do monitor. |
| **Aplicativos** | Catálogo pesquisável de programas e comparação de tempos de execução informados para uma mesma tarefa. |
| **Orçamento** | Seleção de serviços de manutenção e cálculo do total a partir dos preços de referência. |
| **Guias e links** | Guias ilustrados de hardware, páginas oficiais de download e atalhos pessoais salvos no navegador. |
| **Contato** | Composição de uma mensagem com prévia e opção de download em texto. |

A interface se adapta a telas de computador e celular. O painel de **acessibilidade** reúne alto contraste, ampliação e espaçamento do texto, destaque de foco, redução de movimento e leitura da aba atual.

<br>

## 📊 Modelo de estimativa

Cada jogo possui valores de referência para CPU e GPU. O simulador pondera esses valores pelas peças selecionadas, aplica os fatores de resolução e qualidade ao limite da GPU e escolhe o menor dos dois limites. Após o ajuste de memória, a interface exibe uma faixa de 12% abaixo e acima do valor central. Os resultados representam uma simulação baseada nas tabelas do projeto.

> **Exemplo de cálculo**
>
> Para **Valorant em 1080p**, na qualidade média, com **Core i5-12400F, RTX 3080 e 32 GB de RAM**, o modelo calcula limites de 235 FPS para a CPU e 480 FPS para a GPU. A CPU determina o valor central de **235 FPS**, e a faixa exibida vai de **207 a 263 FPS**.

<br>

## 💻 Execução e dados locais

O projeto utiliza **HTML, CSS e JavaScript** e é publicado no GitHub Pages. Para execução local, basta abrir `index.html` na raiz do repositório. A aplicação roda diretamente no navegador, sem instalação de pacotes ou etapa de compilação.

O **login é demonstrativo**. O formulário valida os campos no navegador e grava em `sessionStorage` apenas um marcador de sessão. O e-mail e a senha ficam fora do armazenamento. As preferências visuais e os links pessoais usam `localStorage` e podem ser apagados no painel **Privacidade e cookies**.

<br>

## 🗂️ Organização do código

| Arquivos | Responsabilidade |
| --- | --- |
| [index.html](index.html) e [login.js](login.js) | Tela de entrada, sessão demonstrativa e apresentação do projeto. |
| [app.html](app.html) e [interface.js](interface.js) | Estrutura das ferramentas, navegação por abas, acessibilidade e comparação de tempos em aplicativos. |
| [style.css](style.css) e [design.css](design.css) | Componentes, temas, tipografia e adaptação do layout ao tamanho da tela. |
| [app.js](app.js) | Tabelas de hardware e serviços, cálculo de FPS, comparação de upgrades e orçamento. |
| [guides.js](guides.js) e [contact-search.js](contact-search.js) | Carrossel de guias, links pessoais, busca de aplicativos e prévia de contato. |
| [privacy.js](privacy.js) e [secret.js](secret.js) | Preferências de privacidade e ativação do modo secreto. |

<br>

## 🕒 Evolução do projeto

As **treze versões anteriores** estão preservadas na pasta [versoes](versoes/). Cada uma contém seu próprio `index.html`.

| Versões | Principais mudanças |
| --- | --- |
| [01](versoes/01-primeira-versao/) · [02](versoes/02-comparacao-resolucoes/) · [03](versoes/03-upgrades/) | Calculadora de FPS e orçamento iniciais, comparação entre resoluções e simulação de upgrades. |
| [04](versoes/04-abas-e-temas/) · [05](versoes/05-acessibilidade/) · [06](versoes/06-guias-e-links/) | Navegação por abas, temas, painel de acessibilidade, guias e catálogo de links. |
| [07](versoes/07-paleta-e-cursor/) · [08](versoes/08-privacidade/) | Personalização da interface e controles de privacidade. |
| [09](versoes/09-modo-secreto/) · [10](versoes/10-tema-terminal/) · [11](versoes/11-animacao-terminal/) · [12](versoes/12-terminal-tela-inteira/) | Introdução do modo secreto e evolução do terminal até a animação em tela cheia. |
| [13](versoes/13-home-e-login/) | Introdução da aba Início e do login demonstrativo. |
| [Atual](https://diiriibeiiro01.github.io/framelab/) | Login como primeira tela, apresentação do projeto, pesquisa de aplicativos, formulário de contato e revisão visual das ferramentas. |

---

**Mateus Vinicius Ribeiro Leite**  
Engenharia de Software · CEUB
