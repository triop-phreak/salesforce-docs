---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: af777a17081b1db9d49804ad6a2f79105605d81f8effd04177749a09de131dab
title: Migrar para novo hardware
collection: tableau
version: current
locale: pt-br
portal_url: https://docs.salesforce.com/tableau/current/pt-br/server/upgrade_migrate.md
canonical_url: https://help.tableau.com/current/server/pt-br/upgrade_migrate.htm
source_site: help.tableau.com
content_type: documentation
content_hash: ff1c3dc80b7f759005ebf8f3d2750e25b4523bbfc8c631a81eeb330afe8859e1
description: Migrate Tableau Server to new hardware.
---
[Pular para o conteúdo principal](#main-content)

# Migrar para novo hardware

Use o procedimento a seguir para migrar o Tableau Server de um computador para outro. Você pode fazer isso se estiver atualizando o hardware do computador em que o Tableau está em execução.

Mais especificamente, essas etapas descrevem como mover dados do Tableau Server de seu computador em produção para um novo computador no qual a versão do Tableau Server está instalada. Antes de iniciar, verifique se você seguiu as etapas em [Preparação para a atualização](https://help.tableau.com/current/server/pt-br/server-upgrade-prepare.htm), inclusive a criação de um backup e a coleta de todos os ativos que exigem ações manuais. Para obter detalhes, consulte [Executar um backup e uma restauração completos do Tableau Server](https://help.tableau.com/current/server/pt-br/backup_restore.htm). Você precisará disso para restaurar os dados e a configuração do Tableau Server.

Só é possível restaurar a partir de um backup que tenha o mesmo tipo de armazenamento de identidades que o servidor que está rodando. Por exemplo, um backup de um servidor que usa autenticação local pode ser restaurado para um Tableau Server inicializado por autenticação local, mas um backup de um servidor que usa autenticação por Diretório ativo não pode ser restaurado para um servidor inicializado por autenticação local.

**Observação:** essa operação inclui etapas que talvez precisem ser executadas com a linha de comando do TSM. Para usar a CLI do TSM, é necessário ter acesso de administrador à linha de comando em um dos nós em sua instalação e credenciais de administrador do TSM para executar comandos do TSM.

1. Desative a chave do produto na instalação original do Tableau Server. Você precisa fazer isso para poder ativá-la no computador novo. Para obter mais informações, consulte "Ativação da chave do produto do Tableau Server" abaixo.
2. Instale o Tableau Server no novo computador, ative a licença, faça as configurações iniciais e crie o usuário administrador. Para obter detalhes, consulte [Instalação e configuração do Tableau Server](https://help.tableau.com/current/server/pt-br/install_config_top.htm).
3. Copie o arquivo de backup _.tsbak_ na localização de pasta especificada pela variável `basefilepath.backuprestore`. Por padrão, é: `C:\ProgramData\Tableau\Tableau Server\data\tabsvc\files\backups\`.
    
    **Observação:** é possível alterar a localização do arquivo de backup. Para obter mais informações, consulte [tsm File Paths](https://help.tableau.com/current/server/pt-br/cli_default_filepaths_tsm.htm).
4. Em seguida, interrompa o Tableau Server:
    
    `tsm stop`
5. Restaure seus dados em produção para sua nova instalação do Tableau Server usando o comando `[tsm maintenance restore](https://help.tableau.com/current/server/pt-br/cli_maintenance_tsm.htm#tsm3)`:
    
    `tsm maintenance restore -f <filename>`
    
    em que `<filename>` é o nome do arquivo _.tsbak_ copiado na etapa 3.
    
    Para obter mais informações sobre a restauração de dados do Tableau Server, consulte [Restaurar de um backup](https://help.tableau.com/current/server/pt-br/db_restore.htm).
6. Inicie o servidor:
    
    `tsm start`
7. **Apenas instalações distribuídas**: instale o Tableau Server nos novos computadores que deseja adicionar ao novo cluster do Tableau Server. Consulte [Instalar e configurar nós adicionais](https://help.tableau.com/current/server/pt-br/install_additional_nodes.htm) para obter as etapas.
8. Se você não desativou a chave do produto no computador antigo, faça isso após testar a nova instalação do Tableau Server e confirme que está pronto para produção. Para obter detalhes, consulte "Ativação da chave do produto do Tableau Server" abaixo.
    
    **Observação**: caso não tenha uma conexão com a Internet, você deve criar um arquivo de ativação offline para concluir o processo de desativação. Consulte [Ativar o Tableau Server off-line](https://help.tableau.com/current/server/pt-br/activate_off.htm) para ver as etapas.

## Ativação da chave do produto do Tableau Server

Você pode ativar a mesma chave do produto do Tableau Server até três vezes. Isso permite testar o Tableau Server (por exemplo, em ambientes de área restrita ou de controle de qualidade), além de usar o Tableau na produção. Para maximizar suas ativações, desative a chave do produto ao remover o Tableau Server de um computador, a menos que esteja reinstalando o Tableau no mesmo computador. Isso faz com que você possa usar a ativação em um computador diferente. Por exemplo, se você mover o Tableau Server de um computador ou VM para outro, desative a chave do produto e remova o Tableau do computador original. Ao instalar o Tableau no novo computador, você pode ativar a chave nele sem conflitos. Caso use o licenciamento baseado em função, certifique-se de ativar uma chave de Creator ou Explorer ou você poderá perder o acesso de administrador ao Tableau. Se você estiver removendo o Tableau Server para reinstalá-lo no mesmo computador, não precisará desativar a chave. O Tableau usará a chave ao reinstalar. Por exemplo, se você estiver movendo o Tableau de uma unidade em um computador para uma unidade diferente no mesmo computador. Para obter mais informações sobre como desativar uma chave do produto, consulte [tsm licenses deactivate](https://help.tableau.com/current/server/pt-br/cli_licenses_tsm.htm#TSMDeactivate).