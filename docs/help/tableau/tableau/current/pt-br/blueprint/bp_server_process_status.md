---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: e71715bab3a0e18b9232c0bc525f776311df7c459704902ba3927bbb92a7ac04
title: Status dos processos do Tableau Server
collection: tableau
version: current
locale: pt-br
portal_url: https://docs.salesforce.com/tableau/current/pt-br/blueprint/bp_server_process_status.md
canonical_url: https://help.tableau.com/current/blueprint/pt-br/bp_server_process_status.htm
source_site: help.tableau.com
content_type: documentation
content_hash: ae8ad7e83d5e9dba289471454979b6909839bb60ed5f8b1252edb5225c6010af
description: Blueprint reference for interpreting Tableau Server process statuses such as Active, Busy, and Passive.
---
[Pular para o conteúdo principal](#main-content)

# Status dos processos do Tableau Server

> [!TIP]
> 
> Este conteúdo faz parte do Tableau Blueprint, uma estrutura de maturidade que permite ampliar e melhorar a forma como sua organização usa dados para gerar impacto. Para começar sua jornada, faça nossa [avaliação](https://www.tableau.com/pt-br/learn/webinars/tableaus-blueprint-self-assessment).

Observação: este tópico se aplica somente ao Tableau Server.

Quando o Tableau Server está funcionando corretamente, a maioria dos processos é exibida como Ativo, Ocupado ou Passivo (Repositório). Confira os possíveis estados dos processos na lista abaixo:

- Ativo — o processo está funcionando como pretendido. Consulte Armazenamento de arquivos em [Solucionar problemas dos processos do servidor](https://help.tableau.com/current/server/pt-br/service_status_troubleshoot.htm) para mais detalhes sobre possíveis estados ativos.

- Ocupado — o processo está concluindo alguma tarefa. Consulte Armazenamento de arquivos e Repositório em [Solucionar problemas dos processos do servidor](https://help.tableau.com/current/server/pt-br/service_status_troubleshoot.htm) para mais informações.

- Passivo — O repositório está em modo passivo.

- Não licenciado — O processo não está licenciado.

- Desativado — O processo está desativado. As implicações disso variam dependendo do processo.

- Status indisponível — o Tableau Server não pode determinar o status do processo.

Para localizar os status dos processos, vá até a [página de status do Tableau Server](https://help.tableau.com/current/server/pt-br/service_viewstatus.htm) ou até a [página de status do Tableau Services Manager](https://help.tableau.com/current/server/pt-br/sign_in_tsm.htm). Essas páginas incluem processos do Tableau Server, bem como links para documentação de solução de problemas, se um processo não estiver sendo executado conforme o esperado. Se você posicionar o ponteiro do mouse sobre o indicador de status de um processo, uma dica de ferramenta exibirá o nome do nó e a porta em que o processo está sendo executado.  
  
![/var/folders/9n/n72\_qt994kb\_ds5srmg219ld6pmw9\_/T/com.microsoft.Word/WebArchiveCopyPasteTempFiles/1\_updated.png](/tableau/current/pt-br/blueprint/pt-br/Img/bp_server_process_status_635x369.png)

A partir da versão 2019.3, a [Resource Monitoring Tool](https://help.tableau.com/current/server/pt-br/rmt-intro.htm), licenciada como parte do [Tableau Advanced Management](https://help.tableau.com/current/server/pt-br/itm_intro.htm), fornece uma visão abrangente da integridade do Tableau Server usando uma interface de usuário da Web para todos os seus recursos, incluindo status de processos. A Resource Monitoring Tool consulta a página http://{TableauServerUrl} /admin/systeminfo.xml do Tableau Server a cada 15 segundos (por padrão) para verificar o status. Se o status for offline ou o sistema não responder dentro de 30 segundos por três intervalos consecutivos de pesquisa, um incidente crítico será criado. Para mais informações, consulte [Queda do sistema](https://help.tableau.com/current/server/pt-br/rmt-incidents-environment-down.htm).

Para fazer a integração com ferramentas de monitoramento corporativo externas, use a API REST do TSM para obter o [status](https://help.tableau.com/v0.0/api/tsm_api/pt-br/docs/tsm-reference.htm#status) de cada processo.

PRÁTICA RECOMENDADA SUGERIDA:

Em caso de erro, consulte [Solucionar problemas dos processos do servidor](https://help.tableau.com/current/server/pt-br/service_status_troubleshoot.htm) na ajuda on-line e faça um instantâneo do log caso seja preciso entrar em contato com o suporte da Tableau para obter mais assistência.