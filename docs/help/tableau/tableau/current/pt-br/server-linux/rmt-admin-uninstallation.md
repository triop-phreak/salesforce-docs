---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 4dcefda6e4c7e77400a47b719307700f20ba24e02adc28b1a87ef9ce43abd0d1
title: Desinstalação do Resource Monitoring Tool
collection: tableau
version: current
locale: pt-br
portal_url: https://docs.salesforce.com/tableau/current/pt-br/server-linux/rmt-admin-uninstallation.md
canonical_url: https://help.tableau.com/current/server-linux/pt-br/rmt-admin-uninstallation.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 51e1b6158be8f946bb3c154f916b689a906d90d23c3c4d238b1de6342cff59f0
description: Uninstall the Tableau Resource Monitoring Tool and its components.
products:
  - Tableau Advanced Management
---
[Pular para o conteúdo principal](#main-content)

# Desinstalação do Resource Monitoring Tool

Existem dois cenários principais de "desinstalação"que o Resource Monitoring Tool apoia:

- **Desinstalar o Resource Monitoring Tool :** o Resource Monitoring Tool pode ser desinstalado usando o comando `remove` que remove cada serviço do Resource Monitoring Tool do Tableau do computador no qual você está executando o comando. Ele também remove dados e contas de usuário e grupos do Resource Monitoring Tool, mas preserva os arquivos de configuração, arquivos e arquivos de backup, movendo-os para um diretório temporário no diretório sob a pasta `/opt/tableau/tabrmt/data`.
- **Obliterar o Resource Monitoring Tool:** se você quiser remover o Resource Monitoring Tool completamente de um computador, use um script fornecido pelo Tableau para remover o Resource Monitoring Tool e todos os arquivos relacionados. _Esse procedimento remove todos os dados, bem como os componentes do Resource Monitoring Tool, portanto, só deverá ser realizado se você souber que deseja redefinir o computador para um estado anterior ao Tableau._ Poderá ser necessário fazer isso se o Suporte técnico recomendar essa etapa ao solucionar um problema de instalação. Remova completamente o Resource Monitoring Tool sem desinstalar nenhuma versão primeiro. O script desinstalará todas as versões existentes encontradas no computador. Se já tiver desinstalado a versão existente e agora quiser remover o Tableau completamente, você poderá encontrar o script para fazer isso em um local temporário.

## Desinstale o Resource Monitoring Tool usando`remove`:

- Para distribuições semelhante a RHEL, incluindo CentOS:

`sudo yum remove tabrmt-master`

`sudo yum remove tabrmt-agent`

- Para distribuições do Ubuntu:

`sudo apt remove tabrmt-master`

`sudo apt remove tabrmt-agent`

## Oblitere Resource Monitoring Tool usando o script `tableau-rmt-obliterate`:

Se você tiver problemas ao desinstalar usando o comandos `remove`, poderá usar o script obliterate dados fornecidas pelo Tableau para remover todos os arquivos de instalação do seu computador. Por padrão, o script obliterate está localizado em`/opt/tableau/tabrmt/master/install-scripts/tableau-rmt-obliterate` na máquina RMT Server e`/opt/tableau/tabrmt/agent/install-scripts/tableau-rmt-obliterate` nas máquinas do Agent.

Se você já tentou desinstalar o Resource Monitoring Tool usando o comando `remove`, o script obliterate é copiado automaticamente para: `/var/tmp/tableau-rmt-obliterate`

As informações para executar o script estão descritas abaixo:

1. Como usuário raiz, execute o seguinte comando na máquina do RMT Server para desinstalar completamente o RMT Server:
    
    `/var/tmp/tableau-rmt-obliterate -m -y -y -y`
2. Como usuário raiz, execute o seguinte comando em cada máquina do Agent para desinstalar completamente os Agents:
    
    `/var/tmp/tableau-rmt-obliterate -a -y -y -y`

Você pode forçar a remover todos os arquivos, incluindo os registros e backups, usando os parâmetros:

`-y`

Obrigatório.

Remova Resource Monitoring Tool deste computador. Deve ser especificado três vezes (`-y-y-y`) para confirmar.

`-m`

Necessário para desinstalar o RMT Server.

Remove o Servidor RMT.

`-a`

Necessário para desinstalar o Agent.

Remove o Agente do Resource Monitoring Tool, se instalado.

`-k`

Opcional.

Não copia backups para o diretório `logs-temp`.

`-g`

Opcional.

Não copia os registros de cópia para os registros ao diretório `logs-temp`.

## Quem pode fazer isso

Para desinstalar o Resource Monitoring Tool, você deve ter o seguinte:

- Permissões de administrador na máquina que você está instalando o Resource Monitoring Tool.
- Função de site Administrador no Tableau Server.
- Resource Monitoring Tool Conta de administrador.