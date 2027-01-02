---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: d40dc3cb353e49499bcde312ecaad6d047d27b884462bf228697108123a62d7f
title: Backup e restauração
collection: tableau
version: current
locale: pt-br
portal_url: https://docs.salesforce.com/tableau/current/pt-br/blueprint/bp_backup_restore.md
canonical_url: https://help.tableau.com/current/blueprint/pt-br/bp_backup_restore.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 1d0c4ce8fa94f3e3e1c91cadad613e75eac05c2f146759bf05a8a28765099fa5
description: Blueprint guidance on performing daily Tableau Server backups to ensure reliable recovery.
---
[Pular para o conteúdo principal](#main-content)

# Backup e restauração

> [!TIP]
> 
> Este conteúdo faz parte do Tableau Blueprint, uma estrutura de maturidade que permite ampliar e melhorar a forma como sua organização usa dados para gerar impacto. Para começar sua jornada, faça nossa [avaliação](https://www.tableau.com/pt-br/learn/webinars/tableaus-blueprint-self-assessment).

Observação: este tópico se aplica somente ao Tableau Server.

Um administrador do Tableau Server deve executar backups diários do Tableau Server e de seus dados. A execução dessas etapas pode ajudar a garantir que o Tableau Server seja executado com o mínimo de perdas. Você usará a ferramenta de linha de comando do Tableau Services Manager (TSM) para fazer backup e restaurar dados do Tableau, incluindo o banco de dados PostgreSQL do Tableau Server, que armazena metadados da pasta de trabalho e do usuário, arquivos de extração de dados, dados de configuração do servidor e arquivos de registro ([Windows](https://help.tableau.com/current/server/pt-br/db.htm) | [Linux](https://help.tableau.com/current/server-linux/pt-br/db.htm)). A partir da versão 2018.2, tanto a versão do Windows quanto a versão do Linux do Tableau Server usam o TSM.