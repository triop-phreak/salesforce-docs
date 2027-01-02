---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 390f6627212291c4207fce24a64948851a294fb2bfb928012ab30e3bff5f30eb
title: Trabalhos do Tableau Services Manager
collection: tableau
version: current
locale: pt-br
portal_url: https://docs.salesforce.com/tableau/current/pt-br/server-linux/tsm-jobs.md
canonical_url: https://help.tableau.com/current/server-linux/pt-br/tsm-jobs.htm
source_site: help.tableau.com
content_type: documentation
content_hash: ca98378d59a4dd717cdc8cc90583f7185b30d2f7324774c639c5d5a837ee3009
description: Understand TSM jobs that configure and maintain Tableau Server.
---
[Pular para o conteúdo principal](#main-content)

# Trabalhos do Tableau Services Manager

Os trabalhos do TSM são tarefas administrativas que ajudam a configurar e manter o Tableau Server. Eles são executados pelo Tableau Services Manager.

Aqui estão alguns dos principais trabalhos do TSM:

- **Limpeza**: este trabalho é criado quando um comando cleanup é emitido para o Tableau Server. O comando cleanup exclui os arquivos de registro e os temporários. Para mais informações sobre o comando cleanup da CLI do TSM, consulte [tsm maintenance](https://help.tableau.com/current/server-linux/pt-br/cli_maintenance_tsm.htm#tsm-maintenance-cleanup).
- **Implantações**: este trabalho é criado para aplicar as atualizações de configuração que você fizer no Tableau Server. Isso pode ser iniciado pela interface na Web do TSM ou da CLI do TSM. Para obter mais informações sobre o comando CLI do TSM, consulte [tsm pending-changes](https://help.tableau.com/current/server-linux/pt-br/cli_pending-changes.htm). Aqui estão alguns exemplos de atualizações de configuração: ativar o SSL, ativar o usuário Run As e as alterações de topologia do servidor.
    
    Dependendo de quantas mudanças de topologia estão sendo feitas, e da complexidade, esse trabalho pode levar mais tempo do que o tempo anterior que ele foi executado com sucesso. Por exemplo, se a mudança anterior foi uma mudança de topologia importante, e a atual não é, o trabalho atual pode levar mais tempo para ser concluído do que o anterior.
- **Gerar backup**: este trabalho é criado quando um comando backup é emitido para o Tableau Server. O comando backup cria um arquivo de backup de dados do Tableau (dados no Armazenamento de arquivos e no repositório). Para obter mais informações sobre o comando de backup da CLI do TSM, consulte [tsm maintenance backup](https://help.tableau.com/current/server-linux/pt-br/cli_maintenance_tsm.htm#tsm).
    
    O tempo necessário para que o trabalho de backup seja concluído depende da quantidade de dados que precisam ser incluídos no backup. Se a quantidade de dados a ser incluída no backup aumentou desde a última vez que este trabalho foi executado, levará mais tempo para ele ser concluído em comparação com o tempo anterior.
- **Inicializar o Tableau Server**: este trabalho é iniciado para inicializar o Tableau Server durante o processo de instalação. Para obter mais informações sobre o comando da CLI do TSM, consulte [tsm initialize](https://help.tableau.com/current/server-linux/pt-br/cli_initialize_tsm.htm)
- **Restauração**: este trabalho é criado quando um comando restore é emitido para o Tableau Server. O comando restore restaura um arquivo de backup de dados do Tableau Server. Para mais informações sobre o comando restore da CLI do TSM, consulte [tsm maintenance](https://help.tableau.com/current/server-linux/pt-br/cli_maintenance_tsm.htm#tsm-maintenance-restore). O tempo necessário para que o trabalho de restauração seja concluído depende do tamanho do arquivo de backup. Se o arquivo de backup for maior do que os tempos anteriores, o trabalho de restauração levará mais tempo para ser concluído.
- **Iniciar servidor**: o trabalho é criado para iniciar todos os processos interrompidos do Tableau Server. Isso pode ser iniciado pela interface na Web do TSM ou da CLI do TSM. Para obter mais informações sobre o comando da CLI do TSM, consulte, [tsm start](https://help.tableau.com/current/server-linux/pt-br/cli_start_tsm.htm).
- **Interromper o servidor**: este trabalho é criado para interromper todos os processos do Tableau Server em execução. Isso pode ser iniciado pela interface na Web do TSM ou da CLI do TSM. Para mais informações sobre o comando da CLI do TSM, consulte [tsm stop](https://help.tableau.com/current/server-linux/pt-br/cli_stop_tsm.htm).

## Cancelar trabalhos do tsm

Você pode cancelar trabalhos pela interface na Web do TSM ou usando a CLI do TSM. Para obter mais informações, consulte [Cancelar trabalhos do TSM](https://help.tableau.com/current/server-linux/pt-br/tsm-jobs-cancel.htm).

## Outros artigos nesta seção