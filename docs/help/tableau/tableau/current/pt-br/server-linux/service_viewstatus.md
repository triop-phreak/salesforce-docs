---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 4a327b057a6bfcffa5af51f2594f782be17a47ccc1837b0260e4def55b832f83
title: Exibir o status de processos do servidor
collection: tableau
version: current
locale: pt-br
portal_url: https://docs.salesforce.com/tableau/current/pt-br/server-linux/service_viewstatus.md
canonical_url: https://help.tableau.com/current/server-linux/pt-br/service_viewstatus.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 5101ce37501f3a9a5597947eddbdf5535a89ba5150ffa297885ce9cdad4cc86d
description: View Tableau Server process status using TSM CLI or web UI.
---
[Pular para o conteúdo principal](#main-content)

# Exibir o status de processos do servidor

Para exibir o status do processo do servidor, execute um comando da CLI do TSM ou acesse a interface do usuário na Web ou as páginas de administração do TSM no Tableau Server.

## Exibição de status do processo com a CLI do TSM

Execute o seguinte comando:

`tsm status -v`

Este comando produz todos os processos configurados na instância e o status correspondente.

## Exibição de status do processo na interface do usuário na Web

Há duas localizações no Tableau Server ou no Tableau Services Manager (TSM) em que os administradores podem visualizar o estado dos processos do Tableau. Talvez você possa acessar um ou os dois locais, dependendo de como sua conta e servidor forem configurados. A maioria das informações de status de processo exibidas estão duplicadas nas duas páginas Status. Esta seção explica cada página e identifica quais são específicas para cada uma.

**Observação** As páginas de status exibidas em ambos os locais da interface do usuário na Web mostram um subconjunto dos processos totais configurados em um determinado nó. Para exibir todos os processos, execute o comando da CLI do TSM, `tsm status -v`.

- A página de status do Tableau Services Manager (TSM) é acessível no TSM e pode ser visualizada por administradores do TSM. Você deve poder fazer logon no TSM para visualizá-la. Para obter informações de logon no TSM, consulte [Fazer logon na interface do usuário na Web do Tableau Services Manager](https://help.tableau.com/current/server-linux/pt-br/sign_in_tsm.htm).
- A página de status do Tableau Server aparece na interface do usuário na Web do Tableau Server e é acessível para administradores do Tableau Server. Essa página inclui processos do Tableau Server, além de links para a documentação de solução de problemas caso um processo não esteja executando conforme o esperado. Se passar o cursor pelo indicador de status de um processo, uma dica de ferramente mostra o nome do nó e a porta onde o processo está sendo executado. A página de status do Tableau Server não mostra os processos do TSM. Para obter informações sobre o logon no Tableau Server como um administrador, consulte [Fazer logon na área de administração do Tableau Server](https://help.tableau.com/current/server-linux/pt-br/sign_in_server_admin.htm).

### Página de status do Tableau Services Manager (TSM)

A página de status do TSM mostra o estado dos processos de servidor, incluindo o Controlador TSM e o Servidor de licença. Esses dois processos não são exibidos na página de status do Tableau Server.

![Uma tabela que exibe o status dos processos em três nós do servidor.](/tableau/current/pt-br/server-linux/pt-br/Img/statusTSM.png)

Os possíveis indicadores de status estão listados na parte inferior da tabela:

![Cinco ícones de status do sistema: Ativo, Ocupado, Degradado, Erro e Parado.](/tableau/current/pt-br/server-linux/pt-br/Img/statusTSM-icons.png)

### Páginas de status do Tableau Server

![Status de processos do servidor.](/tableau/current/pt-br/server-linux/pt-br/Img/statusServer.png)

Os possíveis indicadores de status estão listados na parte inferior da tabela:

![Seis marcadores de status diferentes: ativo, ocupado, passivo, sem licença, inativo e status indisponível.](/tableau/current/pt-br/server-linux/pt-br/Img/statusServer-icons.png)

Quando o Tableau Server esiver funcionando corretamente, a maioria dos processos serão mostrados como Ativo, Ocupado ou Passivo (Repositório):

- **Ativo**—o processo está funcionando como planejado. Consulte o Armazenamento de arquivo em [Solucionar problemas dos processos do servidor](https://help.tableau.com/current/server-linux/pt-br/service_status_troubleshoot.htm) para obter detalhes a respeito de possíveis estados ativos.
- **Ocupado** — O processo está concluindo uma tarefa. Consulte o Armazenamento de arquivo e Repositório em [Solucionar problemas dos processos do servidor](https://help.tableau.com/current/server-linux/pt-br/service_status_troubleshoot.htm) para obter mais informações.
- **Passivo** — O repositório está no modo passivo, ou um processo não pode receber tráfego. Consulte o Repositório e Index and Search Server em [Solucionar problemas dos processos do servidor](https://help.tableau.com/current/server-linux/pt-br/service_status_troubleshoot.htm) para obter mais informações.
- **Não licenciado** — O processo não é licenciado.
- **Inativo** —o processo está inoperante. As implicações variam, dependendo do processo.
- **Status indisponível** — O Tableau Server não conseguiu determinar o status do processo.

Se houver informações adicionais, uma mensagem será exibida sob o ícone de status e links para a documentação adequada:

![O arquivo está pronto para remoção.](/tableau/current/pt-br/server-linux/pt-br/Img/status_filestore_ready.png)

**Observação:** o Tableau Server foi projetado para ser autocorretivo. Se um serviço ou processo parar de responder ou falhar, o Tableau Server tentará reiniciá-lo. Isso pode levar de 15 a 30 minutos para ser concluído. Por isso, reagir imediatamente a alertas de serviço ou processo pode ser contraproducente, especialmente em uma instalação com serviços redundantes que podem lidar com solicitações durante a reinicialização.

Para obter mais informações sobre como solucionar problemas de status do processo, consulte [Solucionar problemas dos processos do servidor](https://help.tableau.com/current/server-linux/pt-br/service_status_troubleshoot.htm).

### Nó externo

Alguns processos podem ser configurados fora do Tableau Server. Por exemplo, o Armazenamento de arquivos pode ser configurado em um SAN ou NAS, o repositório pode ser implantado em uma instância AWS RDS. Nesses casos, a página de status do Tableau Server mostra esses processos no **Nó externo** com o status **E** e a página de status do Tableau Services Manager (TSM) mostra esses processos no **nó externo** com uma marca de verificação para indicar que o processo está configurado externamente.

**Página de status do Tableau Server Manager (TSM) mostrando o Armazenamento de arquivos conforme configurado fora do Tableau Server:**

![Janela de status do Tableau Server Manager com armazenamento de arquivos externo selecionado.](/tableau/current/pt-br/server-linux/pt-br/Img/tsm-status-external-file-store.png)

**Página de status do Tableau Server mostrando o Armazenamento de arquivos conforme configurado fora do Tableau Server:**

![Uma tabela mostra o estado atual dos processos do Tableau Server.](/tableau/current/pt-br/server-linux/pt-br/Img/server-status-external-file-store.png)

## Outros artigos nesta seção