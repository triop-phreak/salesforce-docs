---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: b66468b0ec19c79e57532c9c4590e159113d8e111e85705d6fba96959b837647
title: Solucionar problemas de status desconhecido dos processos do Tableau Server
collection: tableau
version: current
locale: pt-br
portal_url: https://docs.salesforce.com/tableau/current/pt-br/server-linux/rmt-troubleshoot-tableau-server-processes.md
canonical_url: https://help.tableau.com/current/server-linux/pt-br/rmt-troubleshoot-tableau-server-processes.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 7912dee49ed4e480c7a86be97b1374d0a2164dacb9e15baf045fa81e16bbf72d
description: Troubleshoot unknown status of Tableau Server processes in RMT.
products:
  - Tableau Advanced Management
---
[Pular para o conteúdo principal](#main-content)

# Solucionar problemas de status desconhecido dos processos do Tableau Server

Em determinadas condições, você pode ver que o status de um processo do Tableau Server relatado como **Unknown**. Isso geralmente ocorre devido a uma alteração na configuração do processo no Tableau Server que ainda não foi atualizada no Resource Monitoring Tool do Tableau.

**Observação:** após atualizar qualquer configuração, pode demorar alguns minutos para atualizar o status relatado pelo Resource Monitoring Tool. Por padrão, o Resource Monitoring Tool verifica o status do Tableau Server a cada 15 segundos, mas pode ser mais longo se você o configurou para verificar com menos frequência.

Utilize as seguintes etapas de solução de problemas para resolver isso:

## Etapa 1: verificar as configurações do ambiente do Tableau Server

O Resource Monitoring Tool conecta-se ao Tableau Server para monitoramento e coleta de dados. Se o Tableau Server for atualizado, ou as credenciais do Tableau Server expirarem, Resource Monitoring Tool não conseguirá monitorar como esperado.

Para confirmar se o Resource Monitoring Tool é capaz de se conectar ao Tableau Server:

1. Go to **Admin** > **Environments list** page.
2. Edite o ambiente que ocorre o problema.
3. Confirme se a versão selecionada do Tableau Server está correta. Ao atualizar o Tableau Server, talvez seja necessário atualizar a versão no Resource Monitoring Tool.
4. Teste a conexão da API REST do Tableau Server usando o botão “Testar conexão”.
    
    Como opção, teste a conexão do repositório do Tableau usando o botão “Testar conexão”.

## Etapa 2: atualizar as máquinas e os processos do Tableau Server

Para monitorar corretamente um Tableau Server, o Resource Monitoring Tool precisa ser configurado com um registro completo dos nomes de máquina e das portas de processo do Tableau Server. Essas informações são automaticamente coletadas ao criar um novo ambiente, mas podem ser atualizadas manualmente se a configuração do Tableau Server for alterada.

1. Vá para a página **Administrador** > **Ambientes**.
2. Edite o ambiente que ocorre o problema.
3. Confirme se a lista de **Servidores** contém o nó/gateway inicial do Tableau Server, bem como todas as máquinas de nó adicionais.
4. Siga as etapas abaixo para confirmar se cada servidor está configurado corretamente.

## Etapa 3: atualizar o nome da máquina

1. Abra esta URL do Tableau Server: _http://<sua URL do TableauServer>/admin/systeminfo.xml_.
2. Compare e atualize a configuração do Resource Monitoring Tool com esta página para garantir que ela esteja atualizada:
    - Atualize o nome de host do servidor para corresponder exatamente ao valor de atributo <machine name="{HOST NAME}" />.

## Etapa 4: entrar em contato com o suporte

Se, após seguir as etapas acima, o problema ainda não for resolvido, contate o [suporte ao cliente do Tableau](https://www.tableau.com/pt-br/support).

## A página de detalhes da sessão VizQL diz que o processo VizQL é desconhecido

As solicitações HTTP de uma exibição do Tableau são vinculadas ao processo VizQL (o VizQL PID real) que bloqueou pela última vez a ID da sessão VizQL da solicitação.

Em alguns casos, podemos não encontrar um processo VizQL correspondente (PID). Nesses casos, você verá uma mensagem na página de detalhes da sessão de exibição dizendo que o processo VizQL é desconhecido.

Isso pode acontecer em alguns casos raros:

- O cluster do Tableau foi modificado com a adição de uma nova instância de trabalho do VizQL.
- O Tableau ajusta o número da porta do processo VizQL para evitar um conflito com outro processo.

Se isso acontecer, entre no Resource Monitoring Tool e navegue até a tela do administrador do ambiente. Você desejará verificar as definições de processo dos servidores. Verifique se os processos VizQL foram definidos nos servidores esperados e com os números de porta corretos.

## Quem pode fazer isso

Para solucionar problemas nos processos do Tableau Server, você precisa ser um administrador do Tableau Server e do Resource Monitoring Tool.