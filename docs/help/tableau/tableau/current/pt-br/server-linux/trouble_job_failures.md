---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: af31ecf6aee747dca67d9203f578e38b95d055ecd3ec34abcc985c80bdc2e1ad
title: Solucionar falhas de trabalho devido a falhas de serviço
collection: tableau
version: current
locale: pt-br
portal_url: https://docs.salesforce.com/tableau/current/pt-br/server-linux/trouble_job_failures.md
canonical_url: https://help.tableau.com/current/server-linux/pt-br/trouble_job_failures.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 9873e2bc7969ab1a55ceaa3384085b86a7ae45ffea1a82179df1ff8835a16904
description: Understand error messages for job failures caused by service failures.
---
[Pular para o conteúdo principal](#main-content)

# Solucionar falhas de trabalho devido a falhas de serviço

A partir do Tableau Server versão 2021.1, um novo conjunto de mensagens de erro ajuda você a entender quando os trabalhos falham devido a um problema com um serviço. Este tópico explica as mensagens e o que elas podem significar.

Uma mensagem de erro será exibida neste formato:

<nodeId>
<service>\_<instanceId>.<version>: <error>

Existem quatro categorias de erro:

- **Status ausente** - Se um serviço não puder informar o status, por exemplo, se um nó estiver inativo, se o tabadminagent não puder informar o status, ou se um serviço falhou de modo que resulte na não execução de serviços dependentes, isso aparecerá como um erro de "status ausente".
- **Falha ao atualizar a configuração** - Se um serviço não conseguir atualizar seu arquivo de configuração, isso aparecerá como um erro de "falha ao atualizar a configuração". Isso pode ocorrer durante atualizações, ao tentar aplicar alterações pendentes a novos serviços. Veja o log do aplicativo de controle do serviço,`<dataDir>\tabsvc\logs\<service>\control-<service>_<nodeId>-<instanceId>` para obter mais detalhes sobre o erro.
- **Falha ao alcançar o estado solicitado. Estado atual:<currentState>** - Se um serviço não puder ser instalado/removido/iniciado/parado, isso resultará em um erro "falha ao atingir o estado solicitado". Isso pode acontecer durante as atualizações quando novos serviços estão sendo instalados e os antigos removidos. Possíveis opções de <currentState> são: DEPLOY\_FAILED, INSTALL\_FAILED, DISABLE\_FAILED, ENABLE\_FAILED, CONFIGURE\_FAILED, UNINSTALL\_FAILED, REMOVE\_FAILED. Os mais comuns são: INSTALL\_FAILED, UNINSTALL\_FAILED e REMOVE\_FAILED. Veja o log do aplicativo de controle do serviço,`<dataDir>\tabsvc\logs\<service>\control-<service>_<nodeId>-<instanceId>` para obter mais detalhes sobre o erro.
- **Falha ao iniciar/parar. Status atual:<currentStatus>** - Isso ocorre se um serviço que deveria estar em execução for interrompido ou se um serviço que deveria estar parado continuar em execução. Valores possíveis em <currentStatus> são: ATIVO, OCUPADO, PASSIVO, NÃO LICENCIADO, INATIVADO, STATUS\_UNAVAILABLE e DEGRADED. Os três primeiros (ACTIVE, BUSY, PASSIVE) são considerados status "em execução". Os quatro últimos são um status "parado". Veja o log de serviço principal,`<dataDir>\tabsvc\logs\<service>\<service>_<nodeId>-<instanceId>.log`, para obter mais detalhes sobre o erro.

Um exemplo de mensagem de erro é:

This job failed due to unexpected error: 'ServiceOperationTimeoutException'
One or more services failed to reach their expected state.
node1:
     vizportal\_0.2021.4.0.0: Failed to reach requested state. Current state: INSTALL\_FAILED

A partir da versão 2021.3, uma mensagem de erro adicional foi adicionada para o segundo e terceiro tipos de erro que corresponderão aos erros encontrados nos logs do aplicativo de controle.