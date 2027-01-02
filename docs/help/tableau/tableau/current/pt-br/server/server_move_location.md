---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 1966a95df0bc1d5c972dca2a761bf5405600da6a576357c553c24b893e7a1308
title: Mover o Tableau Server para outra unidade
collection: tableau
version: current
locale: pt-br
portal_url: https://docs.salesforce.com/tableau/current/pt-br/server/server_move_location.md
canonical_url: https://help.tableau.com/current/server/pt-br/server_move_location.htm
source_site: help.tableau.com
content_type: documentation
content_hash: ce96068cffa412fff2119d8c679d7c28225821249f83392e0a836073470388fb
description: Move Tableau Server to another drive on Windows.
---
[Pular para o conteúdo principal](#main-content)

# Mover o Tableau Server para outra unidade

Como padrão, o Tableau Server no Windows é instalado na unidade do sistema (geralmente, C:\\). Isso significa que todos os arquivos de programa e dados estão instalados naquela unidade. Se precisar mover o Tableau Server para uma unidade diferente (se uma nova política exigir que você não tenha dados de aplicativo na unidade do sistema, por exemplo, ou fique sem espaço na unidade original), você poderá fazer isso seguindo o procedimento abaixo. As etapas são projetadas como um exemplo para transferir o Tableau Server de uma unidade para outra no mesmo computador e podem não refletir exatamente a sua instalação e configuração. Para obter instruções sobre como mover o Tableau Server para um novo computador, consulte [Migrar para novo hardware](https://help.tableau.com/current/server/pt-br/upgrade_migrate.htm).

## Antes de começar

Antes de começar, certifique-se de:

- Faça um backup atual dos seus dados e ativos a partir da instalação existente, bem como uma exportação de configurações. Você precisa dele para restaurar sua instalação do Tableau Server na nova unidade. Para obter detalhes sobre como criar um backup, consulte [Executar um backup e uma restauração completos do Tableau Server](https://help.tableau.com/current/server/pt-br/backup_restore.htm).
    
    Só é possível restaurar a partir de um backup que tenha o mesmo tipo de armazenamento de identidades que o servidor que está rodando. Por exemplo, um backup de um servidor que usa autenticação local pode ser restaurado para um Tableau Server inicializado por autenticação local, mas um backup de um servidor que usa autenticação por Diretório ativo não pode ser restaurado para um servidor inicializado por autenticação local.
- Tenha credenciais administrativas no computador do Tableau Server. Este é o local em que você trabalhará e precisará estar registrado no computador, como administrador.
- Ter uma cópia do programa de instalação para a versão do Tableau Server que está transferindo. Você precisa disso para instalar o Tableau Server em uma nova unidade.
- Saber quais métodos de autenticação a sua instalação atual está usando Por exemplo, se o Tableau Server estiver configurado para SSL, SAML ou Kerberos, você precisará fazer backup dos arquivos de certificado ou keytab separadamente e, em seguida, copiá-los para a nova unidade após reinstalar o Tableau Server.
- Conheça e compreenda quaisquer definições e configurações iniciais de nó em sua instalação atual.

Quando estiver pronto para mover o Tableau Server para outra unidade e tiver feito o backup total dos dados e de todos os ativos e salvá-los em um local seguro em um computador diferente:

1. Abra um prompt de comando como um administrador no computador inicial do Tableau Server.
2. Altere para o diretório de scripts (Como padrão:`C:\Program Files\Tableau\Tableau Server\packages\scripts.<version_code>\`) e execute o script obliterate para remover completamente o Tableau Server do computador:
    
    tableau-server-obliterate.cmd -a -y -y -y
3. Reinicie o computador.
4. Instale o Tableau Server no novo drive. Faça isso ao executar o programa de Instalação. Para obter detalhes, consulte [Instalar o TSM](https://help.tableau.com/current/server/pt-br/setup.htm).
5. Ativar e registrar o Tableau Server. Consulte [Ativar e registrar o Tableau Server](https://help.tableau.com/current/server/pt-br/activate.htm).
    
    No final do processo de instalação, uma janela de navegador será aberta, e você receberá um prompt para criar um usuário administrativo inicial. Feche-o sem criar o usuário.
6. Configurar as definições do nó inicial. Consulte [Configurar as definições do nó inicial](https://help.tableau.com/current/server/pt-br/config_general.htm)
7. Copie o arquivo de backup _.tsbak_ na localização de pasta especificada pela variável `basefilepath.backuprestore`. Por padrão, ele é: `` `C:\ProgramData\Tableau\Tableau Server\data\tabsvc\files\backups\` ``
    
    **Observação:** é possível alterar a localização do arquivo de backup. Para obter mais informações, consulte [tsm File Paths](https://help.tableau.com/current/server/pt-br/cli_default_filepaths_tsm.htm).
8. Abra um prompt de comando como administrador.
9. Interrompa o Tableau Server:
    
    `tsm stop`
10. Restaure o backup de dados e ativos do Tableau Server salvos anteriormente. Isso inclui restaurar seu banco de dados e quaisquer ativos que precisem ser restaurados manualmente e importar as configurações exportadas da instalação original.
    
    Para obter detalhes, consulte [Restauração de uma funcionalidade do núcleo do Tableau Server](https://help.tableau.com/current/server/pt-br/backup_restore.htm#Restorin).
11. Inicie o Tableau Server:
    
    tsm start

## Ativação da chave do produto do Tableau Server

Você pode ativar a mesma chave do produto do Tableau Server até três vezes. Isso permite testar o Tableau Server (por exemplo, em ambientes de área restrita ou de controle de qualidade), além de usar o Tableau na produção. Para maximizar suas ativações, desative a chave do produto ao remover o Tableau Server de um computador, a menos que esteja reinstalando o Tableau no mesmo computador. Isso faz com que você possa usar a ativação em um computador diferente. Por exemplo, se você mover o Tableau Server de um computador ou VM para outro, desative a chave do produto e remova o Tableau do computador original. Ao instalar o Tableau no novo computador, você pode ativar a chave nele sem conflitos. Caso use o licenciamento baseado em função, certifique-se de ativar uma chave de Creator ou Explorer ou você poderá perder o acesso de administrador ao Tableau. Se você estiver removendo o Tableau Server para reinstalá-lo no mesmo computador, não precisará desativar a chave. O Tableau usará a chave ao reinstalar. Por exemplo, se você estiver movendo o Tableau de uma unidade em um computador para uma unidade diferente no mesmo computador. Para obter mais informações sobre como desativar uma chave do produto, consulte [tsm licenses deactivate](https://help.tableau.com/current/server/pt-br/cli_licenses_tsm.htm#TSMDeactivate).

Ao remover o Tableau Server usando o script obliterate, você tem a opção de desativar o script e excluir as informações da chave do produto do Tableau usando um alterandor "`-l`". Isso desativará e removerá todas as informações de licença do Tableau, incluindo o Tableau Desktop se você tiver o instalado. Se você souber que deseja desativar a chave, recomendamos desativar a chave _antes_ de executar o script. Para obter mais informações, consulte [Remover o Tableau Server do computador](https://help.tableau.com/current/server/pt-br/remove_tableau.htm).