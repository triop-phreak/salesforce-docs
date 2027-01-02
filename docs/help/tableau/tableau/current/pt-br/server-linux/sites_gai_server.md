---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: ff3cedd3a4244500a0e567714ef82176ccb7a52cd90e3edb59b60cf0a7dbe3ab
title: Ativar a IA no Tableau para seu site
collection: tableau
version: current
locale: pt-br
portal_url: https://docs.salesforce.com/tableau/current/pt-br/server-linux/sites_gai_server.md
canonical_url: https://help.tableau.com/current/server-linux/pt-br/sites_gai_server.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 84174167c84cafda51e776c3d1d8e98e75f437dcd849e2449480dd2171ba9e9b
description: Turn on AI in Tableau for your Tableau Server site.
products:
  - Tableau Server
---
[Pular para o conteúdo principal](#main-content)

# Ativar a IA no seu site do Tableau Server

_Azure compatível com o Tableau Server versão 2025.3 e posterior._

**Observação**: não é necessária capacidade adicional para ambientes baseados em núcleo ao usar o Tableau Agent no Tableau Server.

Para obter informações sobre como configurar o Tableau Agent para o Tableau Cloud, consulte [Ativar a IA no seu site do Tableau Cloud](https://help.tableau.com/current/online/pt-br/setup_tabAI_site_setting.htm).

Como administrador do Tableau Server, você pode configurar recursos de IA generativa para seu site.A habilitação da IA no Tableau permite que os usuários interajam com o Tableau Agent na criação na Web, no Tableau Prep e nos painéis (versão 2026.3 e posterior) para simplificar a análise de dados, criar cálculos e aprender sobre seu painel, obter informações e fazer perguntas sobre seus dados.

A partir da versão 2025.3, o Tableau Server oferece suporte à conexão diretamente com modelos de IA e, a partir da versão 2026.3, você também pode encaminhar solicitações por meio de um Gateway personalizado (Beta).

Para obter mais informações sobre acessibilidade do Tableau Agente consulte os seguintes recursos:

- [Criar exibições e explorar dados com o Tableau Agent](https://help.tableau.com/current/pro/desktop/pt-br/desktop_einstein.htm)
- [Criar fluxos do Tableau Prep com o Tableau Agent](https://help.tableau.com/current/prep/pt-br/prep_einstein.htm)
- [Tableau Agent em painéis (Beta)](https://help.tableau.com/current/pro/desktop/pt-br/dashboard_narratives_overview.htm)

## Considerações

A IA no Tableau no Tableau Server depende da conexão e do uso de seu próprio provedor de LLM.Ao configurar a IA no Tableau para o Tableau Server, considere o seguinte:

### PII e segurança de dados

Ao contrário do Tableau Cloud, no Tableau Server, a IA no Tableau se conecta diretamente da implantação do Tableau Server ao provedor de LLM selecionado ou por meio de um gateway personalizado (versão 2026.3 e posterior).Suas solicitações não usam a camada de confiança do Einstein e seus recursos de governança de dados associados, incluindo mascaramento de PII integrado.O Tableau envia sua pergunta de usuário e uma pequena amostra aleatória de valores por campo para sua conta do provedor de LLM.Para obter mais informações, consulte [IA no Tableau e confiança](https://help.tableau.com/current/tableau/pt-br/tableau_gai_einstein_trust.htm).

### Fatura

Ao se conectar ao Tableau Agent no Tableau Server, você usará sua própria instância do provedor de LLM.Como seus dados estão fluindo por essa conexão dedicada, suas solicitações não passam pela camada de confiança do Einstein nem incorrem em qualquer cobrança associada.Seu uso será cobrado diretamente, de acordo com seu contrato de provedor de LLM específico.

### Conformidade empresarial

Em vez de se conectar diretamente ao seu provedor de LLM, a partir da versão 2026.3 do Tableau Server, você pode configurar um Gateway personalizado (Beta).Isso permite rotear o tráfego de IA para o modelo de sua escolha e aplicar políticas como registro personalizado, limitação de taxa e políticas de rede de confiança zero.

Para oferecer suporte ao rastreamento e auditoria de uso, o Tableau envia a identidade do usuário solicitante para seu gateway como cabeçalhos HTTP personalizados em cada `/chat/completions` e `/embeddings` solicitação para que você possa medir o uso e a população de usuários ativos diretamente do que o gateway recebe, sem depender de registros do Tableau Server.

**Observação**: a identidade é carregada nos cabeçalhos da solicitação, não no corpo.Nesta versão Beta, o corpo da solicitação usa uma especificação de API personalizada, que não tem campo de usuário.Agregue seus registros nos cabeçalhos, não na carga útil.

Para Beta, você precisará adicionar um gateway intermediário que esteja em conformidade com a especificação da API Beta para que seu gateway de LLM possa consumir solicitações do Tableau Agent.Para obter mais informações, consulte [https://github.com/tableau/rest-api-samples/tree/master/llm-open-connector-beta](https://help.tableau.com/current/server-linux/pt-br/%3Chttps://github.com/tableau/rest-api-samples/tree/master/llm-open-connector-beta \(em inglês\)>).

O Tableau inclui os seguintes cabeçalhos de solicitação de identidade do usuário:

<table style="width: 100%;" class="simple-table"><colgroup><col><col></colgroup><tbody><tr><td><b>Cabeçalho de solicitação</b></td><td><b>Descrição</b></td></tr><tr><td><code>Tableau-User</code></td><td>O nome de exibição do usuário</td></tr><tr><td><code>Tableau-UserEmail</code></td><td>O e-mail de usuário</td></tr><tr><td>T<code>ableau-SiteName</code></td><td>O nome do site no Tableau</td></tr><tr><td><code>Tableau-LLMModel</code></td><td>O modelo que está sendo invocado</td></tr></tbody></table>

**Pesquisa de melhor esforço**: o rastreamento requer uma pesquisa bem-sucedida.Por exemplo `Tableau-UserEmail` é uma pesquisa de melhor esforço.Se esse cabeçalho não estiver presente e for omitido com base na configuração do servidor, a pesquisa falhará, mas a solicitação ainda será bem-sucedida.Para obter um rastreamento preciso, crie suas estatísticas de uso/usuário ativo usando um cabeçalho que está sempre presente, como `Tableau-User`.

## Pré-requisitos para habilitar a IA no Tableau Server

Para configurar e ativar o Tableau Agent para o Tableau Server, você precisará do seguinte:

- Função de administrador no Tableau Server.A configuração de site da IA no Tableau é específica do site e, quando ativada, permite que todos os usuários com acesso a esse site usem o recurso de IA.
- Conta de provedor de LLM ativa ou endpoint de Gateway personalizado.Dependendo do nosso método de autenticação, uma implantação ativa com chaves de API, URLs de endpoint ou credenciais OAuth
- Sua chave de API.Você precisará disso para conectar o Tableau Server ao seu OpenAI, provedor de LLM do Azure OpenAI ou seu gateway personalizado ao usar o modo de autenticação de chave de API.Recomendamos seguir as práticas recomendadas de segurança padrão e alternar a chave da API regularmente.
- Se você estiver usando o Azure OpenAI, um modelo de bate-papo/preenchimento e incorporaçãos implantado no Azure.
- Os modelos de LLM que o Tableau Agent utilizará para realizar tarefas como compreender as solicitações dos usuários e retornar resultados relevantes.A partir da versão 2026.3, se você estiver usando uma conexão direta do OpenAI, poderá aceitar os padrões sugeridos.Você também pode selecionar seus próprios modelos.Se estiver usando o Azure OpenAI ou uma conexão de gateway personalizada, você precisará selecionar seus modelos.
    
    O Tableau recomenda os seguintes modelos para obter melhores resultados:
    
    - Entender as solicitações dos usuários (modelo de tarefa pequena/ rápida): gpt-4o-ini ou posterior
    - Executar tarefas analíticas (raciocínio complexo ou modelo grande): gpt-4o ou posterior ou Claude Sonnet 4.6 ou posterior
    - Contexto de dados do processo (modelo de inserção): text-embedding-3-small ou modelo de incorporação pequeno semelhante compatível com seu provedor de LLM.
- Se você estiver usando um proxy de encaminhamento com o Tableau Server, precisará configurá-lo para comunicação com o LLM.Para obter detalhes, consulte [Configurar um proxy de encaminhamento](#configure_fwd_proxy) abaixo.

## Conexões suportadas

<table style="width: 100%;"><colgroup><col><col><col></colgroup><tbody><tr><td><b>Tipo de conexão</b></td><td><b>Host/provedor compatível</b></td><td><b>Modos de autenticação compatíveis</b></td></tr><tr><td><b>OpenAI</b></td><td>API da OpenAI</td><td>Chave de API</td></tr><tr><td><b>Azure OpenAI</b> (Tableau Server versão 2026.2 e posteriores)</td><td>Serviço OpenAI para Microsoft Azure</td><td>Chave de API</td></tr><tr><td><b>Custom Gateway (beta)</b> (Tableau Server versão 2026.3 e posteriores)</td><td>Qualquer modelo</td><td>Sem autenticação, chave de API, OAuth</td></tr></tbody></table>

## Recursos disponíveis

Os recursos de IA no Tableau a seguir estão disponíveis no Tableau Server:

- Criação na Web do Tableau: cria visualizações ou conclui tarefas para você usando uma interface de usuário conversacional: permitir que os usuários explorem dados, criem visualizações e cálculos conheçam informações com a assistência do Tableau Agent na criação na Web do Tableau Server e no Tableau Desktop (versão 2025.3 e posteriores).Para obter mais informações sobre o Tableau Agent, consulte [Explorar seus dados com o Tableau Agent](https://help.tableau.com/current/online/pt-br/web_author_einstein.htm).
- Tableau Agent em painéis (Beta): requer o Tableau Server+.Não disponível se estiver usando um gateway personalizado com autenticação OAuth.Você deve aceitar o beta para ativar esse recurso.Permita que consumidores e autores do painel obtenham rapidamente uma visão geral sobre seu painel ou informações sobre as visualizações em seu painel.Eles também podem fazer perguntas sobre seus dados usando o Dashboard Q&A.Como autor de painel, você pode ativar ou desativar cada recurso no nível do painel.Você também pode configurar o Dashboard Insights para incluir ou excluir determinadas planilhas ou se concentrar apenas em alguns tipos de informações.Para obter mais informações, consulte [Tableau Agent em painéis (beta)](https://help.tableau.com/current/pro/desktop/pt-br/dashboard_narratives_overview.htm).
    
    **Observação**: o Tableau Agent em Painéis exige que os usuários tenham o Acesso à IA e os recursos de permissão Consultar dados completos em todas as pastas de trabalho onde desejam usar o Tableau Agent.A permissão Consultar dados completos garante que o Tableau Agent tenha acesso aos dados subjacentes necessários para funcionar.Para obter mais informações, consulte [Permissões](https://help.tableau.com/current/online/pt-br/permissions.htm#DashboardAgent).
- Tableau Agent no Tableau Prep: sugere etapas para limpar e transformar seus dados: permitir que os usuários limpem seus dados, criem campos calculados e criem fluxos com a ajuda do Tableau Agent.Esse recurso está disponível na criação na Web do Tableau Prep no Tableau Server e no Tableau Prep Builder (versão 2025.3 e posteriores).Para obter mais informações sobre o Tableau Agent no Tableau Prep, consulte [Criar fluxos do Tableau Prep com o Tableau Agent](https://help.tableau.com/current/prep/pt-br/prep_einstein.htm).

## Configurar IA no Tableau

As etapas para configurar a IA no Tableau e as informações que você precisa inserir são diferentes, com base no provedor de LLM selecionado.A configuração de um provedor de LLM diferente por site é aceita.

### Etapa 1: conectar-se ao provedor do LLM ou ao Gateway personalizado

1. Entre no Tableau Server como administrador de servidor.
2. No site onde você deseja ativar os recursos generativos de IA, selecione Configurações.
3. Na IA no Tableau, clique em Conectar.
    
    ![A configuração do site do Tableau Server para se conectar a um provedor de LLM.](/tableau/current/pt-br/server-linux/pt-br/Img/tab_gai_server_connect_264.png)
4. Na caixa de diálogo Conectar-se ao LLM, selecione seu provedor no menu suspenso de provedor de LLM.
    
    ![A caixa de diálogo Conectar-se ao LLM no Tableau Server mostrando as opções do provedor de modelo de LLM.](/tableau/current/pt-br/server-linux/pt-br/Img/tab_gai_server_connect_dropdown_264.png)
5. Base na sua seleção, faça o seguinte:
    
    - OpenAI: insira a sua Chave de API.
    - Azure OpenAI: insira a sua Chave de API e Nome do recurso.
        
        **Observação**: é possível encontrar o nome do recurso no portal do Azure OpenAI, na URL do endpoint do Azure OpenAI.Por exemplo, se a sua URL for “https://acme-jsmith.openai.azure.com/”, o nome do recurso será “acme-jsouza”.Para obter ajuda para solucionar problemas, consulte [Solucionar problemas de integração do Azure OpenAI](#Troubleshoot).
    - Gateway personalizado (beta): aceite o aviso de isenção de responsabilidade para optar pela versão Beta.
        
        - Insira a URL de gateway personalizado (por exemplo: https://gateway.example.com/v1).
            
            **Observação**: certifique-se de usar a versão correta para a URL do seu gateway personalizado.
        - Selecione o modo Autenticação:
            
            - Sem autenticação: selecionar quando o gateway estiver protegido por meio de regras de rede interna (por exemplo, lista de permissões de IP ou perímetro VPC/VPN).
            - Chave de API: insira o token/chave exigido pelo gateway de API interno.
            - OAuth: fornecer os detalhes necessários do cliente OAuth:
                
                - ID do cliente e segredo do cliente: credenciais de aplicativo geradas pelo provedor de identidade.
                - URL de redirecionamento: o endpoint de retorno de chamada exigido pelo Tableau Server.Insira uma URL válida que termine com `/auth/add_oauth_token` (exemplo: `https://<your-server-name>/auth/add_oauth_token`).Se estiver usando HTTP em vez de HTTPS, o nome de domínio deve ser `localhost`.
                - Arquivo de configuração do OAuth: carrega um arquivo de configuração XML personalizado configurado para seu IDP.Para obter mais informações, consulte [Elementos XML](https://tableau.github.io/connector-plugin-sdk/docs/oauth#xml-elements) na SDK de Conector do Tableau.
6. Clique em Conectar.

### Etapa 2: definir as configurações do modelo

Se estiver usando OpenAI, selecione os modelos recomendados (selecionados por padrão) e clique em Aplicar.O Tableau recomenda esses modelos para o desempenho ideal.Os modelos são atualizados automaticamente sempre que o Tableau altera o modelo recomendado.

Se você estiver usando o Azure OpenAI ou um Gateway personalizado, precisará selecionar seus modelos.Para o Azure OpenAI, os modelos selecionados devem primeiro ser implantados e nomeados.Seja qual for o nome usado para o modelo implantado, é o mesmo nome que você digitará nos campos de modelo.Em seguida, você pode inserir esse nome no campo.

Os modelos selecionados manualmente também devem ser mantidos por você, e a configuração atualizada quando os modelos não são mais compatíveis para evitar que os usuários percam o acesso ao Tableau Agent.

1. Clique em Editar modelos.
2. Na caixa de diálogo Configurações do modelo, selecione ou insira as IDs de modelo específicas fornecidas por seu host ou gateway de LLM:
    
    - Entender as solicitações dos usuários: selecione ou insira o identificador de modelo pequeno (por exemplo, gpt-4o-ini ou posterior).
    - Criar visualizações, campos calculados e criar fluxos: selecione ou insira o identificador do modelo de rascunho primário (por exemplo, gpt-4o ou cláusula Solnet 4.6).
    - Contexto de dados do processo: selecionar ou inserir o identificador do modelo de inserção (por exemplo, text-embedding-3-small).
        
        ![Caixa de diálogo de configurações de modelo para o Tableau Server.](/tableau/current/pt-br/server-linux/pt-br/Img/tab_gai_server_models_264.png)
3. Clique em Aplicar.

### Etapa 3: ativar recursos de IA para usuários

**Observação**: o Tableau Agent em Painéis requer o Tableau Server versão 2026.3 ou posterior, Tableau Server+ e não está disponível se usar um gateway personalizado com autenticação OAuth.

1. Em Configurações de IA por recurso, clique em Ativar para cada recurso que você deseja disponibilizar para os usuários neste site (Tableau Agent na criação na Web, Tableau Agent no Tableau Prep, Tableau Agent em painéis (Beta)).
2. Clique no botão Salvar na parte superior da página Configurações.
    
    ![Configuração da IA no Tableau no site para o Tableau Server.](/tableau/current/pt-br/server-linux/pt-br/Img/tab_gai_server_AI_site_setting_264.png)

## Experiência de autenticação do usuário final (gateways OAuth)

Quando um gateway personalizado é configurado usando OAuth, os usuários finais que acessam o Tableau Agent serão solicitados a entrar no gateway LLM e permitir o acesso ao Tableau Agent.

1. Ao abrir o Tableau Agent em uma pasta de trabalho ou sessão de criação, após digitar uma pergunta, o painel do agente será exibido Entrar para o Gateway do LLM.
2. Clicar em Entrar O abre a tela de logon do Provedor de identidades/OAuth da sua organização em uma janela do navegador separada.
3. Uma vez autenticado, o usuário é redirecionado de volta ao Tableau e pode interagir com o Tableau Agent.

## Configurar um proxy de encaminhamento

Se o Tableau estiver configurado para usar um proxy de encaminhamento para se conectar à Internet, você pode configurar o Tableau Server para usar o host proxy e as configurações de porta para entrar em contato com o LLM.

Use o comando [tsm configuration set](https://help.tableau.com/current/server/pt-br/cli_configuration_tsm.htm#TSMSet) para fazer as alterações.

- Para hosts proxy HTTPS, use os seguintes pares de chave-valor:
    
    `-k tomcat.https.proxyHost -v host.domain`
    
    `-k tomcat.https.proxyPort -v port_number`
    
    Por exemplo, se o seu servidor proxy estiver em https://proxy.example.lan:8443, em seguida, execute os seguintes comandos:
    
    `tsm configuration set -k tomcat.https.proxyHost -v proxy.example.lan`
    
    `tsm configuration set -k tomcat.https.proxyPort -v 8443`
    
    `tsm pending-changes apply`
    
    Isso reiniciará o Tableau Server.Esteja ciente disso ao configurar o ambiente de produção.
- Para hosts proxy HTTP, use os seguintes pares de chave-valor:
    
    `-k tomcat.http.proxyHost -v host.domain`
    
    `-k tomcat.http.proxyPort -v port_number`
    
    Depois de definir essas chaves, execute
    
    `tsm pending-changes apply`
    
    Isso reiniciará o Tableau Server.Esteja ciente disso ao configurar o ambiente de produção.

## Solucionar problemas de integração do Azure OpenAI

Se encontrar erros ao configurar ou se conectar ao Azure OpenAI para o Tableau Agent, use as seguintes etapas para testar o acesso à rede, verificar os nomes de implantação e resolver códigos de erro comuns da API.

### Verificar a conectividade de rede e o acesso à API

Execute comandos curl diretamente de um terminal ou prompt de comando na máquina host do Tableau Server para verificar se as políticas de segurança de rede, proxies e certificados permitem a comunicação de saída para o Azure.

#### Testar descoberta de modelo

Use o seguinte comando curl para verificar se o Tableau Server pode acessar o endpoint do seu recurso do Azure e listar modelos:

**Observação**: é possível encontrar o nome do recurso no portal do Azure OpenAI, na URL do endpoint do Azure OpenAI.Por exemplo, se a sua URL for “https://acme-jsmith.openai.azure.com/”, o nome do recurso será “acme-jsouza”.

**Windows**

Comando do PowerShell:

$env:RESOURCE\_NAME ="<RESOURCE\_NAME>"
$env:API\_KEY ="<YOUR\_API\_KEY>"

curl.exe -sS -i "https://$env:RESOURCE\_NAME.openai.azure.com/openai/v1/models"\`
-H "api-key: $env:API\_KEY" 

**macOS**

curl -sS -i
"https://<RESOURCE\_NAME>.openai.azure.com/openai/v1/models" \\
	-H "api-key: <YOUR\_API\_KEY>"

#### Testar conclusões de conversa (inferência)

Use o seguinte comando curl para verificar se sua implantação específica pode gerar respostas:

**Windows**

Comando do PowerShell:

$env:RESOURCE\_NAME ="<RESOURCE\_NAME>"
$env:API\_KEY ="<YOUR\_API\_KEY>"
$env:DEPLOYMENT\_NAME ="<DEPLOYMENT\_NAME>

curl.exe -sS -i -X POST
"https://$env:RESOURCE\_NAME.openai.azure.com/openai/v1/chat/completions" \`
-H "Content-Type: application/json" \`
-H "api-key: $env:API\_KEY"	\`		
--% -d "{\\"model\\": \\"%DEPLOYMENT\_NAME%\\", \\"messages\\": \[{\\"role\\": \\"user\\", \\"content\\": \\"Test connection\\"}\], \\"max\_completion\_tokens\\": 100}"

**macOS**

curl -sS -i -X POST
"https://<RESOURCE\_NAME>.openai.azure.com/openai/v1/chat/completions" \\
	-H "Content-Type: application/json" \\
	-H "api-key: <YOUR\_API\_KEY>" \\
	-d '{
		"model": "<DEPLOYMENT\_NAME>",
		"messages: \[
		  {"role": "user", "content": "Test connection"}
		\],
		"max\_completion\_tokens": 100
	  }'

### Confirmar o nome da implantação versus o nome do modelo base

Um erro comum de configuração é inserir o nome do modelo base (por exemplo, gpt-4o) nas Configurações do site do Tableau em vez do nome de implantação personalizado do Azure (por exemplo, tableau-gpt-4o).

- **Nome do modelo base**: o modelo LLM subjacente fornecido pela OpenAI (por exemplo, gpt-4o, text-embedding-3-large).
- **Nome de implantação do Azure**: o alias personalizado atribuído ao modelo quando criado no Azure OpenAI Studio ou no Azure AI Foundry.

> [!IMPORTANT]
> 
> **Importante**: sempre insira o nome exato da implantação nas Configurações do site do Tableau, tanto para modelos de conversa quanto de incorporação.Certifique-se de que a versão do modelo atribuída à implantação seja compatível com o Tableau Server.

### Códigos de erro e soluções comuns

Encontre soluções para erros comuns.

- **HTTP 500/UNKNOWN\_ERROR**: falha ao obter os modelos
    
    - **Causa provável**: problema de acesso à rede, endpoint configurado incorretamente ou bloqueio de certificado na máquina host.
    - **Ação**: execute o comando curl descrito na seção [Testar descoberta de modelo](#Test_model_discovery) a partir do host do Tableau Server.Verifique as configurações de proxy/firewall e inspecione a saída do tsm e os registros de back-end do servidor.
        
        **Recursos adicionais**:
        
        - [tsm security](https://help.tableau.com/current/server/pt-br/cli_security_tsm.htm)
        - [Serviço de exploração do conteúdo do Tableau Server](https://help.tableau.com/current/server/pt-br/server_process_content-exploration.htm)
- **HTTP 404**: DeploymentNotFound
    
    - **Causa provável**: o nome da implantação fornecido nas configurações não existe no seu recurso do Azure.
    - **Ação**: verifique se está usando o nome de implantação personalizado do Azure (por exemplo: tableau-gpt-4o) em vez do nome do modelo base (por exemplo: gpt-4o).
- **HTTP 401/403**: não autorizado/proibido
    
    - **Causa provável**: a chave de API não é válida ou as permissões de função do Azure RBAC estão ausentes.
    - **Ação**: verifique a chave de API nas Configurações do site do Tableau Server.Certifique-se de que a chave ou identidade gerenciada tenha permissões ativas para o recurso do Azure OpenAI.