---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 807d3f183d1be0e5e6c6b5ad976fb3c78fb8ba48fdf37a832a52a43cda3c8667
title: Gerenciamento de recursos
collection: tableau
version: current
locale: pt-br
portal_url: https://docs.salesforce.com/tableau/current/pt-br/blueprint/bp_resource_management.md
canonical_url: https://help.tableau.com/current/blueprint/pt-br/bp_resource_management.htm
source_site: help.tableau.com
content_type: documentation
content_hash: ed52360e6127ad6ad26274cbf1a7e6b4ccca762b95cc94baa228454b13a989a3
description: Blueprint guidance on resource management through stale content, size, and load-time audits.
---
[Pular para o conteúdo principal](#main-content)

# Gerenciamento de recursos

> [!TIP]
> 
> Este conteúdo faz parte do Tableau Blueprint, uma estrutura de maturidade que permite ampliar e melhorar a forma como sua organização usa dados para gerar impacto. Para começar sua jornada, faça nossa [avaliação](https://www.tableau.com/pt-br/learn/webinars/tableaus-blueprint-self-assessment).

Observação: este tópico se aplica somente ao Tableau Server.

Embora os administradores de site devam manter conteúdo atualizado e relevante em seus sites, conforme descrito na seção [Avaliação do engajamento e da adoção do Tableau pelos usuários](https://help.tableau.com/current/blueprint/pt-br/bp_measure_user_engagement.htm), os administradores de servidor supervisionam todo o servidor e como os seus recursos são utilizados, conforme descrito na seção [Monitoramento do Tableau](https://help.tableau.com/current/blueprint/pt-br/bp_monitoring.htm). Os padrões que você definir devem ser documentados e publicados na [Intranet de capacitação no Tableau](https://help.tableau.com/current/blueprint/pt-br/bp_enablement_intranet.htm), conforme explicado na seção [Comunicações do Tableau](https://help.tableau.com/current/blueprint/pt-br/bp_communications.htm). Lembre-se de que o desempenho do sistema é uma responsabilidade compartilhada.

## Auditoria de conteúdo obsoleto

Se o conteúdo for publicado com uma atualização agendada, mas não visualizado, ele consome recursos do sistema e potencialmente dificulta a localização de conteúdos mais relevantes pelos usuários no Tableau Server. O conteúdo não utilizado também aumentará os tempos de backup e restauração no Tableau Server. O conteúdo obsoleto deve ser removido duas a quatro vezes por ano. Para obter mais informações, consulte [Conteúdo obsoleto](https://help.tableau.com/current/server/pt-br/adminview-stale-content.htm).

## Auditoria de tamanho

Monitore o conteúdo estabelecendo políticas referentes ao tamanho de pastas de trabalho e fonte de dados. Defina [alertas acionados por dados](https://help.tableau.com/current/pro/desktop/pt-br/data_alerts.htm) na exibição Estatísticas para uso do espaço para identificar quais pastas de trabalho e fontes de dados excedem o limite de tamanho esperado, usando a versão da pasta de trabalho de exibições administrativas padrão que você baixou e publicou com fontes de dados extraídas. Por exemplo, se você definir como padrão que o tamanho das extrações não pode exceder 1 GB, configure uma alerta para qualquer tamanho acima disso.

## Auditoria de tempo de carregamento

Monitore o conteúdo estabelecendo políticas em torno dos tempos de carregamento da pasta de trabalho. Defina [alertas acionados por dados](https://help.tableau.com/current/pro/desktop/pt-br/data_alerts.htm) para exibições que demoram muito a carregar usando a versão da pasta de trabalho de exibições administrativas padrão que você baixou e publicou com fontes de dados extraídas. Para pastas de trabalho com carregamento demorado, use o Registrador de desempenho do [Tableau Desktop](https://help.tableau.com/current/pro/desktop/pt-br/perf_record_create_desktop.htm) ou do [Tableau Server](https://help.tableau.com/current/server/pt-br/perf_record_create_server.htm) para analisar mais a fundo os eventos e os tempos.