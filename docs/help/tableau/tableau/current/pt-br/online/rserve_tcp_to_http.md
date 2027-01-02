---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: f427f5159ee893576d7a80d768b9d81fd316182a89b1efd53200ad7040ad03c8
title: Migrar conexões Rserve de TCP para HTTP
collection: tableau
version: current
locale: pt-br
portal_url: https://docs.salesforce.com/tableau/current/pt-br/online/rserve_tcp_to_http.md
canonical_url: https://help.tableau.com/current/online/pt-br/rserve_tcp_to_http.htm
source_site: help.tableau.com
content_type: documentation
content_hash: ce8a5802c7c6bcbb65c5c3d254127c8fe7f156e6d53190647e43d3ac9da25743
description: Migrate Rserve analytics extension connections from TCP to HTTP to get model calculations, the Function Explorer, and higher limits.
---
[Pular para o conteúdo principal](#main-content)

# Migrar conexões Rserve de TCP para HTTP

A partir de outubro de 2026, na , é possível se conectar ao Rserve via HTTP.Antes de outubro de 2026, na , o Tableau se comunicava com o Rserve apenas na camada de transporte (TCP).Uma conexão Rserve por HTTP usa a [API de extensões de análise](https://tableau.github.io/analytics-extensions-api/), portanto tem as mesmas vantagens que o TabPy e outras extensões de análise têm no Tableau:

- Acesso a [cálculos de modelo](https://help.tableau.com/current/pro/desktop/pt-br/r_connection_manage.htm#directly-query-external-analytics-models) e ao [Explorer de funções](https://help.tableau.com/current/pro/desktop/pt-br/r_connection_manage.htm#custom-functions-explorer-for-deployed-models).
- Solicitações simples para a extensão são até 10 vezes mais rápidas.
- O limite de carga útil aumenta de 6 MB para 100 MB.
- O tempo limite de solicitação aumenta de 30 segundos para 60 minutos.

**Observação**: o Rserve via TCP não tem uma data de descontinuação, mas futuramente o Rserve estará disponível apenas via HTTP.Se migrar agora, você terá os benefícios do Rserve via HTTP imediatamente e não precisará tomar nenhuma medida mais tarde.

A migração é um processo único:

1. [Etapa 1: configurar um endpoint HTTP para o Rserve](#step1RserveHTTP)
2. [Etapa 2: substituir ou atualizar a conexão Rserve](#step2RserveHTTP) - ou:
    - **Crie uma nova conexão HTTP do Rserve**.Essa abordagem permite manter a conexão existente intacta enquanto se cria e testa uma nova conexão do Rserve.Será necessário editar as pastas de trabalho uma por uma para concluir a migração.
    - **Edite a conexão Rserve existente para que use HTTP**.Essa abordagem é mais rápida, mas atualiza automaticamente a conexão para todas as pastas de trabalho que a usam.
3. (Opcional) [Etapa 3: atualizar conexões da pasta de trabalho](#step3RserveHTTP) - se optar por criar uma nova conexão HTTP do Rserve, será necessário atualizar todas as pastas de trabalho que usam a conexão antiga para que usem a nova conexão.

Para obter informações gerais sobre a configuração de extensões de análise, consulte .[Configurar conexões com extensões do Analytics](https://help.tableau.com/current/online/pt-br/config_r_tabpy.htm)..Para obter informações sobre o uso de extensões de análise em pastas de trabalho, consulte [Passar expressões com extensões de análise](https://help.tableau.com/current/pro/desktop/pt-br/r_connection_manage.htm) na _Ajuda do Tableau Desktop e da criação na Web_.

## Impacto nos usuários

Depois que as conexões Rserve forem migradas para HTTP, deve haver pouco ou nenhum impacto para criadores e usuários corporativos.A experiência de análise não muda, exceto por um desempenho potencialmente mais rápido e pelo acesso ao Explorer de funções.O conteúdo existente continuará funcionando após a atualização da conexão.

## Etapa 1: configurar um endpoint HTTP para o Rserve

Para migrar o Rserve de TCP para HTTP, substitua a conexão Rserve existente por uma que funcione por meio da API de extensões do Analytics.É possível usar qualquer método, desde que implemente a API de extensões de análise, especificamente os endpoints `/info` e `/evaluate`.

Recomendamos o [RestRserve](https://restrserve.org/), que é o método descrito nesta seção.Como alternativa, é possível usar o [Posit Connect](https://docs.posit.co/connect/admin/integrations/tableau/) (anteriormente RStudio Connect) como a integração com o R, mas esse método requer alterações nas pastas de trabalho existentes.

Para ver um exemplo usando o RestRserve, consulte o [Exemplo - RestRserve](https://tableau.github.io/analytics-extensions-api/docs/ae_example_rserve.html "Exemplo de RestRserve no GitHub") no site do GitHub da API de extensões de análise do Tableau.

## Etapa 2: substituir ou atualizar a conexão Rserve

Novas conexões do Rserve usam HTTP por padrão.Para alternar uma conexão entre HTTP e TCP, clique em Usar TCP ou Usar HTTP no canto superior direito da caixa de diálogo de conexão do Rserve.A opção mudará dependendo do tipo de conexão configurado.Para conexões HTTP padrão, a caixa de diálogo tem esta aparência:

![Caixa de diálogo Nova conexão HTTP do Rserve com o link Usar TCP no canto superior direito e campos para nome da conexão, nome do host, porta, nome de usuário e senha.](/tableau/current/pt-br/online/pt-br/Img/rserve-http-connection-dialog.png)

Alterne para uma conexão HTTP do Rserve de uma das duas maneiras:

- **Criar uma nova conexão**: crie uma nova conexão com Rserve como tipo de conexão (o padrão será HTTP) enquanto mantém a conexão TCP existente.
    
    Usando essa abordagem, é possível criar e testar a nova conexão com uma ou mais pastas de trabalho para garantir que ela funcione conforme esperado.Em seguida, é necessário alternar cada pasta de trabalho da conexão antiga para a nova.Depois que todas as pastas de trabalho forem atualizadas para usar a nova conexão, será possível excluir a conexão antiga.
    
    Para obter detalhes, consulte [Configurar conexões com extensões do Analytics](https://help.tableau.com/current/online/pt-br/config_r_tabpy.htm#configure-analytics-extensions-settings).
    
    ou
- **Editar a conexão no local**: edite a conexão Rserve existente e altere-a de TCP para HTTP clicando em Usar HTTP.
    
    Usando essa abordagem, é possível atualizar rapidamente todas as pastas de trabalho editando a conexão Rserve existente.Depois de editada, qualquer pasta de trabalho que use a conexão existente usará automaticamente a conexão atualizada com HTTP.
    
    **Importante**: editar a conexão no local alterna imediatamente todas as pastas de trabalho que usam a conexão para HTTP.Por isso, teste o novo endpoint HTTP usando uma única pasta de trabalho antes de editar a conexão existente.

## Etapa 3: atualizar conexões da pasta de trabalho

Se criou uma nova conexão em vez de editar a conexão existente, após testar para garantir que a nova conexão HTTP funcione, atualize a conexão em cada pasta de trabalho que usa a extensão de análise do Rserve.É possível fazer isso manualmente seguindo as etapas em na Ajuda do Desktop e da criação na Web ou automatizar o processo usando o método da API [Atualizar extensão de análise para pasta de trabalho](https://help.tableau.com/current/api/rest_api/en-us/REST/TAG/index.html#tag/Analytics-Extensions-Settings-Methods/operation/AnalyticsExtensionsService_updateWorkbookWithConnection).