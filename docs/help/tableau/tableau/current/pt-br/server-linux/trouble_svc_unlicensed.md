---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 13191ba19a41d998a098442de9c67bdd7842b80cc9aad2bb8e6e07ea97940160
title: Manipular um processo do Server não licenciado
collection: tableau
version: current
locale: pt-br
portal_url: https://docs.salesforce.com/tableau/current/pt-br/server-linux/trouble_svc_unlicensed.md
canonical_url: https://help.tableau.com/current/server-linux/pt-br/trouble_svc_unlicensed.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 6fadfdcef14d4e92069af7c3a7cdbbe97b893390292fa47d47e02e50c0290f50
description: Handle an unlicensed server process on Tableau Server.
---
[Pular para o conteúdo principal](#main-content)

# Manipular um processo do Server não licenciado

Há vários indicadores de status na página Status do Tableau Server que o ajudam a compreender o estado dos processos do Tableau Server. Uma caixa de status de cor laranja, "Não licenciado", indica que um dos processos do Server não pode recuperar informações de licença do Tableau Server.

Na imagem abaixo, um dos processos VizQL não tem licença:

![Uma tabela mostra o estado atual dos processos do Tableau Server.](/tableau/current/pt-br/server-linux/pt-br/Img/server_status_orange.png)

Vários motivos podem levar um processo a não acessar essas informações de licenciamento. Por exemplo, podem existir problemas de rede impedindo que um processo em execução em um nó adicional se comunique com o serviço de licença no nó inicial. Também é possível que o processo sem licença esteja recebendo mais solicitações do que pode aceitar em um momento específico e, assim, não consiga lidar com a solicitação de licenciamento. O impacto para os usuários depende de qual processo é incapaz de confirmar sua licença, e se há outras instâncias do processo em um dos nós do servidor. No caso do processo VizQL não licenciado acima, alguns usuários podem ser capazes de acessar exibições enquanto outros não podem.

Para resolver o problema, [interrompa](https://help.tableau.com/current/server-linux/pt-br/cli_stop_tsm.htm#stop) e [inicie](https://help.tableau.com/current/server-linux/pt-br/cli_start_tsm.htm#start) o Tableau Server.