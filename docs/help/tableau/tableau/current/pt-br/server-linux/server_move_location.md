---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 87c486980c9856b7746f2d7c150daa71318dfbf9f40deec18c2759ba87dc6d7b
title: Mover o Tableau Server para outra unidade
collection: tableau
version: current
locale: pt-br
portal_url: https://docs.salesforce.com/tableau/current/pt-br/server-linux/server_move_location.md
canonical_url: https://help.tableau.com/current/server-linux/pt-br/server_move_location.htm
source_site: help.tableau.com
content_type: documentation
content_hash: cd47ebca6972872e1b5020d3ba408f175e5c98448a6f372a8bc9b54089e04aa8
description: Move Tableau Server to another drive on Windows.
---
[Pular para o conteúdo principal](#main-content)

# Mover o Tableau Server para outra unidade

Se precisar mover o Tableau Server para uma unidade diferente (se uma nova política exigir que você não tenha dados de aplicativo na unidade do sistema, por exemplo, ou fique sem espaço na unidade original), você poderá fazer isso seguindo o procedimento abaixo. As etapas são projetadas como um exemplo para transferir o Tableau Server de uma unidade para outra no mesmo computador e podem não refletir exatamente a sua instalação e configuração. Para obter instruções sobre como mover o Tableau Server para um novo computador, consulte [Migrar para novo hardware](https://help.tableau.com/current/server-linux/pt-br/upgrade_migrate.htm).

## Antes de começar

Antes de começar, certifique-se de:

- Faça um backup atual dos seus dados e ativos a partir da instalação existente, bem como uma exportação de configurações. Você precisa dele para restaurar sua instalação do Tableau Server na nova unidade. Para obter detalhes sobre como criar um backup, consulte [Executar um backup e uma restauração completos do Tableau Server](https://help.tableau.com/current/server-linux/pt-br/backup_restore.htm).
    
    Só é possível restaurar a partir de um backup que tenha o mesmo tipo de armazenamento de identidades que o servidor que está rodando. Por exemplo, um backup de um servidor que usa autenticação local pode ser restaurado para um Tableau Server inicializado por autenticação local, mas um backup de um servidor que usa autenticação por Diretório ativo não pode ser restaurado para um servidor inicializado por autenticação local.
- Tenha acesso ao computador do Tableau Server com uma conta que seja membro do grupo `tsmadmin` . Este é o local em que você trabalhará e precisará estar registrado no computador com uma conta que seja membro do grupo `tsmadmin` .
- Ter uma cópia do programa de instalação para a versão do Tableau Server que está transferindo. Você precisa disso para instalar o Tableau Server em uma nova unidade.
- Saber quais métodos de autenticação a sua instalação atual está usando Por exemplo, se o Tableau Server estiver configurado para SSL, SAML ou Kerberos, você precisará fazer backup dos arquivos de certificado ou keytab separadamente e, em seguida, copiá-los para a nova unidade após reinstalar o Tableau Server.
- Conheça e compreenda quaisquer definições e configurações iniciais de nó em sua instalação atual.

Quando estiver pronto para mover o Tableau Server para outra unidade e tiver feito o backup total dos dados e de todos os ativos e salvá-los em um local seguro em um computador diferente:

1. Abra uma sessão de terminal no nó inicial com uma conta que seja membro do grupo `tsmadmin`.
2. Execute o script `tableau-server-obliterate`:
    
    sudo /opt/tableau/tableau\_server/packages/scripts.<version\_code>/tableau-server-obliterate -a -y -y -y 
    
    Se a sua instalação do Tableau Server for de vários nós (distribuída), execute o script tableau-server-obliterate em cada nó do cluster.
3. Reinicie o computador no qual você executou o script `tableau-server-obliterate`.
4. Instale e inicialize o Tableau Server no novo computador. Para obter detalhes, consulte [Instalar e inicializar o TSM](https://help.tableau.com/current/server-linux/pt-br/setup.htm).
5. [Ativar e registrar o Tableau Server](https://help.tableau.com/current/server-linux/pt-br/activate.htm).
6. (Opcional). [Configurar o firewall local](https://help.tableau.com/current/server-linux/pt-br/config_firewall_linux.htm).
7. (Opcional). Verifique o LDAP.
8. Inicialize o Tableau Server. Consulte [Configurar as definições do nó inicial](https://help.tableau.com/current/server-linux/pt-br/config_general.htm).
9. Copie o arquivo de backup _.tsbak_ na localização de pasta especificada pela variável `basefilepath.backuprestore`. Por padrão, ele é: `/var/opt/tableau/tableau_server/data/tabsvc/files/backups/`
    
    **Observação:** é possível alterar a localização do arquivo de backup. Para obter mais informações, consulte [tsm File Paths](https://help.tableau.com/current/server-linux/pt-br/cli_default_filepaths_tsm.htm).
10. Interrompa o Tableau Server:
    
    `tsm stop`
11. Restaure o backup de dados e ativos do Tableau Server salvos anteriormente. Isso inclui a restauração do banco de dados e os ativos que precisam ser restaurados manualmente.
    
    Para obter detalhes, consulte [Restauração de uma funcionalidade do núcleo do Tableau Server](https://help.tableau.com/current/server-linux/pt-br/backup_restore.htm#Restorin).
12. Inicie o Tableau Server:
    
    tsm start

## Ativação da chave do produto do Tableau Server

Você pode ativar a mesma chave do produto do Tableau Server até três vezes. Isso permite testar o Tableau Server (por exemplo, em ambientes de área restrita ou de controle de qualidade), além de usar o Tableau na produção. Para maximizar suas ativações, desative a chave do produto ao remover o Tableau Server de um computador, a menos que esteja reinstalando o Tableau no mesmo computador. Isso faz com que você possa usar a ativação em um computador diferente. Por exemplo, se você mover o Tableau Server de um computador ou VM para outro, desative a chave do produto e remova o Tableau do computador original. Ao instalar o Tableau no novo computador, você pode ativar a chave nele sem conflitos. Caso use o licenciamento baseado em função, certifique-se de ativar uma chave de Creator ou Explorer ou você poderá perder o acesso de administrador ao Tableau. Se você estiver removendo o Tableau Server para reinstalá-lo no mesmo computador, não precisará desativar a chave. O Tableau usará a chave ao reinstalar. Por exemplo, se você estiver movendo o Tableau de uma unidade em um computador para uma unidade diferente no mesmo computador. Para obter mais informações sobre como desativar uma chave do produto, consulte [tsm licenses deactivate](https://help.tableau.com/current/server-linux/pt-br/cli_licenses_tsm.htm#TSMDeactivate).

Ao remover o Tableau Server usando o script obliterate, você tem a opção de desativar o script e excluir as informações da chave do produto do Tableau usando um alterandor "`-l`". Isso desativará e removerá todas as informações de licença do Tableau, incluindo o Tableau Desktop se você tiver o instalado. Se você souber que deseja desativar a chave, recomendamos desativar a chave _antes_ de executar o script. Para obter mais informações, consulte [Remover o Tableau Server do computador](https://help.tableau.com/current/server-linux/pt-br/remove_tableau.htm).