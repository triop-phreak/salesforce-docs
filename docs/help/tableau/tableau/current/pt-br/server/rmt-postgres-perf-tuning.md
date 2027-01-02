---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 15c5a5c1e7a7c678e34ee57a5a0974e5b9857f0a06144124f3e8f2dd34fb959b
title: Alterações de hardware para Servidor RMT - Sintonização do banco de dados PostgreSQL
collection: tableau
version: current
locale: pt-br
portal_url: https://docs.salesforce.com/tableau/current/pt-br/server/rmt-postgres-perf-tuning.md
canonical_url: https://help.tableau.com/current/server/pt-br/rmt-postgres-perf-tuning.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 696c14c5ec272e36205548d76fd23b77eb194714ab29aff4d55b296f2ec8ec92
description: Tune the RMT Server PostgreSQL database after hardware changes.
products:
  - Tableau Advanced Management
---
[Pular para o conteúdo principal](#main-content)

# Alterações de hardware para Servidor RMT - Sintonização do banco de dados PostgreSQL

Às vezes, você pode precisar atualizar ou alterar o hardware na máquina em que o Servidor RMT está instalado. Sempre que fizer alguma alteração de hardware, especificamente para memória e CPU, seria benéfico sintonizar o banco de dados PostgreSQL subjacente que está instalado com o Servidor RMT.

Ao instalar o Servidor RMT, o programa de configuração define o banco de dados PostgreSQL para otimizar o uso do hardware disponível na máquina. As otimizações de exemplo incluem o gerenciamento do tamanho do buffer e do cache. Alterar o hardware da máquina pode afetar o desempenho.

Use as etapas a seguir para garantir que a configuração seja atualizada para refletir a alteração no hardware:

1. Abra um prompt de comando PowerShell. Execute como administrador.
2. Navegue até o diretório de pré-requisitos na Resource Monitoring Tool do Tableau. Por padrão, está localizado em: _C:\\Program Files\\Tableau Resource Monitoring Tool\\prerequisites_.
    
    `cd C:\Program Files\Tableau Resource Monitoring Tool\master\`
3. Execute o seguinte comando:
    
    `.\tunePostgres.psl`
    
    Você deve ver uma mensagem que indica que o arquivo de configuração foi atualizado. Isso também afirmará que é necessária uma reinicialização do serviço PostgreSQL para que as alterações entrem em vigor. As atualizações no arquivo de configuração não exigem tempo de inatividade do servidor.
4. Reinicie o banco dados PostgreSQL. Você pode fazer isso durante o horário de inatividade, quando o Resource Monitoring Tool não está em uso.