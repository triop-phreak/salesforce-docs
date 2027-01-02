---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: c20eb1e94418908f27099fa7830c5265f6cc81a6e9fbd5f41c2a1f4e93d3b339
title: tsm File Paths
collection: tableau
version: current
locale: pt-br
portal_url: https://docs.salesforce.com/tableau/current/pt-br/server-linux/cli_default_filepaths_tsm.md
canonical_url: https://help.tableau.com/current/server-linux/pt-br/cli_default_filepaths_tsm.htm
source_site: help.tableau.com
content_type: documentation
content_hash: d9897f0bdb4ff0d00616f44f361e3cea7417d6dd5d349c9cbf3bc0c681fc4bb1
description: View and change the default file path locations tsm commands use for backups and other files.
---
[Pular para o conteúdo principal](#main-content)

# tsm File Paths

Certos comandos tsm leem ou gravam arquivos nos locais padrão. Esses locais são determinados por chaves de configuração `basefilepath` definidas para cada comando. O tsm pode ser usado para exibir o valor atual das chaves e alterar os locais.

## Localização padrão dos arquivos

Durante os processos `tsm maintenance backup`, `restore`, e `ziplogs` e os processos `tsm sites export` e `sites import` , o Tableau Server usa os locais padrão dos arquivos criados ou usados por esses comandos.

Para obter detalhes sobre os requisitos de espaço em disco para fazer backup do Tableau Server, consulte [Uso do espaço em disco para backup](https://help.tableau.com/current/server-linux/pt-br/db_backup.htm#BackupDiskSpaceReqs).

Como padrão:

- Comandos de manutenção de tsm:
    
    - **backup** — O arquivo de backup `.tsbak` é criado em um local temporário no diretório de dados do nó inicial e, em seguida, salvo em:
        
        `` `/var/opt/tableau/tableau_server/data/tabsvc/files/backups/` ``
        
        - **backup** — local de preparo temporário. O arquivo de backup `.tsbak` é criado em um local temporário no diretório de dados do nó inicial.
            
            A partir da versão 2026.2.0, você pode especificar um local temporário alternativo para a criação do arquivo de backup. Isso pode ser útil se o arquivo de backup for grande ou se você tiver espaço limitado no nó inicial. Para obter mais informações, consulte [backuprestore.use\_custom\_staging\_dir.enabled](https://help.tableau.com/current/server-linux/pt-br/cli_configuration-set_tsm.htm#backuprestore_staging).
    - restore—O processo de restauração restaura um arquivo de backup de:
        
        `` `/var/opt/tableau/tableau_server/data/tabsvc/files/backups/` ``
    - ziplogs—O arquivo ziplogs é gerado em:
        
        `/var/opt/tableau/tableau_server/data/tabsvc/files/log-archives`
- tsm sites
    
    - export—O arquivo .zip de exportação é gerado no seguinte diretório:
        
        `/var/opt/tableau/tableau_server/data/tabsvc/files/siteexports`
    - import—Durante o processo de importação, o Tableau Server busca os arquivos em:
        
        `/var/opt/tableau/tableau_server/data/tabsvc/files/siteimports`

## Obter o local atual do arquivo

Para ver o local atual do arquivo de um comando específico com `tsm configuration get`:

- Para comandos de manutenção de tsm:
    
    - backup and restore:
        
        `tsm configuration get -k basefilepath.backuprestore`
    - ziplogs:
        
        `tsm configuration get -k basefilepath.log_archive`
- Para comandos de sites tsm:
    
    - export
        
        `tsm configuration get -k basefilepath.site_export.exports`
    - import
        
        `tsm configuration get -k basefilepath.site_import.exports`

## Alterar locais atuais de caminho de arquivo base

Você pode alterar alguns locais usados pelo TSM para ações de arquivo usando o comando `tsm configuration set` para atualizar as variáveis `basefilepath`. Para obter detalhes sobre caminhos específicos de arquivo base, consulte [Opções do tsm configuration set](https://help.tableau.com/current/server-linux/pt-br/cli_configuration-set_tsm.htm).

A alteração da variável `basefilepath` não move os arquivos existentes do diretório original para o novo. Para que os arquivos de backup, restauração e log, ou os arquivos de exportação e importação de site residam no novo diretório especificado, é necessário movê-los manualmente. Você é responsável por criar o novo local e por definir as permissões corretas para permitir o acesso ao tsm a qualquer arquivo que será colocado aqui e à estrutura de diretório contendo esses arquivos. Para obter mais informações sobre as permissões e o tsm, consulte [Arquivos e permissões no TSM](https://help.tableau.com/current/server-linux/pt-br/file_permissions_tsm.htm). Se você alterar o caminho do arquivo base de backup/restauração, deverá executar o comando [tsm maintenance validate-backup-basefilepath](https://help.tableau.com/current/server-linux/pt-br/cli_maintenance_tsm.htm#tsmValidateBackupBasefilepath) (disponível na versão 2022.1 e posterior) para verificar se as permissões estão configuradas corretamente.

O comando `tsm maintenance backup` usa um local de preparo temporário no diretório de dados para ações de arquivo (montagem, extração) antes de salvar o arquivo de backup no local especificado pela variável `basefilepath.backuprestore`. A partir da versão 2026.2.0, se você configurar o TSM para usar o local especificado por `basefilepath.backuprestore`, o backup será montado em subdiretórios temporários sob o local especificado por `basefilepath.backuprestore`. Para versões anteriores à 2026.2.0, alterar o basefilepath não afeta o local onde o comando `tsm maintenance backup` monta o arquivo de backup.

- Para comandos de manutenção de tsm:
    
    - `backup` e `restore`
        
        Para alterar o diretório usado pelo comandos `backup` e `restore` , , execute o comando a seguir:
        
        `tsm configuration set -k basefilepath.backuprestore -v "/new/directory/path"`
    - Local de preparo de `backup`
        
        **Nota:** a capacidade de alterar o local de teste está disponível a partir da versão 2026.2.0.
        
        Para alterar o local de teste temporário usado pelos comandos `backup` para subdiretórios no local `basefilepath.backuprestore`, execute o seguinte comando:
        
        `tsm configuration set -k backuprestore.use_custom_staging_dir.enabled -v true`
        
        Quando definido como `true`, o comando `backup` usa diretórios temporários sob o local especificado pelo valor de `basefilepath.backuprestore`.
    - Para alterar o diretório dos ziplogs:
        
        `tsm configuration set -k basefilepath.log_archive -v "/new/directory/path"`
- Para comandos de sites tsm:
    
    - Para alterar o diretório de exportação de sites:
        
        `tsm configuration set -k basefilepath.site_export.exports -v "/new/directory/path"`
    - Para alterar o diretório de importação de sites:
        
        `tsm configuration set -k basefilepath.site_import.exports -v "/new/directory/path"`

Após alterar o local padrão do arquivo, é necessário fazer o seguinte:

1. Aplique as alterações pendentes:
    
    `tsm pending-changes apply`
    
    Se as alterações pendentes exigirem uma reinicialização do servidor, o comando `pending-changes apply` exibirá um prompt para que você saiba que ocorrerá uma reinicialização. Esse prompt será exibido mesmo que o servidor esteja parado, porém, nesse caso, não há reinicialização. Cancele o prompt com a opção `--ignore-prompt`, mas isso não altera o comportamento de reinicialização. Se as alterações não exigirem uma reinicialização, elas serão aplicadas sem um prompt. Para obter mais informações, consulte [tsm pending-changes apply](https://help.tableau.com/current/server-linux/pt-br/cli_pending-changes.htm#pending-changes-apply).
2. Interrompa o Tableau Server:
    
    `tsm stop`
3. Reinicie o Controlador TSM (como a conta de sistema do _tableau_):
    
    `sudo su -l tableau -c "systemctl --user restart tabadmincontroller_0.service"`
4. Espere alguns minutos até que o controlador reinicie. Confirme se o controlador foi reiniciado com este comando:
    
    `tsm status -v`
    
    Quando for possível executar o comando e o Controlador de administração do Tableau Server estiver listado como "em execução", o controle terá reiniciado.
5. Inicie o Tableau Server:
    
    `tsm start`