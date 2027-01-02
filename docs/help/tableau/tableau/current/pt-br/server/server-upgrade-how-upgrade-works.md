---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: d10793631b9043b1c2257a5b71d9619afdd844f350fc8b6804b04b1c9f449912
title: Como funciona a atualização do Tableau Server
collection: tableau
version: current
locale: pt-br
portal_url: https://docs.salesforce.com/tableau/current/pt-br/server/server-upgrade-how-upgrade-works.md
canonical_url: https://help.tableau.com/current/server/pt-br/server-upgrade-how-upgrade-works.htm
source_site: help.tableau.com
content_type: documentation
content_hash: b8f42251194e311728439f42243120f254a22dd831db50c133440f50a12688bc
description: Understand how the side-by-side Tableau Server upgrade process works.
---
[Pular para o conteúdo principal](#main-content)

# Como funciona a atualização do Tableau Server

Ao atualizar do Tableau Server 2018.2 ou posterior, não desinstale a versão anterior. O processo de atualização é projetado para instalar uma nova versão lado a lado com a versão existente e, em seguida, alternar da versão anterior para a posterior.

Ao executar uma atualização de TSM para TSM (versão 2018.2.x para uma posterior), você deve deixar a versão existente ativa e funcionando até pouco antes da atualização, usando o script de atualização. Se você desinstalar a versão existente antes de atualizar, não será possível executar a atualização. Para os usuários finais, isso tem o impacto de reduzir o tempo de inatividade, pois a nova versão é instalada enquanto a existente está em execução. O único momento em que o servidor não está em execução é quando o script de atualização realmente está atualizando para a nova versão.

Depois de instalar a nova versão e atualizar, você poderá desinstalar a versão anterior quando optar por fazê-lo. Você pode deixar a versão mais antiga instalada indefinidamente, embora um dos motivos para a desinstalação seja liberar o espaço em disco usado por arquivos específicos da versão anterior. Para entender a diferença entre desinstalar o Tableau Server e remover todos os aspectos do Tableau Server completamente, consulte [Desinstalar o Tableau Server](https://help.tableau.com/current/server/pt-br/uninstall_server.htm).

A atualização do Tableau Server requer interromper e iniciar o servidor como parte do processo de atualização. Durante essa interrupção/reinicialização, o Tableau Server estará indisponível.