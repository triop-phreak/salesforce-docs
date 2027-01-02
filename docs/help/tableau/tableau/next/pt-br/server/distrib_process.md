---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 84f5fb0005f22263554368672b288affd2700543f3337560baf6ce62ee033a00
title: Limites de processo do servidor
collection: tableau
version: next
locale: pt-br
portal_url: https://docs.salesforce.com/tableau/next/pt-br/server/distrib_process.md
canonical_url: https://help.tableau.com/v0.0/server/pt-br/distrib_process.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 0bf25635f13e6028a6110d58a2709ec2cfa700fb59a8bf51238e366c6943e432
description: Change server process instance limits using the service.max_procs configuration option.
---
[Pular para o conteúdo principal](#main-content)

# Limites de processo do servidor

Quando você reconfigura os processos do Tableau Server, há um limite na quantidade que você pode aumentar o número de instâncias de processo. Por padrão, o limite é definido para oito. Se o seu computador tiver RAM e núcleos de CPU suficientes e você quiser ir além deste limite, é possível alterar o limite usando a opção de configuração `service.max_procs`. Para cada instância de processo, o Tableau recomenda que o computador executando o processo tenha pelo menos 1 GB de RAM e 1 núcleo de CPU lógico.

Para alterar o número máximo de processos permitidos:

1. Digite o seguinte comando, onde `number` é o número máximo de instâncias de processo que você deseja permitir:
    
    `tsm configuration set -k service.max_procs -v <number>`
    
    Por exemplo:
    
    `tsm configuration set -k service.max_procs -v 10`
2. Em seguida, digite:
    
    `tsm pending-changes apply`
    
    Se as alterações pendentes exigirem uma reinicialização do servidor, o comando `pending-changes apply` exibirá um prompt para que você saiba que ocorrerá uma reinicialização. Esse prompt será exibido mesmo que o servidor esteja parado, porém, nesse caso, não há reinicialização. Cancele o prompt com a opção `--ignore-prompt`, mas isso não altera o comportamento de reinicialização. Se as alterações não exigirem uma reinicialização, elas serão aplicadas sem um prompt. Para obter mais informações, consulte [tsm pending-changes apply](https://help.tableau.com/v0.0/server/pt-br/cli_pending-changes.htm#pending-changes-apply).