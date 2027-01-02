---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 6bcbab40abd0e2012eb5a2d61dde07506cf3cc6f473ba70bd26e3666c3d4cdae
title: Interromper e reiniciar o computador do Tableau Server
collection: tableau
version: next
locale: pt-br
portal_url: https://docs.salesforce.com/tableau/next/pt-br/server-linux/maintenance_shutdown.md
canonical_url: https://help.tableau.com/v0.0/server-linux/pt-br/maintenance_shutdown.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 38b45002dc179e849c8b415aa67fb0908e31ddf338c09b1723c8c88c21aca7b9
description: Stop or restart the computer running Tableau Server safely.
---
[Pular para o conteúdo principal](#main-content)

# Interromper e reiniciar o computador do Tableau Server

Como prática recomendada, você deve _sempre_ interromper o Tableau Server antes de interromper ou reiniciar o computador. Isso é válido se estiver executando o Tableau em máquinas virtuais (VMs) ou em um hardware dedicado. Nunca desligue um computador sem interromper o Tableau Server primeiro. Desligar o computador enquanto o Tableau está em execução pode causar problemas ao reiniciar o Tableau Server e gerar em resultados inesperados.

Por segurança, siga estas etapas, se tiver um processo com script para desligar seus sistemas ou desligue manualmente os computadores:

1. Interrompa o Tableau Server.
    
    Você pode fazer isso na linha de comando, usando o comando `[tsm stop](https://help.tableau.com/v0.0/server-linux/pt-br/cli_stop_tsm.htm)` ou na interface do usuário na Web do TSM, clicando em Tableau Server em execução e selecionando Interromper o Tableau Server.
    
    **Observação:** alguns processos do TSM continuarão a ser executados, mesmo após a interrupção do Tableau Server. Isso é normal; você pode continuar e interromper o computador. Os serviços em execução foram projetados para se desligarem quando o computador for interrompido.
2. Depois que o Tableau for interrompido, interrompa o computador.
3. Quando estiver pronto, reinicie o computador. Isso pode acontecer depois que você concluir a manutenção planejada ou deixar o computador desligado por um período prolongado de tempo de inatividade.
4. Inicie o Tableau Server.
    
    Você pode fazer isso na linha de comando, usando o comando `[tsm start](https://help.tableau.com/v0.0/server-linux/pt-br/cli_start_tsm.htm)` ou na interface do usuário na Web do TSM, clicando em Tableau Server interrompido e selecionando Iniciar o Tableau Server.
    
    O TSM iniciará automaticamente quando o computador for iniciado, então é possível executar comandos do tsm mesmo que o Tableau Server esteja interrompido.