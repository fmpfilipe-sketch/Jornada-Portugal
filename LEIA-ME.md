# O Mateo quer estudar em Portugal

Apresentação interativa da Estudar Portugal. O público vota no telemóvel e os resultados aparecem no ecrã em tempo real. Tem 14 votações: 8 rondas com resposta certa, 4 perguntas de reflexão e a pergunta de abertura, que se repete no fim para comparar o antes e o depois.

## As três páginas

| Endereço | Para quê |
|---|---|
| `/` | Público. Abre pelo QR code. Espanhol por defeito, com botão PT. |
| `/palco` | O ecrã do projetor. Mostra o QR, os votos ao vivo e legendas em espanhol. |
| `/comando` | O teu telemóvel: avançar, recuar, saltar para qualquer diapositivo, ler as notas de cada momento. |

No palco, as teclas são: seta direita, espaço ou Page Down para avançar (os apresentadores sem fios funcionam); seta esquerda para recuar; F para ecrã inteiro; R duas vezes para apagar os votos da pergunta atual.

Num diapositivo de votação, o primeiro "seguinte" fecha a votação e mostra o resultado. O segundo passa ao diapositivo seguinte.

## Publicar no Vercel (cerca de 10 minutos)

1. Cria um repositório no GitHub com o conteúdo desta pasta (ou usa `npx vercel` dentro da pasta).
2. No Vercel: Add New → Project → importa o repositório. Framework: Other. Não é preciso comando de build.
3. No projeto: Storage → Marketplace → Upstash (Redis) → Create e liga-o ao projeto. O Vercel cria sozinho as variáveis `KV_REST_API_URL` e `KV_REST_API_TOKEN`. O plano gratuito chega.
4. Settings → Environment Variables → acrescenta `PRESENTER_KEY` com a chave que quiseres usar no palco e no comando.
5. Deployments → Redeploy, para as variáveis entrarem.

Para entrar como apresentador, abre `/palco`, clica em "Apresentador" (canto superior direito) e escreve a chave. Também podes abrir `/palco?key=A_TUA_CHAVE`: a chave sai logo do endereço.

Se o palco mostrar um aviso vermelho a dizer que falta a base de dados, o passo 3 não ficou feito.

## Vozes

A apresentação pode ser lida em voz alta, em espanhol, com as vozes do próprio browser: um narrador (homem, 25 anos), uma voz para as perguntas e opções (homem, 40 anos) e a voz da Inês (mulher, 27 anos). O narrador lê também as falas do Mateo, da agência e do ChatBot.

- No palco, carrega em «🔇 Voz» (ou tecla V) para ligar. Em «Voces» escolhes a voz de cada papel e ouves um exemplo; a escolha fica guardada nesse computador.
- No telemóvel, cada pessoa liga a voz no botão «🔇 Voz» do topo. Começa desligada.
- O browser não diz a idade nem o género das vozes. A escolha automática usa os nomes das vozes conhecidas e o tom de cada papel. As vozes dependem do computador: o Microsoft Edge no Windows tem vozes naturais em espanhol do México (Jorge, Dalia); no Mac, as vozes instalam-se em Definições do Sistema → Acessibilidade → Conteúdo falado.
- Antes do dia, abre «Voces» no portátil do projetor, escolhe e experimenta as três.

## Ensaiar ou apresentar sem internet

Com Node.js 18 ou mais recente:

```
node server.js
```

O terminal mostra os endereços. Os telemóveis têm de estar na mesma rede Wi-Fi do portátil. A chave local é `1234` (muda com `PRESENTER_KEY=outra node server.js`). Os votos ficam em memória e perdem-se ao fechar o servidor.

## Mudar os textos

Todos os textos, perguntas, respostas certas e notas do apresentador estão em `assets/talk.js`, em português e espanhol. Cada votação tem um `q` (identificador), `options` e, nas perguntas com resposta certa, `correct`. As reflexões têm `reflect: true` e não têm resposta certa. Se mudares o texto de uma pergunta entre ensaios, carrega em "Recomeçar tudo" no comando para apagar os votos antigos.

Antes do dia, apaga os votos dos ensaios: no comando, "Recomeçar tudo".

## Antes de apresentar, confirma

- Os factos legais (SEF extinto em outubro de 2023 e substituído pela AIMA; Apostila de Haia; trabalho de estudantes; meios de subsistência com referência ao salário mínimo) estão certos à data de hoje. Convém confirmar os requisitos do visto junto dos serviços consulares antes da sessão, porque mudam.
- A frase da Inês "Estou a dez minutos de distância" (ronda 8) só faz sentido se o estudante estudar perto de Lisboa. Ajusta se for o caso.
- O nome da agência (Don Garantizado) é inventado de propósito, para não visar nenhuma empresa real.
