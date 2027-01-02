---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 67be0d43b5dcec0936eb2412e68a4fff124ea0bda9c4d819abb8d2d606629a6d
title: Drenar um cliente do Bridge no Linux antes do desligamento
collection: tableau
version: current
locale: pt-br
portal_url: https://docs.salesforce.com/tableau/current/pt-br/online/to_bridge_drain.md
canonical_url: https://help.tableau.com/current/online/pt-br/to_bridge_drain.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 1301bec5bcd475311bb11167802adca2da6ebbefc14197e06d4ae1ce4596d446
description: Understand the security design of Tableau Bridge.
products:
  - Tableau Cloud
---
[Pular para o conteúdo principal](#main-content)

# Drenar um cliente do Bridge no Linux antes do desligamento

Ao executar o Tableau Bridge no Linux em contêineres ou clusters, use o recurso de drenagem para concluir as atualizações de extração ativas antes de interromper o cliente.

A drenagem é opcional.Ative-a na configuração do cliente do Bridge.Quando a drenagem está habilitada, parar o contêiner de forma suave instrui o cliente a concluir o trabalho atual de extração da fonte de dados publicada e, em seguida, desligar, até um limite de tempo definido.Uma parada forçada (por exemplo, `docker kill` ou um `SIGKILL`) não drena.Interrompe o processo imediatamente.

Quando a drenagem está habilitada e um comando de parada suave é emitido, o cliente entra no estado de drenagem e para imediatamente de aceitar, enfileirar ou agendar novas tarefas de atualização de extração.O cliente continua processando todas as atualizações de extração de fontes de dados publicadas que estão atualmente em andamento ou já estão na fila.Se todas as atualizações em execução e na fila terminarem antes do tempo limite, o processo do Bridge será encerrado imediatamente.Se o tempo limite for atingido primeiro, o Bridge para de aguardar e é encerrado.As atualizações que ainda estavam em execução nesse ponto não são concluídas, e o Tableau Cloud as mostra como com falha para possam ser executadas novamente.Para evitar atualizações incompletas no desligamento, defina o tempo limite para ser maior do que a atualização típica mais longa.

Para obter informações gerais sobre o gerenciamento de clientes e pools do Bridge, consulte [Gerenciar pools](https://help.tableau.com/current/online/pt-br/to_bridge_manage.htm).Para problemas do cliente, consulte [Solucionar problemas do cliente do Tableau Bridge](https://help.tableau.com/current/online/pt-br/to_bridge_troubleshoot.htm).

## Pré-requisitos

Drenar um cliente do Bridge no Linux requer:

- Execução do cliente do Bridge no Linux na máquina ou na imagem do contêiner.
- Acesso de gravação ao arquivo JSON de configuração do cliente (`TabBridgeClientConfiguration.txt`, localizado na pasta Configuration do cliente).
- Interrupção do contêiner ou pod por meio do runtime ou orquestrador de contêiner (por exemplo, `docker stop`, `podman stop` ou exclusão ou redução de escala do pod do Kubernetes).
- Definição de um tempo limite de interrupção do contêiner (período de carência) que excede o tempo limite de drenagem configurado.Recomenda-se exceder o tempo limite de drenagem em alguns minutos para evitar atualizações interrompidas.Se o período de carência for menor que `drainingTimeOutInSeconds`, o runtime forçará a parada do contêiner antes que a drenagem termine e todas as atualizações em execução serão canceladas.

## Drenar o cliente

### Etapa 1: ativar a drenagem e definir um tempo limite

1. Abra o arquivo de configuração do cliente do Bridge no Linux (`TabBridgeClientConfiguration.txt`) da implantação.
2. Adicione ou edite um objeto `drainingSettings`.
    
    - Defina `enableDraining` como `true`.
    - Defina `drainingTimeOutInSeconds` como o tempo máximo em segundos que o cliente pode passar drenando antes de sair.Os valores permitidos são de 60 a 14.400 (1 minuto a 4 horas).Valores abaixo de 60 segundos são ajustados automaticamente para 60 segundos.Valores acima de 14.400 segundos (4 horas) são ajustados automaticamente para 14.400 segundos.Um aviso é registrado quando esse ajuste ocorre.
3. Salve o arquivo.
4. Reinicie ou reimplante o cliente do Bridge.

Exemplo

`{   "drainingSettings": {   "enableDraining": true,   "drainingTimeOutInSeconds": 1800   }   }`

Valor padrão quando o recurso não esté configurado:

<table class="table--plain"><colgroup><col style="width: 391px;"><col></colgroup><tbody><tr><th style="font-weight: bold;">Configuração</th><th style="font-weight: bold;">Padrão</th></tr><tr><td><code>enableDraining</code></td><td>false (drenagem desativada)</td></tr><tr><td><code>drainingTimeOutInSeconds</code></td><td>1.800 (30 minutos)</td></tr></tbody></table>

### Etapa 2: parar o cliente para iniciar a drenagem

A drenagem começa quando o processo do Bridge recebe um sinal `SIGTERM` ou `SIGINT`.Comandos como `docker stop`, `podman stop` e a exclusão de pods do Kubernetes enviam `SIGTERM` por você.Se executar o Bridge diretamente em um host em vez de em um contêiner, envie `SIGTERM` diretamente ao processo do Bridge para acionar a drenagem.

**Observação:** encerramentos forçados (como `docker kill`, `kill -9` ou definir um período de carência de `0`) enviam um sinal `SIGKILL`.O `SIGKILL` não pode ser tratado pelo aplicativo, o que ignora a drenagem e cancela imediatamente as atualizações de extração em execução.

Os períodos de carência padrão do orquestrador são curtos; portanto, é necessário aumentá-los explicitamente para exceder o valor de `drainingTimeOutInSeconds`.A recomendação é aumentar em alguns minutos para permitir uma saída limpa após a conclusão do último trabalho:

- **Docker** ou **Podman**: passe o sinalizador `--time <seconds>` (o padrão é 10 segundos).
- **Kubernetes**: defina `terminationGracePeriodSeconds` na especificação do pod (o padrão é 30 segundos).

### Etapa 3: verificar a execução da drenagem

Para verificar se a drenagem foi bem-sucedida, use um destes métodos:

- **Registros do cliente**: verifique a saída do registro do `TabBridgeClientConfiguration.txt` para estas entradas:
    
    - `enableDraining=true; beginning graceful drain`: confirma que a drenagem começou.Se for exibido `enableDraining=false` em vez disso, a configuração não foi aplicada e o Bridge parou imediatamente sem drenagem.
    - `BridgeDrainMetrics: outcome=natural`: indica que cada trabalho foi concluído antes do tempo limite e o processo foi encerrado normalmente.
    - `BridgeDrainMetrics: outcome=wait_elapsed`: indica que o tempo limite foi atingido antes de todos os trabalhos serem concluídos.Todas as atualizações ainda em execução nesse momento não foram concluídas.
    
    Além disso, verifique se há avisos registrados sobre ajustes automáticos de tempo limite caso o valor `drainingTimeOutInSeconds` configurado esteja fora do intervalo permitido.
- **Status do Bridge**: consulte a página Trabalhos ou Extrações do Bridge no Tableau Cloud para verificar se os trabalhos em andamento foram concluídos antes do desligamento do cliente.Trabalhos que não foram concluídos antes da saída aparecem com falha e podem ser reexecutados manualmente.

Para solucionar problemas de drenagem, consulte [Solução de problemas de drenagem.](https://help.tableau.com/current/online/pt-br/to_bridge_troubleshoot.htm#Troubleshooting_Draining_Issues)