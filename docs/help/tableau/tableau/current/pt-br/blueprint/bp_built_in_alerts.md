---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: ebdb7bb4e022cdec3265cf89528547a8d6cfc44249549f15fd20f9c63cc102ef
title: Alertas incorporados
collection: tableau
version: current
locale: pt-br
portal_url: https://docs.salesforce.com/tableau/current/pt-br/blueprint/bp_built_in_alerts.md
canonical_url: https://help.tableau.com/current/blueprint/pt-br/bp_built_in_alerts.htm
source_site: help.tableau.com
content_type: documentation
content_hash: d865655b557b722ce71d81d3addfca93c9a00a47c97c3f57df29557bd76e2d95
description: Blueprint overview of built-in Tableau Server and Cloud alerts for process and service health.
---
[Pular para o conteúdo principal](#main-content)

# Alertas incorporados

> [!TIP]
> 
> Este conteúdo faz parte do Tableau Blueprint, uma estrutura de maturidade que permite ampliar e melhorar a forma como sua organização usa dados para gerar impacto. Para começar sua jornada, faça nossa [avaliação](https://www.tableau.com/pt-br/learn/webinars/tableaus-blueprint-self-assessment).

## Tableau Server

Se os processos do Tableau Server ficarem inoperantes, o estado do aplicativo será degradado e ele poderá inclusive falhar, dependendo do processo que estiver inoperante. Durante a instalação e configuração ([Windows](https://help.tableau.com/current/server/pt-br/install_config_top.htm) | [Linux](https://help.tableau.com/current/server-linux/pt-br/install_config_top.htm)), o Tableau Server foi [configurado com um servidor de e-mail SMTP](https://help.tableau.com/current/server/pt-br/config_smtp.htm) para notificar a lista de distribuição de e-mails especificada sobre [alertas e falhas no sistema](https://help.tableau.com/current/server/pt-br/email.htm). Se os alertas do sistema estiverem ativados, você receberá uma notificação por e-mail dos eventos de ativação, desativação e failover e restrições de espaço em disco. Confira abaixo as configurações recomendadas.

![Uma caixa de diálogo para configurar notificações por e-mail para eventos do servidor.](/tableau/current/pt-br/blueprint/pt-br/Img/bp_built_in_alerts.png)

PRÁTICA RECOMENDADA SUGERIDA:

Habilite o monitoramento da integridade do sistema no Tableau Services Manager para eventos de ativação, desativação e failover, relatórios de licença e espaço em disco. Use um grupo de distribuição de e-mails para administradores em vez de um endereço de e-mail individual para notificações. Se você estiver usando a [Resource Monitoring Tool](https://help.tableau.com/current/server/pt-br/rmt-intro.htm), mantenha os limites sincronizados.

## Tableau Cloud

Os administradores de site do Tableau Cloud devem assinar as atualizações do [Salesforce Trust](https://status.salesforce.com/products/tableau) para receber notificações por e-mail ou SMS quando o Tableau criar, atualizar ou resolver um incidente. Acesse a página [Salesforce Trust](https://status.salesforce.com/products/tableau) sempre que quiser para ver o status do sistema.

Para falhas de atualização de extração, o administrador de site do Tableau Cloud deve habilitar o Tableau Cloud para enviar um e-mail ao proprietário da fonte de dados quando a atualização de extração agendada não for concluída corretamente. O proprietário da fonte de dados pode então optar individualmente por não recebê-los nas configurações da conta. Para obter mais informações, consulte [Notificar proprietários quando houver falha nas atualizações de extração](https://help.tableau.com/current/online/pt-br/to_refresh_enable_emails.htm). Para fontes de dados que são atualizadas por meio do Tableau Bridge, as notificações variam. Para obter mais informações, consulte [Gerenciar alertas por e-mail no Bridge](https://help.tableau.com/current/online/pt-br/to_bridge_alerts.htm).