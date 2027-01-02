---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: d6c774bb8deb9732346bbf316106ab8fef6adae2b5f4286adc112a38ec829fca
title: Alterações de hardware para Servidor RMT - Sintonização do banco de dados PostgreSQL
collection: tableau
version: current
locale: pt-br
portal_url: https://docs.salesforce.com/tableau/current/pt-br/server-linux/rmt-postgres-perf-tuning.md
canonical_url: https://help.tableau.com/current/server-linux/pt-br/rmt-postgres-perf-tuning.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 73051e45a46e6d74966cce58a8302accacbd5fce0d916d06d7078e9ffa7adc13
description: Tune the RMT Server PostgreSQL database after hardware changes.
products:
  - Tableau Advanced Management
---
[Pular para o conteúdo principal](#main-content)

# Alterações de hardware para Servidor RMT - Sintonização do banco de dados PostgreSQL

Às vezes, você pode precisar atualizar ou alterar o hardware na máquina em que o Servidor RMT está instalado. Sempre que fizer alguma alteração de hardware, especificamente para memória e CPU, seria benéfico sintonizar o banco de dados PostgreSQL subjacente que está instalado com o Servidor RMT.

Ao instalar o Servidor RMT, o programa de configuração define o banco de dados PostgreSQL para otimizar o uso do hardware disponível na máquina. As otimizações de exemplo incluem o gerenciamento do tamanho do buffer e do cache. Alterar o hardware da máquina pode afetar o desempenho.

Use as etapas a seguir para garantir que a configuração seja atualizada para refletir a alteração no hardware:

1. Conecte-se ao Servidor RMT como usuário com acesso completo ao sudo.
2. Navegue até o diretório “mestre” e execute o seguinte comando:
    
    `sudo /opt/tableau/tabrmt/master/tabrmt-master optimize`
    
    Você deve ver uma mensagem que indica que o arquivo de configuração foi atualizado. Isso também afirmará que é necessária uma reinicialização do serviço PostgreSQL para que as alterações entrem em vigor. As atualizações no arquivo de configuração não exigem tempo de inatividade do servidor.
3. Reinicie o banco dados PostgreSQL. Você pode fazer isso durante o horário de inatividade, quando o Resource Monitoring Tool não está em uso.