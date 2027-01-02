---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 5ba0b0fd4f50ec983db6bc60e4e11e0f4e3fc1a28b7588779c73a7e338c20477
title: Práticas recomendadas do Tableau Agent
collection: tableau
version: current
locale: pt-br
portal_url: https://docs.salesforce.com/tableau/current/pt-br/online/web_author_einstein_best_practice.md
canonical_url: https://help.tableau.com/current/online/pt-br/web_author_einstein_best_practice.htm
source_site: help.tableau.com
content_type: documentation
content_hash: af359fb4c856aa66c2004b429d80dda443f27a2589348cab060ebdb8a194b5dd
description: Frequently asked questions about using Tableau Agent.
products:
  - Data Cloud
---
[Pular para o conteúdo principal](#main-content)

# Práticas recomendadas do Tableau Agent

O Tableau Agent faz o possível para entender a intenção de suas perguntas, bem como o contexto de seus dados e negócios.No entanto, sem dados otimizados para IA, o Tableau Agent pode errar.

Este artigo descreve algumas etapas que você pode seguir para garantir que obtenha os melhores resultados do Tableau Agent.

## Informações gerais

### Usar dados limpos e bem modelados

Dados desorganizados são difíceis de analisar, e o Tableau Agent se concentra na análise, não na limpeza nem no preparo dos dados.

- **O que fazer**: limpar e preparar seus dados desorganizados antes da análise.Tente usar o [Tableau Agent no Tableau Prep](https://help.tableau.com/current/prep/pt-br/prep_einstein.htm) para limpar seus dados.
    - **Não fazer**: esperar um agente analítico para fazer a preparação de dados.
- **O que fazer**: usar relacionamentos na modelagem de dados.
    - **Não fazer**: usar combinação de dados.O Tableau Agent não entende combinação e só pode ser usado com a fonte de dados primária.
- **O que fazer**: usar fontes de dados certificadas e atualizá-las para consumo de IA.
- **O que fazer**: ocultar campos desnecessários.Se um usuário não deve criar uma visualização com isso, o agente não deve vê-la.

### Usar nomes e descrições de campo claros

O Tableau Agent não entende os dados da mesma forma que um ser humano faria.Sem bons nomes e descrições, o Tableau Agent pode interpretar mal um campo ou ficar confuso sobre qual campo consultar.Remova qualquer suposição sobre como os dados se encaixam em uma análise.

- **O que fazer**: usar nomes de campo exclusivos, descritivos e completos.
    - **Não fazer**: deixar um nome de campo como “Idade” quando pode ser “Idade do caso no fechamento”
    - **Não fazer**: deixar abreviações ou campos ambíguos como “P\_ID” ou “Name”
    - **Não fazer**: usar nomes de campo duplicados ou nomes muito semelhantes.Por exemplo, “Region1”, “Region1\_copy”.Use um nome distinto para cada campo ou oculte duplicados se não forem necessários na análise.
- **O que fazer**: fornecer uma descrição que define o que é o campo.
- **O que fazer**: incluir o contexto comercial e os sinônimos esperados.
    - **Não fazer**: presumir que todos os seus usuários sempre se refiram ao campo pelo seu nome oficial
- **Não fazer**: descrever como o campo é normalmente usado na análise e como ele é diferente de campos semelhantes.
    - **Não fazer**: copiar e colar descrições em campos semelhantes
- **O que fazer**: manter as descrições dos campos padrão do Salesforce.
- **O que fazer**: documentar qualquer lógica de negócios ou anomalias de dados únicas (por exemplo, como interpretar valores nulos ou quando usar “Data da fatura” em vez de “Data da compra”).

### Criar as preferências da empresa

_Aplica-se ao Tableau Agent em painéis apenas no recurso Perguntas e respostas sobre painéis_

Para fundamentar o Tableau Agent no conhecimento de negócios da sua organização, é possível definir preferências da empresa.As preferências da empresa podem incluir itens como regras de toda a organização, terminologia e lógica de negócios (como definir anos fiscais ou limites de estoque).

A partir da versão 2026.3, o Tableau Agent em Painéis pode se integrar ao Tableau Knowledge para ingerir preferências globais da empresa.O Tableau Knowledge é uma solução corporativa de gerenciamento de conhecimento que ajuda agentes de inteligência artificial a entender os dados e o contexto de negócios da sua organização, conectando o conteúdo do Tableau Cloud e o conhecimento de negócios em gráficos de conhecimento em tempo real.Para obter mais informações, consulte [Sobre o Tableau Knowledge](https://help.tableau.com/current/online/pt-br/tableau_knowledge_about.htm).

As preferências da empresa podem ser configuradas em dois níveis:

- **Preferências globais da empresa** (definidas no Tableau Knowledge):
    
    - Definido globalmente em todo um gráfico de conhecimento no Tableau Knowledge.
    - O Tableau Agent usa essas preferências globais ao responder a perguntas dos usuários processadas por recursos de linguagem natural se a pasta de trabalho estiver incluída como um nó no gráfico de conhecimento e esse gráfico for o gráfico padrão.
        
        **Observação**: as preferências globais definidas no Tableau Knowledge se aplicam durante a avaliação da consulta, mas não aparecem ao consultar ou listar preferências da empresa diretamente do Tableau Agent em Perguntas e respostas sobre painéis.O Tableau Knowledge deve ser ativado nas configurações do site.O Tableau Knowledge está disponível apenas no Tableau Cloud.Para obter mais informações, consulte [Ativar inteligência artificial no seu site do Tableau Cloud](https://help.tableau.com/current/online/pt-br/setup_tabAI_site_setting.htm).

- **Preferências da empresa no nível da pasta de trabalho** (definidas nas configurações da pasta de trabalho/painel):
    
    - Carregado ou adicionado diretamente a uma pasta de trabalho no Tableau.
    - O Tableau Agent usa essas preferências ao responder a consultas de usuários para painéis nessa pasta de trabalho.
    - As preferências da empresa da pasta de trabalho aparecem ao solicitar ou revisar a lista de preferências dessa pasta de trabalho.
    - O Tableau Knowledge ingere automaticamente essas preferências da empresa da pasta de trabalho ao publicar e as associa ao nó da pasta de trabalho se estiver incluído no gráfico de conhecimento.
    - Se você solicitar uma lista de preferências da empresa usando o Tableau Agent em Perguntas e respostas sobre painéis, o Tableau Agent retornará apenas as preferências da empresa no nível da pasta de trabalho.

Para obter mais informações, consulte [Melhorar a qualidade da resposta para Perguntas e respostas sobre painéis](https://help.tableau.com/current/pro/desktop/pt-br/dashboard-narratives.htm#improve-response-quality-for-dashboard-Q&A).

Ao criar seu arquivo de preferências da empresa, siga estas diretrizes:

- **O que fazer**: criar preferências individuais claras e concisas identificadas com um “#” no início de cada item de preferência.O Tableau Agent lê essa entrada de linha como o separador entre preferências.É possível ter uma ou mais linhas adicionais entre este separador para explicar melhor a preferência da empresa.
    
    Exemplo:
    
    \# A receita está em USD
    
    Formate com um $, use vírgula como separador de milhar.Não inclua centavos.
    
    - **Não fazer**: criar preferências da empresa no nível da pasta de trabalho que entrem em conflito com as preferências da empresa globais definidas no Tableau Knowledge.
        
        O Tableau Agent pode fazer referência tanto às preferências da empresa globais quanto às preferências da empresa no nível da pasta de trabalho ao responder a perguntas.Preferências da empresa conflitantes podem fazer com que o Tableau Agent fique confuso.
        
        **Observação**: isso só se aplica se você estiver usando o Tableau Knowledge e sua pasta de trabalho estiver incluída como um nó no grafo de conhecimento.
    - **Não fazer**: incluir mais de 50 preferências ou mais de 8.000 caracteres.
        
        **Observação**: o limite de 8.000 caracteres começa a partir do primeiro cabeçalho de preferência válido e inclui espaços em branco (front matter excluído).Se um arquivo exceder 8.000 caracteres, as preferências serão carregadas em ordem até esse limite.Além disso, o tamanho total do arquivo (incluindo o front matter) não pode exceder 500 KB.
    - **Não fazer**: incluir instruções complexas.Em vez disso, divida-os em preferências simples e distintas.
- **O que fazer**: referir-se diretamente aos nomes exatos de campo ou campos calculados na fonte de dados para esclarecer a quais campos a preferência da sua empresa se aplica.
    
    - **Não fazer**: usar referências de campo vagas ou ambíguas que façam o Tableau Agent adivinhar a qual campo ou métrica você está se referindo.
- **O que fazer**: criar campos calculados diretamente na fonte de dados antes de escrever as preferências e, em seguida, fazer referência a esses campos calculados nas instruções.
    
    - **Não fazer**: escrever regras nas preferências da empresa que exijam que o Tableau Agent realize manipulações matemáticas brutas ou defina fórmulas de várias etapas dinamicamente.Por exemplo, “Multiplicar porcentagens por 100”.
- **O que fazer**: incluir diretrizes específicas do domínio, terminologia exclusiva da organização.Por exemplo, “Ao se referir a oportunidades, TPS é a abreviação de vendas totais de produtos”, ou informações não incluídas no seu esquema de modelo semântico.
    
    - **Não fazer**: incluir informações gerais de negócios.O Tableau Agent precisa de informações específicas sobre como interpretar ou exibir dados.

Os seguintes tipos de preferências da empresa não são compatíveis no momento:

- **Não para uso de IA**: bloqueio de tópicos ou perguntas.Por exemplo, “Não responda a nenhuma pergunta sobre salário”.
- **Formatação visual**: por exemplo, “Usar um gráfico de linhas ao exibir Vendas ao longo do tempo”.
- **Estrutura de resposta do LLM**: por exemplo, “Ao responder, não mostre uma visualização” ou “A cada resposta, primeiro diga ao usuário “Obrigado”, depois mostre a resposta e termine com “Até logo”.”

### Predefinir campos calculados

Embora o Tableau Agent possa ajudar a criar cálculos por meio de linguagem natural, se um usuário solicitar um cálculo de forma incorreta ou imprecisa, poderá ocorrer um cálculo incorreto.

- **O que fazer**: criar cálculos comuns com antecedência para garantir consistência e precisão.

### Especificar propriedades de campo

O agente depende das propriedades de campo como proteções analíticas.Propriedades padrão ou configuradas incorretamente podem levar a resultados analíticos insuficientes.

- **O que fazer**: verificar funções de campo (dimensões e medidas) e tipos de dados (como data, numérico, booleano).
    - **Não fazer**: deixar um campo CEP como um campo numérico (medida) se ele deve ser considerado um atributo (dimensão).
    - **Não fazer**: deixar datas armazenadas como texto.
- **O que fazer**: definir uma agregação padrão.
    - **Não fazer**: presumir que o usuário ou agente saiba usar média com “preço unitário” em vez de soma

## Lista de verificação de prontidão para IA

Use esta lista de verificação para implementar as práticas recomendadas ao preparar sua fonte de dados publicada e pastas de trabalho publicadas para consumo de IA.

**Estrutura do modelo**

![Caixa de seleção](/tableau/current/pt-br/online/pt-br/Img/tab_gai_best_practice_checkbox.png "tab_gai")Limpar dados

![Caixa de seleção](/tableau/current/pt-br/online/pt-br/Img/tab_gai_best_practice_checkbox.png "tab_gai")As preferências da empresa (.md ou .txt) são carregadas na pasta de trabalho com regras claras que descrevem uma lógica de domínio exclusiva, e as preferências da empresa globais são definidas ao usar o Tableau Knowledge.

**Observação**: as preferências da empresa são usadas atualmente apenas pelo Tableau Agent em painéis, em Perguntas e respostas sobre painéis.

![Caixa de seleção](/tableau/current/pt-br/online/pt-br/Img/tab_gai_best_practice_checkbox.png "tab_gai")Usar relacionamentos na modelagem de dados

![Caixa de seleção](/tableau/current/pt-br/online/pt-br/Img/tab_gai_best_practice_checkbox.png "tab_gai")Sem combinação de dados

**Campos**

![Caixa de seleção](/tableau/current/pt-br/online/pt-br/Img/tab_gai_best_practice_checkbox.png "tab_gai")Os nomes de campo são específicos e contextuais

![Caixa de seleção](/tableau/current/pt-br/online/pt-br/Img/tab_gai_best_practice_checkbox.png "tab_gai")Todos os campos têm descrições úteis e diferenciadas

![Caixa de seleção](/tableau/current/pt-br/online/pt-br/Img/tab_gai_best_practice_checkbox.png "tab_gai")Campos desnecessários estão ocultos

![Caixa de seleção](/tableau/current/pt-br/online/pt-br/Img/tab_gai_best_practice_checkbox.png "tab_gai")Já existem cálculos comuns ou esperados

![Caixa de seleção](/tableau/current/pt-br/online/pt-br/Img/tab_gai_best_practice_checkbox.png "tab_gai")Os campos têm as propriedades corretas: função, tipo de dados, agregação padrão