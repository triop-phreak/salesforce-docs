---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: ab0d0b35d9c4722a610a01017d33dbd9131244134064fb5e4192adfc6356ceaf
title: Adicionar habilidades do Tableau Studio
collection: tableau
version: current
locale: pt-br
portal_url: https://docs.salesforce.com/tableau/current/pt-br/public/desktop/tableau-studio-skills.md
canonical_url: https://help.tableau.com/current/public/desktop/pt-br/tableau-studio-skills.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 22ce122333e7977c19b73a3607a2cc6e40756f35d536ce9a6bf668fb17c68a4a
description: As habilidades do Tableau Studio são recursos selecionados e fluxos de trabalho de análise reutilizáveis que permitem que o Tableau Agent conclua tarefas especializadas no Tableau Studio
---
[Pular para o conteúdo principal](#main-content)

# Adicionar habilidades do Tableau Studio

As habilidades do Tableau Studio são recursos selecionados e fluxos de trabalho de análise reutilizáveis que permitem que o Tableau Agent conclua tarefas especializadas no Tableau Studio.

Cada habilidade capacita o Tableau Agent a executar uma tarefa específica com mais eficiência — seja revisar uma pasta de trabalho, solucionar problemas em um cálculo corrompido, auditar a qualidade dos dados ou limpar planilhas duplicadas.Basta descrever os objetivos em linguagem simples, e o Tableau Agent detecta e invoca automaticamente a habilidade apropriada diretamente no seu fluxo de trabalho de criação.

O Tableau Studio vem instalado com algumas habilidades integradas.Você pode encontrar e instalar mais habilidades no Tableau Exchange ou criar suas próprias habilidades personalizadas.

## Como funcionam as habilidades

Cada habilidade tem uma lista curta de frases de gatilho.Quando você pergunta algo ao Tableau Agent que corresponda a uma dessas frases, o agente seleciona automaticamente a habilidade correspondente.Não é necessário abrir ou executar a habilidade por conta própria.Além disso, cada habilidade tem seu próprio comando de barra para acesso direto.

Sem uma habilidade, o agente responde à solicitação usando conhecimento geral.Com a habilidade certa instalada, o agente segue um fluxo de trabalho testado e passo a passo para essa tarefa, verifica o próprio trabalho e informa claramente o que conseguiu e o que não conseguiu fazer.

## Que tipos de habilidades estão disponíveis?

As habilidades são agrupadas em sete categorias para que você possa encontrar a certa para o trabalho:

| Categoria | Em que ajudam |
| --- | --- |
| Suporte à análise | Tarefas de análise mais amplas: orientar-se em uma pasta de trabalho herdada, criar análises hipotéticas, escrever passos a passo para apresentadores e explicar painéis para partes interessadas não técnicas. |
| Criar e projetar | Planejamento ou avaliação de um painel: layout, cor, dicas de ferramenta, anotação, crítica de visualização e layouts para celular. |
| Cálculos | Leitura, escrita, refatoração, tradução (por exemplo, de SQL ou DAX), documentação, explicação, depuração e otimização de campos calculados. |
| Qualidade do conteúdo | Verificações de higiene: ortografia, prontidão para localização, adequação do tipo de gráfico, consistência de formatação, legendas e reescritas de dicas de ferramenta. |
| Dados e modelo | Fontes de dados, uniões de colunas, relacionamentos, esquema, extrações e funções geográficas. |
| Publicar e implantar | Preparação de uma pasta de trabalho para entrega: verificações preliminares, prontidão para publicação, desempenho, limpeza e detecção de planilhas duplicadas. |
| Meta (somente para administradores do Tableau) | Habilidades sobre o próprio Studio: primeiros passos, aprendizado das noções básicas do Tableau, dicas de prompt e criação ou avaliação das suas próprias habilidades. |

## Onde encontrar habilidades

As habilidades são divididas em dois tipos principais: habilidades integradas e habilidades personalizadas.

### Habilidades integradas

O Tableau Studio vem instalado com muitas habilidades criadas pelo Tableau para você começar.Estamos adicionando mais habilidades integradas com frequência.

1. Para ver a lista de habilidades integradas, navegue até o Tableau Agent.
2. Na caixa de bate-papo, selecione o comando de barra para ver as habilidades já integradas, juntamente com uma breve descrição do que fazem.
3. Role a lista de habilidades ou digite uma consulta na caixa de pesquisa para encontrar habilidades específicas.

### Habilidades personalizadas

Para estender o Tableau Agent além de seus recursos padrão, você pode criar sua própria habilidade ou encontrar habilidades pré-criadas no Tableau Exchange que atendam ao seu trabalho específico.

No Tableau Exchange, é possível:

- Pesquisar por palavra-chave
- Navegar por categoria
- Filtrar por marca

Por que não instalar tudo?Cada habilidade instalada compete pela atenção do agente quando ele decide como responder.Instalar apenas as habilidades necessárias mantém o agente focado e torna mais provável que a habilidade certa seja acionada.

### Como acessar e usar habilidades

#### Usar uma habilidade integrada

Digite uma solicitação no agente do Studio usando linguagem natural que explique o que você deseja fazer. Por exemplo:

“Sou novo aqui” ou “Por onde começo?” inicia o Concierge de integração.“Ensine-me sobre o Tableau” ou “O que é o cartão Marcas?” inicia o Studio Primer.“Por que o agente não fez isso?” ou “Que habilidade devo usar para…?” inicia o Prompt Coach.

#### Instalar uma habilidade do Tableau Exchange

1. Na caixa de bate-papo do Tableau Agent, acesse Mais ações na barra de ferramentas no canto superior direito e selecione Habilidades.
2. Selecione \+ Adicionar habilidade
    
    A caixa de diálogo Troca de habilidades abre em uma nova janela.
    
    \[inserir captura de tela\]
3. Pesquise o que precisa ou navegue por categoria.
4. Selecione a habilidade para saber mais sobre o que ela faz e ver exemplos de frases de gatilho.
5. Selecione Baixar.

A habilidade é baixada na instância do Tableau Agent e aparece na parte inferior da lista de habilidades, pronta para uso.

#### Criar uma habilidade personalizada

1. Envie um prompt ao Tableau Agent pedindo para “criar uma habilidade” ou selecione /skill-creator.
2. Siga as instruções passo a passo fornecidas pelo Skill Creator.
3. Quando terminar, peça ao Tableau Agent para revisá-la com a habilidade Skill Grader (/skill-grader-studio).

### Executar uma habilidade

Há duas maneiras de iniciar uma habilidade após a instalação:

- **Descreva o que deseja**.Por exemplo, “Verifique a qualidade dos dados nesta fonte de dados”.O Tableau Agent associa a solicitação à habilidade correta.
- **Use um comando de barra**.Algumas habilidades também respondem a um comando de barra, como /datareview.\[TBD: confirm which Skills support slash commands and where users can see the list\]

## Dicas para obter a habilidade certa

- Seja específico sobre a tarefa: “revisar esta pasta de trabalho antes de publicar” funciona melhor do que “verificar isso”.
- Abra a pasta de trabalho em que deseja trabalhar antes de perguntar, para que o Tableau Agent possa lê-la.
- Se a habilidade errada ou nenhuma for executada, pergunte ao Prompt Coach: “Ajude-me a formular isso”.Ele fornecerá uma linha para colar que usa o gatilho exato da habilidade.
- As habilidades informam quando não conseguem realizar parte de uma tarefa e o que fizeram em vez disso.Leia o resumo ao final de cada resposta.

### Consulte também

Guia do desenvolvedor do Tableau Studio \[TBD: link\]

Habilidades no Tableau Exchange \[TBD: link\]