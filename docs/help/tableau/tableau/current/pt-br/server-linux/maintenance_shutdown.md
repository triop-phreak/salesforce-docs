---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 69aadcbeea5a8a825f976b4e51c84290ab55f7ad7405d9705d36ea3862574281
title: Interromper e reiniciar o computador do Tableau Server
collection: tableau
version: current
locale: pt-br
portal_url: https://docs.salesforce.com/tableau/current/pt-br/server-linux/maintenance_shutdown.md
canonical_url: https://help.tableau.com/current/server-linux/pt-br/maintenance_shutdown.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 0b55d308cc7e946118d9ffa55a6edb884c0672f36a97e4103d22065b07a42510
description: Stop or restart the computer running Tableau Server safely.
---
[Pular para o conteúdo principal](#main-content)

# Interromper e reiniciar o computador do Tableau Server

Como prática recomendada, você deve _sempre_ interromper o Tableau Server antes de interromper ou reiniciar o computador. Isso é válido se estiver executando o Tableau em máquinas virtuais (VMs) ou em um hardware dedicado. Nunca desligue um computador sem interromper o Tableau Server primeiro. Desligar o computador enquanto o Tableau está em execução pode causar problemas ao reiniciar o Tableau Server e gerar em resultados inesperados.

Por segurança, siga estas etapas, se tiver um processo com script para desligar seus sistemas ou desligue manualmente os computadores:

1. Interrompa o Tableau Server.
    
    Você pode fazer isso na linha de comando, usando o comando `[tsm stop](https://help.tableau.com/current/server-linux/pt-br/cli_stop_tsm.htm)` ou na interface do usuário na Web do TSM, clicando em Tableau Server em execução e selecionando Interromper o Tableau Server.
    
    **Observação:** alguns processos do TSM continuarão a ser executados, mesmo após a interrupção do Tableau Server. Isso é normal; você pode continuar e interromper o computador. Os serviços em execução foram projetados para se desligarem quando o computador for interrompido.
2. Depois que o Tableau for interrompido, interrompa o computador.
3. Quando estiver pronto, reinicie o computador. Isso pode acontecer depois que você concluir a manutenção planejada ou deixar o computador desligado por um período prolongado de tempo de inatividade.
4. Inicie o Tableau Server.
    
    Você pode fazer isso na linha de comando, usando o comando `[tsm start](https://help.tableau.com/current/server-linux/pt-br/cli_start_tsm.htm)` ou na interface do usuário na Web do TSM, clicando em Tableau Server interrompido e selecionando Iniciar o Tableau Server.
    
    O TSM iniciará automaticamente quando o computador for iniciado, então é possível executar comandos do tsm mesmo que o Tableau Server esteja interrompido.