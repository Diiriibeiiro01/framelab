# Como apresentar o FrameLab em cinco minutos

Extraia o ZIP. No VS Code, escolha **Arquivo → Abrir Pasta** e selecione a pasta que contém este roteiro. Abra o site em uma janela anônima para começar pelo login. Deixe o navegador e o editor lado a lado. No editor, use **Ctrl+P** para abrir um arquivo pelo nome e **Ctrl+F** para encontrar uma função.

## 1. Abra o projeto e faça o login · 1 minuto

**Fala sugerida** — “O FrameLab ajuda quem quer saber se uma troca de peça faz sentido para o seu PC. Vou mostrar isso usando o Valorant. O HTML organiza as telas, o CSS define como elas aparecem e o JavaScript responde às ações de quem usa o site.”

Em [index.html](index.html), procure `id="login-form"`. Mostre o campo de e-mail e o atributo `minlength="6"` da senha. Digite uma senha curta para mostrar a validação do navegador. Depois entre com `aluno@exemplo.com` e `teste123`.

Em [login.js](login.js), procure `function syncHome`. O trecho abaixo alterna as duas telas. Quando a sessão está ativa, `signedIn` vale verdadeiro. O atributo `hidden` esconde o login e a apresentação aparece.

```js
login.hidden = signedIn;
home.hidden = !signedIn;
```

**Se perguntarem onde ficam as contas**, explique que o login é demonstrativo. O navegador guarda apenas um marcador em `sessionStorage`. Nenhuma conta é criada e o site não verifica a identidade em um servidor.

## 2. Passe da apresentação para as abas · 45 segundos

Clique em **Abrir ferramentas** e depois em **Jogos e FPS**. Abra [app.html](app.html) e procure `id="tab-fps"`. O botão aponta para a seção de mesmo assunto por meio de `aria-controls="fps"`. Em [interface.js](interface.js), mostre `showTab(id)`. A função percorre os botões, identifica o selecionado e esconde os demais painéis. Por isso a troca de aba acontece sem recarregar a página.

## 3. Faça uma previsão antes de trocar a peça · 2 minutos

Selecione **Core i5-12400F**, **RTX 3080**, **32 GB**, **Valorant**, **1080p** e qualidade **Média**. Em [app.js](app.js), procure `function estimate`, depois `Math.min`.

```js
const calculate = (size, cpu = currentCpu, gpu = currentGpu) => Math.min(
  cpuLimit * processors[cpu],
  gpuLimit * graphics[gpu] * resolutionFactors[size] * qualityFactor
) * ramFactor;
```

Nesse cenário, os fatores das peças, da resolução, da qualidade e da RAM valem 1. A tabela do Valorant dá um limite de 235 FPS para a CPU e 480 para a GPU. A função escolhe o menor dos dois, **235 FPS**. A interface aplica uma margem de 12% para cada lado e exibe **207–263 FPS**. Os números vêm de uma tabela do projeto. São estimativas, não medições feitas na máquina de quem abriu o site.

Agora pergunte **“Se eu trocar só a placa de vídeo por uma RTX 4070 Super, esse número sobe?”** Na aba **Upgrades**, mantenha o processador e escolha essa placa. A previsão continua em **235 FPS**, porque nesse exemplo o limite já vinha do processador. Mostre `showUpgrade` no mesmo arquivo para explicar de onde sai a diferença exibida.

## 4. Mostre uma segunda ferramenta · 45 segundos

Abra **Orçamento** e marque **Limpeza interna + pasta térmica** e **Diagnóstico técnico**. O total previsto é **R$ 170 a R$ 280**. Em [app.js](app.js), procure `function quote`. A função lê as caixas marcadas com `input:checked` e usa `reduce` para somar os mínimos e os máximos. Desmarque um item para o professor ver o total mudar.

## 5. Termine pelo design e pela evolução · 30 segundos

Abra **Acessibilidade** e ative **Alto contraste**. Em [style.css](style.css), procure `.high-contrast`. As cores são definidas por variáveis, então uma classe consegue mudar a aparência de vários elementos. Em [design.css](design.css), procure `@media(max-width:600px)` e estreite a janela. Os campos passam para uma coluna e as abas se reorganizam.

Para encerrar, abra [a primeira versão](versoes/01-primeira-versao/index.html) e compare com a atual. A primeira já tinha a calculadora e o orçamento. As versões seguintes mostram quando entraram o comparador, as abas e os ajustes de acessibilidade.

## Se o professor escolher outra aba

| Recurso | Onde abrir | O que mostrar |
| --- | --- | --- |
| Busca de aplicativos | [contact-search.js](contact-search.js), `filterPrograms` | A busca ignora maiúsculas e acentos e filtra os cartões. |
| Guias | [guides.js](guides.js), `changeSlide` | Os botões alteram a imagem e o texto do carrossel. |
| Links úteis | [guides.js](guides.js), `safeAddress` e `readLinks` | O código verifica o endereço e recupera os atalhos salvos no navegador. |
| Contato | [contact-search.js](contact-search.js), `contact-form` | O formulário prepara uma prévia e permite baixar a mensagem em texto. |
| Modo secreto | [secret.js](secret.js), `unlockSecret` | A sequência CRACK libera uma aba extra e aciona a animação. |
| Privacidade | [privacy.js](privacy.js), `privacy-clear` | O botão de confirmação remove preferências e links guardados pelo projeto. |
