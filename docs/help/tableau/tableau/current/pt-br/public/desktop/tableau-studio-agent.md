---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 765e55e41f2b881b43355cb81ef13b059cb082c4561d2e7cd9fc2ac2076ce320
title: Usar o Tableau Agent para o Tableau Studio
collection: tableau
version: current
locale: pt-br
portal_url: https://docs.salesforce.com/tableau/current/pt-br/public/desktop/tableau-studio-agent.md
canonical_url: https://help.tableau.com/current/public/desktop/pt-br/tableau-studio-agent.htm
source_site: help.tableau.com
content_type: documentation
content_hash: ee05cb9353a0ad41d6db9846366bbddbc9bef61d3f78e60df4fa7fee89d8357d
description: O Tableau Agent é um assistente de criação baseado em IA integrado ao Tableau Studio que permite criar e refinar visualizações por meio de uma conversa natural
---
[Pular para o conteúdo principal](#main-content)

# Usar o Tableau Agent para o Tableau Studio

O Tableau Agent é um assistente de criação baseado em IA integrado ao Tableau Studio que permite criar e refinar visualizações por meio de uma conversa natural.Em vez de configurar manualmente gráficos, campos calculados e planilhas do zero, você descreve o que deseja — e o Tableau Agent cuida do resto, usando sua fonte de dados conectada para sugerir, criar e aplicar alterações diretamente no Tableau Studio.

## Requisitos gerais

Certifique-se de cumprir os seguintes requisitos:

1. Baixe e instale o Tableau Desktop versão 2026.3.1 e certifique-se de que sua chave do produto esteja provisionada para o Tableau Studio.
2. Verifique se tem permissões de site Creator ou superiores.
3. Ative o Tableau Agent para seu site.
4. Entre em um site do Tableau que tenha uma licença elegível:
    
    **Tableau Cloud**: requer o Tableau Cloud+, Tableau+ ou um site de avaliação do Tableau Cloud.Para obter mais informações, consulte [Ativar a IA para o Tableau no seu site de nuvem](https://help.tableau.com/current/online/pt-br/setup_tabAI_site_setting.htm).
    
    **Tableau Server** (versão 2026.3 e posterior): requer o Tableau Server+.Se estiver usando um gateway personalizado com autenticação OAuth, o Tableau Agent em Painéis não estará disponível.Para obter mais informações, consulte [Ativar a IA no seu site do Tableau Server](https://help.tableau.com/current/server/pt-br/sites_gai_server.htm).

**Observação**: se não tiver o Tableau+, o Tableau Cloud+ ou o Tableau Server+, você poderá usar uma avaliação de novo site do Tableau Cloud para explorar o Tableau Studio.A avaliação cria um novo site do Tableau Cloud separado de qualquer site existente.Para começar, [inscreva-se para uma avaliação](https://www.tableau.com/pt-br/products/trial).Em seguida, entre no site de avaliação como administrador de site e ative o Tableau Agent.Para obter mais informações, consulte [Ativar a IA no Tableau com uma avaliação de novo site do Tableau Cloud.](https://help.tableau.com/current/online/pt-br/setup_tabAI_site_setting.htm#turn-on-ai-in-tableau-with-a-tableau-cloud-new-site-trial)  
  
Se você é usuário do Tableau+, Tableau Cloud+ ou Tableau Server+, não precisa de uma avaliação.Baixe a versão mais recente do Tableau Desktop e entre com suas credenciais.Os administradores de site devem ativar a configuração do site do Tableau Agent para todos os usuários.

## Configurar o Tableau Agent

Ao iniciar o Tableau Agent pela primeira vez, você precisará aceitar o EULA da Anthropic e escolher um diretório de projeto para armazenar os arquivos de projeto.

### Invocar o Tableau Agent

É possível abrir o agente de duas maneiras:

- Menu Extensões: expanda o menu Extensões e selecione o Tableau Agent.
- Ícone do Tableau Agent: selecione o ícone do Agent no lado direito da barra de ferramentas no Tableau Studio.

### Aceitar o EULA da Anthropic

Aceite o EULA da Anthropic quando solicitado antes de usar o Tableau Agent no Tableau Studio.

1. Inicie o Tableau Studio.
2. Invoque o Tableau Agent.
3. Revise e aceite o EULA da Anthropic para continuar.
4. Confirme se são necessárias aprovações adicionais do administrador se a sua organização gerencia políticas centralmente.

### Como o Tableau Agent protege seus dados

O Tableau Agent protege seus dados e interações dependendo se o site do Tableau ao qual você está conectado está no Tableau Cloud ou no Tableau Server:

- **Tableau Cloud:** o Tableau Agent é desenvolvido pela Camada de confiança do Einstein.À medida que você interage com o agente, nem os dados nem as conversas são armazenados pelo LLM, e os dados do cliente nunca são usados para treinar modelos globais.
- **Tableau Server**: o Tableau Agent se conecta diretamente ao provedor de LLM designado pela sua organização.Como essas solicitações ignoram a camada de confiança do Einstein, a proteção de PII, a retenção de dados e a segurança são governadas estritamente pelo contrato empresarial da sua organização com o provedor de LLM.

Se usar a configuração padrão do Tableau Agent sem conectar uma organização do Salesforce personalizada, você será conectado automaticamente a uma organização do Salesforce compartilhada e segura.Esta configuração padrão tem a Camada de confiança do Einstein e a IA generativa pré-habilitadas, garantindo proteção de dados imediata e pronta para uso.

Se você estiver conectado a uma organização do Salesforce configurada, a Camada de confiança do Einstein usa o mascaramento de dados baseado em padrões para proteger informações de identificação pessoal (PII) antes que os prompts sejam enviados ao LLM.

A Camada de confiança do Einstein é uma arquitetura de IA segura, integrada à plataforma Salesforce.É um conjunto de acordos, tecnologia de segurança e controles de dados e privacidade usados para manter sua empresa segura enquanto você explora soluções generativas de IA.

Como uma camada adicional de segurança, a camada de confiança do Einstein garante que o LLM esqueça tanto o prompt quanto a resposta imediatamente após o processamento.

Para saber mais, consulte [IA no Tableau e Confiança.](https://help.tableau.com/current/tableau/pt-br/tableau_gai_einstein_trust.htm)

## Usar o Tableau Agent para ajudar a visualizar seus dados

Com modelos de gráfico integrados, habilidades do Tableau e estreita integração com a superfície de criação do Tableau, o Tableau Agent foi projetado para acelerar o caminho dos dados brutos a informações significativas.

Com a janela do Tableau Agent aberta, use linguagem natural para criar visualizações, solucionar problemas em cálculos ou fazer brainstorming sobre a melhor maneira de contar sua história.

Solicite o gráfico desejado, como um gráfico de barras, de linhas, em cascata ou um gráfico de caixa.O agente escolhe um modelo correspondente (você verá “Modelo correspondente” no chat) e o vincula novamente à fonte de dados e aos campos.Não há uma galeria de modelos para navegar, porque apenas o agente pode usar os modelos.O Studio também pode usar indicadores (arquivos .tbm) da sua pasta Indicadores como modelos.

As habilidades do Tableau são instruções escritas para um tipo específico de tarefa.Encontre-as na Biblioteca de habilidades.O agente usa uma habilidade quando apropriado, ou você mesmo pode chamar uma com /skill-name.

### Acessar seu histórico de conversas

Use o histórico de conversa para continuar o trabalho anterior em vez de começar do zero a cada nova sessão.

1. Abra o Histórico de conversas no canto superior direito da janela do Agente.
2. Pesquise conversas antigas por tópico.
3. Inicie uma nova conversa quando quiser um contexto limpo.
4. Para evitar a duplicação de esforços, reutilize saídas e ativos anteriores sempre que apropriado.

O Tableau Agent pode se lembrar de detalhes entre conversas, como suas preferências e o contexto sobre o trabalho, e usa essas memórias para adaptar suas respostas.Não é possível visualizar ou gerenciar memórias na janela do Tableau Agent.O agente as grava em uma pasta em Meu repositório do Tableau: My Tableau Repository/Tableau Agent/.memories.

### Usar modos de agente

O Tableau Studio aceita diferentes formas de trabalho, dependendo da complexidade e da velocidade da tarefa.

#### Modo de planejamento

Use o modo de planejamento para tarefas mais longas, que exigem muito raciocínio ou uso intensivo de tokens.

- Melhor para análises em várias etapas e solicitações com maior ambiguidade.
- Incentiva o raciocínio deliberado do agente antes da ação.
- Útil quando se espera planejamento e refinamento iterativos.

#### Modo de execução automática

Usar o modo de execução automática

- O agente é executado com menos interrupções para fluxos de rotina.
- Ideal quando quiser uma execução de ponta a ponta mais rápida.
- Melhor combinado com uma configuração de projeto confiável e prompts claros.

### Usar habilidades

As habilidades do Tableau Studio são fluxos de trabalho reutilizáveis e recursos selecionados projetados para ajudar o Tableau Agent em tarefas especializadas no Tableau Studio.Em vez de concluir manualmente processos repetitivos ou complexos, como auditar a qualidade dos dados, solucionar problemas em cálculos com erro, revisar pastas de trabalho ou limpar planilhas duplicadas, você pode descrever suas metas usando linguagem simples.Em seguida, o Tableau Agent identifica e aplica automaticamente a habilidade certa diretamente no seu fluxo de trabalho de criação.

Existem duas categorias principais de habilidades: habilidades integradas e habilidades personalizadas.

#### Habilidades integradas

O Tableau Studio vem instalado com muitas habilidades criadas pelo Tableau para você começar.Estamos adicionando mais habilidades integradas com frequência.

#### Habilidades personalizadas

Para estender o Tableau Agent além de seus recursos padrão, você pode criar sua própria habilidade ou encontrar habilidades pré-criadas no Tableau Exchange que atendam ao seu trabalho específico.

### Editar uma mensagem anterior

Edite uma mensagem anterior para voltar a um ponto anterior na conversa e seguir uma direção diferente.Use esse recurso quando um caminho de prompt sair dos trilhos ou quiser comparar direções alternativas.

Editar uma mensagem altera apenas a conversa.Isso não desfaz as alterações que o agente fez na sua pasta de trabalho, portanto, quaisquer folhas, cálculos ou formatações que ele criou permanecem como estão.Para reverter as alterações da pasta de trabalho, use Desfazer no Tableau.

1. Na janela do Tableau Agent, focalize a mensagem que deseja alterar.
2. Selecione o ícone de edição (lápis).
3. Atualize a mensagem e selecione Enviar.Para descartar suas alterações, selecione Cancelar.

**Observação**: não é possível editar a primeira mensagem em uma conversa.Se precisar voltar tanto assim, inicie uma nova conversa em vez disso.