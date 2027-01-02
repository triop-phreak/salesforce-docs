---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: f17b0e10821881aabc5ae0dce4ae24bdc6998d6865e9eb495dfdbce52a13a33e
title: Primeiros passos com o Tableau Studio
collection: tableau
version: current
locale: pt-br
portal_url: https://docs.salesforce.com/tableau/current/pt-br/public/desktop/tableau-studio.md
canonical_url: https://help.tableau.com/current/public/desktop/pt-br/tableau-studio.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 72d98f6aa9270cf170c58a1a9cfb15df40925ee51a33261787c6ada1a679862b
description: O Tableau Studio traz o poder do Tableau Agent para a experiência do Tableau Desktop que você conhece e adora
---
[Pular para o conteúdo principal](#main-content)

# Primeiros passos com o Tableau Studio

O Tableau Studio traz o poder do Tableau Agent para a experiência do Tableau Desktop que você conhece e adora.Desenvolvido para simplificar sua experiência de criação, este guia apresenta os principais recursos em toda a plataforma: navegar pela página inicial reformulada, conectar-se perfeitamente às fontes de dados e aproveitar a assistência de IA com o Tableau Agent.Você também aprenderá a otimizar seu espaço de trabalho visual usando o modo canvas e a estender a funcionalidade com extensões e pacotes personalizados do espaço de trabalho.

## Requisitos gerais

Certifique-se de cumprir os seguintes requisitos:

1. Baixe e instale o Tableau Desktop versão 2026.3.1 e certifique-se de que sua chave do produto esteja provisionada para o Tableau Studio.
2. Verifique se tem permissões de site Creator ou superiores.
3. Ative o Tableau Agent para seu site.
4. Entre em um site do Tableau que tenha uma licença elegível:
    
    - **Tableau Cloud**: requer o Tableau Cloud+, Tableau+ ou uma avaliação de novo site do Tableau Cloud.Para obter mais informações, consulte [Ative a IA no seu site do Tableau Cloud](https://help.tableau.com/current/online/pt-br/setup_tabAI_site_setting.htm).
    - **Tableau Server** (versão 2026.3 e posterior): requer o Tableau Server+.Se estiver usando um gateway personalizado com autenticação OAuth, o Tableau Agent em Painéis não estará disponível.Para obter mais informações, consulte [Ativar a IA no seu site do Tableau Server](https://help.tableau.com/current/server/pt-br/sites_gai_server.htm).

**Observação**: se não tiver o Tableau+, o Tableau Cloud+ ou o Tableau Server+, você poderá usar uma avaliação de novo site do Tableau Cloud para explorar o Tableau Studio.A avaliação cria um novo site do Tableau Cloud separado de qualquer site existente.Para começar, [inscreva-se para uma avaliação](https://www.tableau.com/pt-br/products/trial).Em seguida, entre no site de avaliação como administrador de site e ative o Tableau Agent.Para obter mais informações, consulte [Ativar a IA no Tableau com uma avaliação de novo site do Tableau Cloud.](https://help.tableau.com/current/online/pt-br/setup_tabAI_site_setting.htm#turn-on-ai-in-tableau-with-a-tableau-cloud-new-site-trial)  
Se você é usuário do Tableau+, Tableau Cloud+ ou Tableau Server+, não precisa de uma avaliação.Baixe a versão mais recente do Tableau Desktop e entre com suas credenciais.Os administradores de site devem ativar a configuração do site do Tableau Agent para todos os usuários.

## Página inicial

Ao abrir o Tableau Studio, a nova página inicial é a primeira coisa que você vê.É um design renovado e visualmente atualizado que simplifica os primeiros passos e é construído em torno do campo do Tableau Agent.

A página inicial reflete a abordagem do Tableau que prioriza a conversa para criar.O objetivo é uma nova experiência de criação que não deixe nenhum recurso para trás e permita que usuários experientes entrem diretamente na interface completa do Tableau que já conhecem.

A partir daí, você pode usar linguagem natural para trabalhar com seus dados por meio do Tableau Agent.O agente usa sua fonte de dados conectada para sugerir, criar e aplicar alterações diretamente no Tableau Studio.

### Conectar a dados

Ao selecionar Conectar no Tableau Studio, o novo menu Conectar traz um design renovado e simplificado que agiliza o acesso aos seus dados.Em vez de uma longa lista de tipos de arquivo e servidores, você escolhe entre quatro opções claras: Fontes de dados publicadas, Arquivos, Conectores e Fontes de dados salvas.Cada opção inclui um ícone e uma breve descrição, para que você possa ver o que ela faz antes de selecioná-la.

O menu Conectar reflete o mesmo objetivo do restante da nova experiência: uma nova maneira de começar que não deixa recursos para trás.Os tipos de arquivo e bancos de dados que você costumava encontrar no painel Conectar ainda estão disponíveis.Agora você pode acessá-los por meio de Arquivos e Conectores, onde pode pesquisar a lista completa de fontes.

A partir daí, você pode se conectar a dados publicados no seu servidor, abrir um arquivo no computador, conectar-se a um servidor ou banco de dados na nuvem ou reconectar-se a uma fonte de dados salva.Depois de se conectar, o Tableau Agent pode trabalhar com sua fonte de dados imediatamente.

## Tableau Agent

O Tableau Agent é um assistente de criação baseado em IA integrado ao Tableau Studio que permite criar e refinar visualizações por meio de uma conversa natural.Em vez de configurar manualmente gráficos, campos calculados e planilhas do zero, você descreve o que deseja — e o Tableau Agent cuida do resto, usando sua fonte de dados conectada para sugerir, criar e aplicar alterações diretamente no Tableau Studio.

### Usar habilidades do Studio

As habilidades do Tableau Studio são recursos selecionados e fluxos de trabalho de análise reutilizáveis que expandem a funcionalidade do Tableau Agent, mantendo os principais controles de criação, incluindo o espaço de trabalho principal, a interface de conversa e os comandos de barra.Elas fornecem orientação passo a passo para tarefas especializadas — como auditar a qualidade dos dados, solucionar problemas em cálculos ou revisar pastas de trabalho — sem que seja preciso abri-las ou executá-las manualmente.

Embora semelhantes à assistência geral de agentes, as habilidades do Tableau diferem das seguintes maneiras:

- **Confiabilidade de execução:** a assistência geral depende de um amplo conhecimento do modelo e de frases abertas, enquanto as habilidades instaladas seguem fluxos de trabalho testados e passo a passo, adaptados para tarefas específicas.
- **Mecanismo de gatilho**: prompts gerais exigem explicações descritivas, enquanto as habilidades são ativadas automaticamente por meio de frases curtas de gatilho ou comandos de barra.
- **Escopo de origem**: as habilidades integradas vêm pré-instaladas com o Tableau Studio, enquanto as habilidades personalizadas podem ser criadas ou baixadas do Tableau Exchange para se adequar a fluxos de trabalho especializados.

Para obter mais informações sobre habilidades, consulte [Adicionar habilidades do Tableau Studio.](https://help.tableau.com/current/pro/desktop/pt-br/tableau-studio-agent-skills.htm)

### Extensões com vibe coding

Com o vibe coding, criar uma extensão do Tableau não exige mais experiência de desenvolvedor.Você pode criar extensões facilmente apenas descrevendo seus requisitos em linguagem simples.

O Tableau Agent gerencia a estruturação, a leitura, a correção, a validação e a publicação de extensões, inclusive para espaços pessoais.Selecionando automaticamente a superfície e o modo de hospedagem apropriados, seus recursos de criação aceitam extensões de visualização, painel e espaço de trabalho.

## Modo canvas

O modo canvas expande seu espaço de trabalho visual enquanto mantém os principais controles de criação, incluindo a barra de ferramentas principal (desfazer/refazer, apresentação, foco, Mostre-me e controles do Tableau Agent), a guia da fonte de dados e a barra de status inferior.Oculta a guia de dados, as divisórias de linhas e colunas e os cartões de marcas, filtros e páginas.

Embora seja semelhante ao modo de apresentação, o modo canvas difere das seguintes maneiras:

- **Persistência de estado:** as configurações do modo de apresentação são salvas no arquivo .twb e restauradas ao reabrir.O estado do modo canvas não é salvo, portanto, é redefinido quando a pasta de trabalho é reaberta.
- Visibilidade da barra de ferramentas principal: a barra de ferramentas principal permanece visível no modo canvas, enquanto o modo de apresentação a oculta.

- **Guia da fonte de dados e barra de status:** o modo canvas mantém ambas acessíveis, enquanto o modo de apresentação as oculta.

## Extensões de espaço de trabalho

As extensões de espaço de trabalho são um tipo de extensão do Tableau que é executada no nível do espaço de trabalho, por isso não está vinculada a uma única pasta de trabalho.Elas adicionam aplicativos de painel lateral personalizados ao Tableau Studio.Elas são carregadas localmente do diretório Meu repositório do Tableau.

1. Para adicionar uma extensão de espaço de trabalho, baixe o arquivo .trex da extensão e coloque-o no seu repositório do Tableau.
2. No Tableau Studio, selecione Extensões e, em seguida, Adicionar extensão de espaço de trabalho.
3. Na caixa de diálogo exibida, navegue até o repositório do Tableau e selecione a extensão que deseja carregar.

Observação: as extensões de espaço de trabalho não podem ser empacotadas em um .twbx.Se uma extensão vier em um pacote importado, use Importar pacote.

Para obter mais informações sobre as extensões de espaço de trabalho, consulte [Usar extensões de espaço de trabalho](https://help.tableau.com/current/pro/desktop/pt-br/tableau-studio-workspace-extensions.htm).

## Pacotes

Os pacotes permitem agrupar conteúdo da Web junto com extensões, como extensões de espaço de trabalho, visualização e painel, diretamente em um arquivo .twbx para simplificar o compartilhamento.

Para personalizar pacotes, você pode editá-los usando o Tableau Agent ou descompactar os arquivos de origem para modificá-los em uma IDE.

O acesso e a distribuição são gerenciados por meio de permissões: as permissões padrão da pasta de trabalho governam o uso, a publicação requer direitos de publicação e os administradores de site controlam a disponibilidade geral, o comportamento de pop-up e as fontes de download.

Os administradores podem habilitar pacotes em um site navegando até Configurações e escolhendo Pacotes.

## Outros artigos nesta seção