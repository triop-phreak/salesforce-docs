---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: bb3ec4c9d9455732be529d23081994bfbf3b71b7fc37ef075244e4ecaadf2083
title: IA no Tableau e Confiança
collection: tableau
version: current
locale: pt-br
portal_url: https://docs.salesforce.com/tableau/current/pt-br/tableau/tableau_gai_einstein_trust.md
canonical_url: https://help.tableau.com/current/tableau/pt-br/tableau_gai_einstein_trust.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 78939cd224b135bbe2aeced64dc6f5746175a498353a705a20788728b63b024c
description: Explains Einstein Trust Layer security, PII masking, and data privacy principles governing AI features in Tableau.
---
[Pular para o conteúdo principal](#main-content)

# IA no Tableau e Confiança

> [!WARNING]
> 
> A partir de 14 de outubro de 2025, o Data Cloud foi renomeado como Data 360. Durante essa transição, você pode ver referências a Data Cloud em nosso aplicativo e documentação. Embora o nome seja novo, a funcionalidade e o conteúdo permanecem inalterados.

É importante que seus dados permaneçam seguros enquanto você inova com tecnologias modernas.Com a IA no Tableau, mantemos a confiança como valor número 1 e nos esforçamos para garantir que seus dados estejam seguros e, ao mesmo tempo, criar experiências precisas e seguras.

A partir da versão 2025.3, você poderá usar o Tableau Agent no Tableau Server.O Tableau Agent no Tableau Server exige que você se conecte ao seu próprio provedor de Modelo de Linguagem Ampla (LLM), como o OpenAI ou o Azure OpenAI (disponível a partir da versão 2026.2).Quando você usa seu próprio provedor de LLM, suas solicitações não passam pela camada de confiança do Einstein nem usam os contratos de provedor de modelo de linguagem grande (LLM) do Salesforce.Todo o tratamento de dados, incluindo a proteção de PII, é regido pelo seu próprio provedor e por quaisquer disposições que você tenha configurado.Para obter mais informações, consulte [Ativar a IA no seu site do Tableau Server](https://help.tableau.com/current/server/pt-br/sites_gai_server.htm).

O conteúdo deste tópico se concentra principalmente no uso de recursos da IA no Tableau no Tableau Cloud.Qualquer conteúdo relacionado ao uso de recursos da IA no Tableau no Tableau Server é mencionado especificamente.

## IA no Tableau e seus dados

No Tableau Cloud, para manter seus dados seguros, o Salesforce possui acordos com fornecedores do modelo de linguagem grande (LLM), como o Azure OpenAI.As organizações podem aproveitar os recursos generativos de IA sem que seus dados privados sejam usados para treinar o LLM.

No Tableau Server, você se conectará ao seu provedor de LLM diretamente usando sua própria chave de API ou por meio de um gateway personalizado (versão 2026.3 e posteriores).Certifique-se de que seu próprio contrato com o provedor de LLM e as configurações relacionadas estejam em conformidade com as políticas de segurança de dados da sua organização.Para obter mais informações, consulte [Ativar a IA no seu site do Tableau Server](https://help.tableau.com/current/server/pt-br/sites_gai_server.htm).

## IA generativa confiável

_Aplica-se somente ao Tableau Cloud_

As soluções de IA generativa Einstein da Salesforce são projetadas, desenvolvidas e entregues com base em cinco princípios para IA generativa confiável.

- **Precisão**: priorizamos exatidão, precisão e recall em nossos modelos e apoiamos os resultados de nossos modelos com explicações e fontes sempre que possível.Recomendamos que uma saída do modelo de verificação humana seja realizada antes de compartilhar com os usuários finais.
- **Segurança**: trabalhamos para detectar e mitigar distorções, toxicidade e resultados prejudiciais de modelos usados em nossos produtos por meio de técnicas de detecção e mitigação líderes do setor.
- **Transparência**: garantimos que nossos modelos e recursos respeitem a fonte de dados e sejam baseados em seus dados sempre que possível.
- **Capacitação**: acreditamos que nossos produtos devem aumentar as capacidades das pessoas e torná-las mais eficientes e objetivas em seu trabalho.
- **Sustentabilidade**: nós nos esforçamos para construir modelos do tamanho certo que priorizem a precisão e reduzam nossa pegada de carbono.

Para saber mais sobre IA confiável, consulte [Pesquisa Salesforce: IA confiável](https://www.salesforceairesearch.com/trusted-ai)

## Idiomas e localidades compatíveis com a IA no Tableau

Os recursos de IA no Tableau é compatível com inglês (en\_US).A partir da versão 2025.1 (versão de fevereiro), um subconjunto de idiomas adicionais é compatível com o Tableau Agent e o Tableau Pulse nas áreas de recursos listadas nesta seção.Atualmente, a IA generativa no Tableau Catalog e o Tableau Agent em Perguntas e respostas sobre painéis oferecem suporte apenas ao inglês (en\_US).

- Resumos de informações do Tableau Pulse e melhor correspondência semântica para Perguntas e respostas
- Tableau Agent no Pulse (2025.2 e posterior)
- Criação na Web do Tableau Agent no Tableau Prep
- Tableau Agent no Tableau Prep Builder (2025.2 e posterior)
- Criação de visualização no Tableau Agent
- Tableau Agent em painéis - Visão geral e informações (Tableau Cloud versão 2026.2.4 e posterior)
- Tableau Agent no Tableau Desktop

### PII, segurança de dados e suporte a vários idiomas

O suporte a PII pode variar dependendo se você usa o Tableau Agent no Tableau Cloud ou no Tableau Server.

#### Tableau Cloud

A camada de confiança do Einstein foi projetada com padrões de PII regionais e específicos do idioma em mente.Os recursos de IA no Tableau, quando conectados ao Tableau Cloud, herdam a camada de confiança do Einstein e os controles de segurança para idiomas compatíveis.Alguns idiomas podem não oferecer suporte total ao mascaramento de dados baseado em padrões, detecção de toxicidade ou dados de auditoria e feedback.

Para obter mais informações sobre os tipos de dados aceitos e a detecção de toxicidade disponível por idioma, bem como os tipos de dados de auditoria coletados para IA generativa, consulte [Suporte a idiomas e região da camada de confiança Einstein](https://help.salesforce.com/s/articleView?id=ai.generative_ai_trust_lang_region.htm&type=5), [Dados generativos de auditoria e feedback de IA](https://help.salesforce.com/s/articleView?id=ai.generative_ai_feedback_about.htm&type=5) e [Mascaramento de dados de modelo de linguagem de grande porte](https://help.salesforce.com/s/articleView?id=ai.generative_ai_mask_data.htm&type=5) na ajuda do Salesforce.

#### Tableau Server (versão 2025.3 ou posteriores)

Os recursos de IA no Tableau, quando conectados ao Tableau Server, não passam pela camada de confiança do Einstein.Em vez disso, suas solicitações são enviadas para o seu próprio provedor de LLM, diretamente ou por meio de um gateway personalizado.Isso inclui o mascaramento de PII para diferentes idiomas.Você é responsável por garantir que o serviço e o contrato possam detectar e proteger o PII de forma eficaz nos idiomas que o Tableau Agent aceita.

A segurança em nível de linha com filtros de fonte de dados é respeitada.

Para obter mais informações, consulte [Ativar a IA no seu site do Tableau Server](https://help.tableau.com/current/server/pt-br/sites_gai_server.htm).

### Idiomas e localidades por área de destaque

Ao usar o Tableau Agent no Tableau Cloud ou no Tableau Server (versão 2025.3 e posterior), o idioma usado na resposta da IA generativa é baseado no Idioma definido nas Minhas configurações de conta.Se a definição nas Minhas configurações de conta está configurado para Não especificado, a configuração de idioma do navegador é usada.

Ao usar o Tableau Agent no Tableau Desktop e no Tableau Prep Builder, o idioma usado na resposta de IA generativa é baseado no idioma selecionado no menu Ajuda > Escolher idioma.

Os idiomas a seguir atualmente são compatíveis.

#### Resumos de informações do Tableau Pulse e Tableau Agent no Pulse

**Observação**: o mascaramento da Camada de confiança do Einstein aceita 6 idiomas principais; outros podem reduzir a qualidade da resposta.Os nomes das métricas permanecem no idioma original.A detecção de idioma de entrada pode variar em localidades não compatíveis.

<table style="width: 100%;" class="table--plain"><colgroup><col><col></colgroup><tbody><tr><td><b>Idioma</b></td><td><b>Código</b></td></tr><tr><td>Chinês (simplificado)</td><td>zh_CN</td></tr><tr><td>Chinês (Tradicional)</td><td>zh_TW</td></tr><tr><td>Holandês</td><td>nl_NL</td></tr><tr><td>Inglês (Reino Unido)</td><td>en_GB</td></tr><tr><td>Inglês (Estados Unidos)</td><td>en_US</td></tr><tr><td>Francês (Canadá)</td><td>fr_CA</td></tr><tr><td>Francês (França)</td><td>fr_FR</td></tr><tr><td>Alemão</td><td>de_DE</td></tr><tr><td>Italiano</td><td>it_IT</td></tr><tr><td>Japonês</td><td>ja_JP</td></tr><tr><td>Coreano</td><td>ko_KR</td></tr><tr><td>Português (Brasil)</td><td>pt_BR</td></tr><tr><td>Espanhol</td><td>es_ES</td></tr><tr><td>Sueco</td><td>sv_SE</td></tr><tr><td>Tailandês</td><td>th_TH</td></tr></tbody></table>

#### Criação na Web do Tableau Agent no Tableau Prep

**Observação**: o mascaramento de dados baseado em padrões e a detecção de toxicidade não são aceitos atualmente em francês (Canadá), coreano e português.

<table style="width: 100%;" class="table--plain"><colgroup><col><col></colgroup><tbody><tr><td><b>Idioma</b></td><td><b>Código</b></td></tr><tr><td>Chinês (simplificado) disponível a partir de 2025.3</td><td>zh_CN</td></tr><tr><td>Chinês (tradicional) disponível a partir de 2025.3</td><td>zh_TW</td></tr><tr><td>Holandês (disponível a partir de 2025.3)</td><td>nl_NL</td></tr><tr><td>Inglês (Reino Unido)</td><td>en_GB</td></tr><tr><td>Inglês (Estados Unidos)</td><td>en_US</td></tr><tr><td>Francês (Canadá) disponível a partir de 2025.2</td><td>fr_CA</td></tr><tr><td>Francês (França)</td><td>fr_FR</td></tr><tr><td>Alemão</td><td>de_DE</td></tr><tr><td>Italiano</td><td>it_IT</td></tr><tr><td>Japonês</td><td>ja_JP</td></tr><tr><td>Coreano (disponível a partir de 2025.2)</td><td>ko_KR</td></tr><tr><td>Português (Brasil)</td><td>pt_BR</td></tr><tr><td>Espanhol</td><td>es_ES</td></tr><tr><td>Sueco (disponível a partir de 2025.3)</td><td>sv_SE</td></tr><tr><td>Tailandês (disponível a partir de 2025.3)</td><td>th_TH</td></tr></tbody></table>

#### Tableau Agent no Tableau Prep Builder

Tableau Agent no Tableau Prep Builder está disponível a partir da versão 2025.2

**Observação**: o mascaramento de dados baseado em padrões e a detecção de toxicidade não são aceitos atualmente em francês (Canadá), coreano e português.

<table style="width: 100%;" class="table--plain"><colgroup><col><col></colgroup><tbody><tr><td><b>Idioma</b></td><td><b>Código</b></td></tr><tr><td>Chinês (simplificado) disponível a partir de 2025.3</td><td>zh_CN</td></tr><tr><td>Chinês (tradicional) disponível a partir de 2025.3</td><td>zh_TW</td></tr><tr><td>Holandês (disponível a partir de 2025.3)</td><td>nl_NL</td></tr><tr><td>Inglês (Reino Unido)</td><td>en_GB</td></tr><tr><td>Inglês (Estados Unidos)</td><td>en_US</td></tr><tr><td>Francês (Canadá) disponível a partir de 2025.2</td><td>fr_CA</td></tr><tr><td>Francês (França)</td><td>fr_FR</td></tr><tr><td>Alemão</td><td>de_DE</td></tr><tr><td>Italiano</td><td>it_IT</td></tr><tr><td>Japonês</td><td>ja_JP</td></tr><tr><td>Coreano (disponível a partir de 2025.2)</td><td>ko_KR</td></tr><tr><td>Português (Brasil)</td><td>pt_BR</td></tr><tr><td>Espanhol</td><td>es_ES</td></tr><tr><td>Sueco (disponível a partir de 2025.3)</td><td>sv_SE</td></tr><tr><td>Tailandês (disponível a partir de 2025.3)</td><td>th_TH</td></tr></tbody></table>

#### Tableau Agent - Criação na Web e visão geral e informações do painel

**Observação**: o mascaramento de dados baseado em padrões e a detecção de toxicidade não são aceitos atualmente em francês (Canadá), coreano e português.

<table style="width: 100%;" class="table--plain"><colgroup><col><col></colgroup><tbody><tr><td><b>Idioma</b></td><td><b>Código</b></td></tr><tr><td>Chinês (simplificado) disponível a partir de 2025.3</td><td>zh_CN</td></tr><tr><td>Chinês (tradicional) disponível a partir de 2025.3</td><td>zh_TW</td></tr><tr><td>Holandês (disponível a partir de 2025.3)</td><td>nl_NL</td></tr><tr><td>Inglês (Reino Unido)</td><td>en_GB</td></tr><tr><td>Inglês (Estados Unidos)</td><td>en_US</td></tr><tr><td>Francês (Canadá) disponível a partir de 2025.2</td><td>fr_CA</td></tr><tr><td>Francês (França)</td><td>fr_FR</td></tr><tr><td>Alemão</td><td>de_DE</td></tr><tr><td>Italiano</td><td>it_IT</td></tr><tr><td>Japonês</td><td>ja_JP</td></tr><tr><td>Coreano (disponível a partir de 2025.2)</td><td>ko_KR</td></tr><tr><td>Português (Brasil)</td><td>pt_BR</td></tr><tr><td>Espanhol</td><td>es_ES</td></tr><tr><td>Sueco (disponível a partir de 2025.3)</td><td>sv_SE</td></tr><tr><td>Tailandês (disponível a partir de 2025.3)</td><td>th_TH</td></tr></tbody></table>

#### Tableau Agent no Tableau Desktop

**Observação**: o mascaramento de dados baseado em padrões e a detecção de toxicidade não são aceitos atualmente em francês (Canadá), coreano e português.

<table style="width: 100%;" class="table--plain"><colgroup><col><col></colgroup><tbody><tr><td><b>Idioma</b></td><td><b>Código</b></td></tr><tr><td>Chinês (simplificado) disponível a partir de 2025.3</td><td>zh_CN</td></tr><tr><td>Chinês (tradicional) disponível a partir de 2025.3</td><td>zh_TW</td></tr><tr><td>Holandês (disponível a partir de 2025.3)</td><td>nl_NL</td></tr><tr><td>Inglês (Reino Unido)</td><td>en_GB</td></tr><tr><td>Inglês (Estados Unidos)</td><td>en_US</td></tr><tr><td>Francês (Canadá) disponível a partir de 2025.2</td><td>fr_CA</td></tr><tr><td>Francês (França)</td><td>fr_FR</td></tr><tr><td>Alemão</td><td>de_DE</td></tr><tr><td>Italiano</td><td>it_IT</td></tr><tr><td>Japonês</td><td>ja_JP</td></tr><tr><td>Coreano (disponível a partir de 2025.2)</td><td>ko_KR</td></tr><tr><td>Português (Brasil)</td><td>pt_BR</td></tr><tr><td>Espanhol</td><td>es_ES</td></tr><tr><td>Sueco (disponível a partir de 2025.3)</td><td>sv_SE</td></tr><tr><td>Tailandês (disponível a partir de 2025.3)</td><td>th_TH</td></tr></tbody></table>

## LLM seleção e roteamento de solicitação de LLM com reconhecimento geográfico

_Aplica-se somente ao Tableau Cloud_

O Tableau Agent não é compatível com a seleção de um grande modelo de linguagem (LLM) gerenciado pelo Salesforce.Em vez disso, o Tableau testa e seleciona o melhor modelo para usar, com base no desempenho, na precisão e no custo.

Os modelos usados pelo Tableau Agent aceitam o roteamento com reconhecimento geográfico por meio da plataforma de IA generativa do Einstein.A proximidade com a instância do Azure OpenAI mais próxima é determinada pela região do Data Cloud da sua organização do Salesforce conectada.Se um modelo não estiver disponível na sua região do Data Cloud ou se não houver capacidade disponível suficiente, as solicitações serão roteadas para a região dos EUA.

Para obter informações sobre quais modelos LLM específicos estão sendo usados atualmente na sua versão do Tableau Agent, consulte [IA no Tableau e uso de dados](https://help.tableau.com/current/tableau/pt-br/tableau_gai_data.htm).Para obter mais informações sobre o roteamento de solicitações LLM com reconhecimento geográfico, consulte [Roteamento de solicitação LLM com reconhecimento geográfico na plataforma de IA generativa do Einstein](https://help.salesforce.com/s/articleView?id=ai.generative_ai_platform_geo_aware_routing.htm&type=5) e [Roteamento para modelos com reconhecimento geográfico](https://developer.salesforce.com/docs/einstein/genai/guide/supported-models.html#geo-aware-models) na ajuda do Salesforce.

## Camada de Confiança do Einstein em ação

_Aplica-se somente ao Tableau Cloud_

A IA no Tableau no Tableau Cloud é desenvolvida pela Einstein AI e herda a camada de confiança do Einstein e os controles de segurança.

### Tableau Pulse

Os resumos de informações são elaborados com base em informações predefinidas e valores calculados por meio de modelos estatísticos determinísticos.O Tableau Pulse também se baseia em uma camada de métrica que fornece um espaço limitado e seguro para a detecção de informações.O Tableau Pulse usa IA generativa para aprimorar e sintetizar a linguagem dos insights gerados pelo Tableau.O resultado são informações resumidas em uma linguagem fácil de entender com a qual o usuário pode interagir rapidamente.

Uma melhor correspondência semântica para o Ask Q&A melhora a correspondência semântica para qualquer idioma.Perguntas e textos de informações são enviados ao OpenAI como parte do processo de cálculo da correspondência semântica.Todas as chamadas para o OpenAI passam pelo Camada de Confiança do Einstein.

O Tableau Agent no Pulse usa algoritmos estatísticos para examinar métricas agrupadas e revelar informações que são relevantes, interessantes e que valem a pena investigar.O Tableau Agent no Pulse usa a IA generativa para gerar insights principais e intuitivos, visualizações relevantes, referências de fontes e perguntas de acompanhamento sugeridas.Como ele é alimentado pela IA do Tableau, você pode fazer perguntas com suas próprias palavras para obter respostas no em linguagem natural sobre seus dados.

O Tableau Agent no Pulse oferece suporte a perguntas e respostas multilíngues, alinhadas com idiomas compatíveis do Tableau Cloud.Perguntas sugeridas, perguntas de acompanhamento e resumos de informações se adaptam à configuração de idioma do site.O Tableau Agent no Pulse detecta o idioma de entrada à medida que os usuários fazem perguntas e retorna respostas LLM facilmente nesse idioma, mesmo que seja diferente do idioma do site ou dos dados.Os nomes e filtros de métricas sempre permanecem em sua linguagem original de autoria para maior clareza e consistência.

**Observação**: o mascaramento da Camada de confiança do Einstein aceita 6 idiomas principais; outros podem reduzir a qualidade da resposta.Os nomes das métricas permanecem no idioma original.A detecção de idioma de entrada pode variar em localidades não compatíveis.

O Tableau Agent no Pulse, por meio da Camada de confiança do Einstein, usa técnicas avançadas de correspondência de padrões e aprendizado de máquina para detectar dados confidenciais em prompts.Informações de identificação pessoal (PII), como nomes e endereços de e-mail, são mascaradas automaticamente usando aprendizado de máquina.Para obter melhores resultados, considere estruturar seus dados com identificadores de entidade claros e rótulos de campo consistentes para minimizar a ambiguidade e garantir resultados precisos quando o mascaramento for aplicado.

### Tableau Agent

**Observação**: quando se trata de lidar com dados, existem algumas diferenças, dependendo se você estiver usando o Tableau Agent com o Tableau Cloud ou com o Tableau Server.Para obter mais informações, consulte [Tableau Agent em ação no Tableau Server (versão 2025.3 e posterior)](#Tableau).Independentemente da conexão que você está usando, o resultado do LLM é uma visualização, um cálculo, um plano de fluxo do Prep ou uma descrição do ativo pronta para você revisar.

Para permitir que o Tableau Agent retorne uma visualização, analise um painel, crie ou explique um cálculo, limpe e transforme ou faça sugestões de limpeza para um fluxo ou sugira uma descrição de ativo, primeiro precisamos fundamentar o Tableau Agent em seus dados.

Quando você inicia o Tableau Agent, consultamos a fonte de dados à qual você está conectado e criamos um resumo que inclui metadados de campo como legendas de campo, descrições de campo nos comentários (apenas os primeiros 150 caracteres) no Tableau Desktop ou do Tableau Catalog, funções de dados e tipos de dados.Ele também exibe amostras de até 1.000 valores de campo exclusivos se o tipo de dados for cadeia de caracteres (texto).Este resumo é enviado ao Modelo de linguagem grande (LLM) para criar inserções de vetores para que o Tableau Agent possa entender o contexto dos seus dados.A criação do resumo ocorre no Tableau e os dados de contexto do resumo são esquecidos pelo LLM assim que os embeddings de vetores são criados.

A partir da versão 2026.3.1, para melhorar as respostas de Perguntas e respostas sobre painéis, ao iniciar o Tableau Agent, ele amostrará automaticamente seus dados.Para obter mais informações, consulte [Perguntas e respostas sobre painéis](https://help.tableau.com/current/pro/desktop/pt-br/dashboard-narratives.htm#dashboard-qa).

Quando você digita uma pergunta ou solicitação no painel de conversa, um prompt combinado que consiste na entrada do usuário, metadados que descrevem o estado atual da visualização (criação na Web) ou fluxo do Tableau Prep e o contexto histórico do painel de conversa fluem através da Camada de confiança do Einstein para o LLM.

Se você estiver usando o Tableau Agent no Tableau Cloud, o prompt fluirá pela camada de confiança do Einstein até o LLM.

A Camada de confiança do Einstein pode ser usada para mascarar Informações de Identificação Pessoal (PII) usando o mascaramento de dados baseado em padrões antes que eles sejam enviadas ao LLM.Usando técnicas de aprendizado de máquina e correspondência de padrões, as PII em prompts são substituídas por tokens genéricos e então desmascaradas com valores originais na resposta.Para obter mais informações sobre mascaramento de PII, consulte [Suporte ao idioma da região da Camada de confiança do Einstein](https://help.salesforce.com/s/articleView?id=ai.generative_ai_trust_lang_region.htm&type=5) na ajuda do Salesforce.

A resposta flui de volta pela Camada de confiança do Einstein para verificar a toxicidade e desmascarar quaisquer dados mascarados.Devido às nossas políticas de retenção de dados zero em vigor com nossos fornecedores terceirizados de LLM, quaisquer dados enviados ao LLM não são retidos e são excluídos após o envio de uma resposta.

Técnicas como essa garantem que nossos produtos adotem IA generativa de maneira confiável.Ao mesmo tempo, os dados do seu cliente não são usados para treinar nenhum modelo global.

Quer saber mais sobre Camada de Confiança do Einstein?Ver [Camada de confiança do Einstein: projetada para confiança](https://help.salesforce.com/s/articleView?id=ai.generative_ai_trust_arch.htm&type=5) na ajuda do Salesforce ou faça o módulo [Camada de confiança do Einstein](https://trailhead.salesforce.com/content/learn/modules/the-einstein-trust-layer) no Salesforce Trailhead.

## Tableau Agent em ação no Tableau Server (versão 2025.3 e posterior)

**Observação**: o Tableau Agent no Tableau Server está disponível para criação de visualização e recursos de preparação de dados do Tableau Prep.A partir da versão 2026.3, o Tableau Agent em Painéis está disponível na versão beta com o Tableau Server+.

Se você estiver usando o Tableau Agent no Tableau Server, estará utilizando o provedor LLM da sua organização, como o OpenAI ou o Azure OpenAI (disponível a partir da versão 2026.2 do Tableau Server).A partir da versão 2026.3, você também pode se conectar a um gateway personalizado para usar qualquer modelo.

Quando você digita uma pergunta ou pede algo no painel de conversa, o prompt não usa a camada de confiança do Einstein.Isso significa que os recursos internos do Tableau para ocultar informações pessoais e gerenciar dados não funcionarão.Em vez disso, o Tableau envia sua pergunta de usuário e uma pequena amostra aleatória de valores por campo para a conta do seu LLM.

Você é responsável por qualquer proteção de dados ou mascaramento de PII que ocorra do lado do seu provedor.Certifique-se de que seu próprio contrato de provedor de LLM e as configurações relacionadas sigam as políticas de segurança de dados da sua organização.

Para obter mais informações, consulte [Ativar a IA no seu site do Tableau Server](https://help.tableau.com/current/server/pt-br/sites_gai_server.htm).

## Tableau Agent em ação no Tableau Studio

**Observação**: o Tableau Agent no Tableau Studio requer o Tableau Desktop versão 2026.3.1 ou posterior, uma permissão de site Creator ou superior e que você tenha entrado em um site do Tableau com uma licença elegível.Para obter mais informações, consulte [Usar o Tableau Agent para o Tableau Studio.](https://help.tableau.com/current/pro/desktop/pt-br/tableau-studio-agent.htm)  
A forma como seus dados são tratados depende de você entrar em um site do Tableau Cloud ou do Tableau Server.Independentemente de qual usar, o resultado do LLM é algo para você revisar, como uma visualização, um cálculo ou uma extensão.

### Fundamentar o Tableau Agent em seus dados

Quando você se conecta a uma fonte de dados e abre o Tableau Agent, o Tableau Studio consulta a fonte de dados e cria um resumo.O resumo é enviado ao LLM para criar embeddings vetoriais. Assim, o Tableau Agent entende o contexto dos seus dados.O LLM esquece o resumo assim que os embeddings são criados.

### Enviar uma solicitação

Quando você insere uma solicitação na janela do Tableau Agent, o Tableau Studio combina sua entrada, metadados sobre o estado atual da sua pasta de trabalho e as mensagens anteriores da conversa em um prompt.

- **Tableau Cloud:** o prompt flui por meio da Camada de confiança do Einstein para o LLM.Se estiver conectado a uma organização do Salesforce configurada, a Camada de confiança do Einstein mascara as PII usando o mascaramento de dados baseado em padrões antes que o prompt seja enviado e as desmascara na resposta.O LLM não retém seus dados, e seus dados não são usados para treinar modelos globais.
- Tableau Server: o prompt não usa a Camada de confiança do Einstein.O Tableau Studio envia sua solicitação e uma pequena amostra aleatória de valores por campo diretamente para o provedor de LLM da sua organização.A proteção de PII, a retenção de dados e a segurança são regidas pelo seu contrato com esse provedor.

Se usar a configuração padrão do Tableau Agent sem conectar uma organização do Salesforce personalizada, você estará conectado a uma organização do Salesforce compartilhada que tem a Camada de confiança do Einstein pré-habilitada.

### Informações armazenadas no seu computador

O Tableau Agent salva o histórico de conversas e lembra detalhes, como suas preferências.As memórias são salvas em Meu repositório do Tableau/Tableau Agent/.memories.

### Analisar os resultados

Revise tudo o que o Tableau Agent cria antes de usar ou compartilhar.Editar uma mensagem no chat não desfaz as alterações na sua pasta de trabalho.Para revertê-las, use Desfazer.

## Revendo resultados generativos de IA

A IA no Tableau é uma ferramenta que pode ajudar você a descobrir informações rapidamente, tomar decisões de negócios mais inteligentes e ser mais produtivo.Essa tecnologia não substitui o julgamento humano.Você é o responsável final por quaisquer resultados gerados pelo LLM que você incorpora em sua análise de dados e compartilha com seus usuários.

Seja sugerindo etapas ou gerando cálculos para usar em um fluxo do Tableau Prep, resumindo insights para métricas que você segue, criando visualizações para você a partir dos seus dados ou elaborando descrições para seus ativos de dados, é importante sempre verificar se a saída do LLM é precisa e apropriada.

Concentre-se na precisão e segurança do conteúdo antes de incorporá-lo em seus fluxos, visualizações e análises.

- **Precisão**: a IA generativa às vezes pode “alucinar” – fabricar resultados que não são fundamentados em fatos ou em fontes existentes.Antes de incorporar qualquer sugestão, verifique se os principais detalhes estão corretos.Por exemplo, a sintaxe proposta para um cálculo é compatível com o Tableau?
- **Viés e Toxicidade**: como a IA é criada por humanos e treinada com base em dados criados por humanos, ela também pode conter preconceitos contra grupos historicamente marginalizados.Raramente, alguns resultados podem conter linguagem prejudicial.Verifique seus resultados para ter certeza de que são apropriados para seus usuários.
- **Preparar os dados**: aproveite ao máximo o Tableau Agent otimizando seus dados para inteligência artificial.Aplique estas [práticas recomendadas](https://help.tableau.com/current/online/pt-br/web_author_einstein_best_practice.htm) ou, para ajudar o Tableau Agent em Painéis a entender seu negócio, você pode carregar as preferências da empresa em suas pastas de trabalho.Se estiver usando o Tableau Knowledge, o Tableau Agent em Painéis também pode usar as preferências globais da empresa ao processar e responder a solicitações de usuários.Para obter mais informações, consulte [Melhorar a qualidade da resposta para Perguntas e respostas sobre painéis](https://help.tableau.com/current/pro/desktop/pt-br/dashboard-narratives.htm#improve-response-quality-for-dashboard-qa) e [Sobre o Tableau Knowledge](https://help.tableau.com/current/online/pt-br/tableau_knowledge_about.htm).

Se o resultado não atender aos seus padrões ou necessidades de negócios, você não precisará usá-lo.Alguns recursos permitem editar a resposta diretamente antes de aplicá-la aos seus dados, e você também pode tentar recomeçar para gerar outra saída.Para nos ajudar a melhorar o resultado, informe-nos o que há de errado usando os botões de polegar para cima e de polegar para baixo, quando disponíveis, e forneça feedback.