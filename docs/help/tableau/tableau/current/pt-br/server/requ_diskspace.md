---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: e3cbf1d1dfcabf7aebaba5bb30c9a4fdf041b6cf4d9ca2625b4dc2d772066e59
title: Requisitos de disco
collection: tableau
version: current
locale: pt-br
portal_url: https://docs.salesforce.com/tableau/current/pt-br/server/requ_diskspace.md
canonical_url: https://help.tableau.com/current/server/pt-br/requ_diskspace.htm
source_site: help.tableau.com
content_type: documentation
content_hash: c30d5d1d1193f17ee9fee6d53531e51eefbbfe0acf78688efd93bcbab46632a8
description: Understand disk space requirements for Tableau Server.
---
[Pular para o conteúdo principal](#main-content)

# Requisitos de espaço em disco

Em geral, ao estimar a quantidade de espaço adicional em disco a ser alocado para a utilização diária do Tableau Server, você deve considerar se as extrações serão ou não publicadas no Tableau Server, além de considerar o número de pastas de trabalho que você espera publicar no Tableau Server . Se você prevê o uso de extrações, o Tableau recomenda que você comece com algumas centenas de gigabytes (GB). Se você não prever o uso de extrações, pode precisar de cerca de 50 GB para atender às suas necessidades de uso. Para configurar alertas de espaço em disco, consulte [Configurar notificação de evento do servidor](https://help.tableau.com/current/server/pt-br/email.htm#drive-space).

Procurando o Tableau Server no Linux? Consulte [Requisitos de espaço em disco](https://help.tableau.com/current/server-linux/pt-br/requ_diskspace.htm).

É fundamental que o Tableau Server tenha espaço em disco suficiente. Se você ficar sem espaço em disco em qualquer nó em uma instalação do Tableau Server, poderá ter um desempenho errático, incluindo não poder acessar o Tableau Server ou a Interface Web TSM. Para obter as etapas de solução de problemas, consulte [Solucionar problemas de uso do espaço em disco nos nós do Tableau Server](https://help.tableau.com/current/server/pt-br/trouble_disk_space.htm)base de dados de conhecimento de nós do Tableau Server.

Aqui estão os fatores que afetam os requisitos de espaço em disco e onde você pode optar por instalar o Tableau Server:

## Tamanho da unidade e tipo de partição

O tipo de partição usada na unidade do Tableau Server pode afetar a quantidade de espaço disponível para a instalação do Tableau Server.

- As partições Master Moot Record (MBR) são compatíveis com partições e discos rígidos de até 2 terabytes (2T) e podem ser usadas em drives de inicialização.
- O particionamento da tabela de partição GUID (GPT) é compatível com a partições e discos rígidos de até 18 exabytes de tamanho, mas não pode ser usado em unidades de inicialização. Essas são uma boa escolha ao instalar o Tableau Server em uma unidade adicional, pois fornecem muito espaço em disco, permitindo que as empresas aumentem ao longo do tempo.

## Publicar extrações no Tableau Server

Considere o número de extrações que será publicado no Tableau Server e o tamanho de cada extração. Teste as suas necessidades ao publicar várias extrações no Tableau Server e, em seguida, verifique o espaço em disco usado. Você pode usar essa quantidade de espaço em disco para ajudar a descobrir quantas extrações serão publicadas no Tableau Server no decorrer do tempo, além de como cada extração existente terá o tamanho aumentado.

## Atualização de extrações

Considere o espaço necessário pelo diretório temp durante uma atualização de extração. O diretório temp, que armazena uma extração durante a atualização, pode necessitar de um tamanho três vezes maior que o do arquivo final.

## Criação de muitas pasta de trabalho

Se estiver usando as pastas de trabalho, considere o número de pastas de trabalho que serão publicadas no Tableau Server. As pastas de trabalho individuais costuma ocupar uma pequena quantidade de espaço em disco. Entretanto, se você pretende publicar milhares de pastas de trabalho, pode desejar alocar espaço em disco adicional para acomodá-las.

## Registros

Para ajudar com o gerenciamento diários e a solução de problemas, o Tableau Server cria arquivos de registro como parte das operações normais. Dependendo do nível em que o registro está configurado, ele pode afetar bastante a quantidade de espaço em disco necessário no PC do Tableau Server.

## Processos de backup e restauração

O espaço em disco livre necessário para criar um backup varia dependendo da quantidade de dados nos serviços de armazenamento de arquivos e Repositório do Tableau Server, além de sua localização com o serviço tabadmincontroller. Durante os backups, as tarefas em segundo plano para limpeza de extrações antigas são temporariamente pausadas. Isso significa que, durante o backup, as atualizações de extração deixarão os arquivos extras no lugar, adicionando ao uso de espaço em disco. Se o backup demorar muito ou se a organização usar muitas extrações regularmente atualizadas, isso poderá resultar em uma quantidade significativa de uso de espaço em disco temporário. Esses arquivos temporários serão removidos depois que o backup for concluído.

A tabela a seguir lista os requisitos de espaço em disco para backup com base em se o nó hospeda o repositório, no armazenamento de arquivos, no controlador ou alguma combinação deles. Em ambientes do Tableau Server com vários nós, você precisa estimar o espaço em disco necessário em cada nó.

<table style="max-width: 100%;" class="simple-table"><colgroup><col style="width: 110px;"><col style="width: 110px;"><col style="width: 107px;"><col></colgroup><tbody><tr><th>Repositório</th><th>Armazenamento de arquivo</th><th>Controlador</th><th>Espaço em disco necessário</th></tr><tr><td style="text-align: center;"><img src="https://help.tableau.com/current/server/pt-br/Img/greencheckmark.png" alt="Ícone de marca de seleção indicando sucesso."></td><td>&nbsp;</td><td>&nbsp;</td><td><p>Dados de repositório 3x + 250 MB</p><p>Para obter uma estimativa dos dados do repositório, verifique o tamanho do diretório <code>&lt;data directory&gt;/pgsql/data/base</code>.</p><p>Para obter o tamanho exato dos dados de repositório, abra o arquivo de backup e use o tamanho do arquivo workgroup.pg_dump.</p></td></tr><tr><td>&nbsp;</td><td style="text-align: center;"><img src="https://help.tableau.com/current/server/pt-br/Img/greencheckmark.png" alt="Ícone de marca de seleção indicando sucesso."></td><td>&nbsp;</td><td><p>Dados do armazenamento de arquivos 1.5x</p><p>Para obter uma estimativa dos dados do armazenamento de arquivos (extrações, fluxos etc.), verifique o tamanho do diretório <code>&lt;data directory&gt;/dataengine</code>.</p></td></tr><tr><td>&nbsp;</td><td>&nbsp;</td><td style="text-align: center;"><img src="https://help.tableau.com/current/server/pt-br/Img/greencheckmark.png" alt="Ícone de marca de seleção indicando sucesso."></td><td>Dados de repositórios 3x + 250 MB + dados do armazenamento de arquivos 1,5x</td></tr><tr><td style="text-align: center;"><img src="https://help.tableau.com/current/server/pt-br/Img/greencheckmark.png" alt="Ícone de marca de seleção indicando sucesso."></td><td style="text-align: center;"><img src="https://help.tableau.com/current/server/pt-br/Img/greencheckmark.png" alt="Ícone de marca de seleção indicando sucesso."></td><td>&nbsp;</td><td>Dados de repositórios 3x + 250 MB + dados do armazenamento de arquivos 1,5x</td></tr><tr><td>&nbsp;</td><td style="text-align: center;"><img src="https://help.tableau.com/current/server/pt-br/Img/greencheckmark.png" alt="Ícone de marca de seleção indicando sucesso."></td><td style="text-align: center;"><img src="https://help.tableau.com/current/server/pt-br/Img/greencheckmark.png" alt="Ícone de marca de seleção indicando sucesso."></td><td>Dados de repositórios 3x + 250 MB + dados do armazenamento de arquivos 1,5x</td></tr><tr><td style="text-align: center;"><img src="https://help.tableau.com/current/server/pt-br/Img/greencheckmark.png" alt="Ícone de marca de seleção indicando sucesso."></td><td>&nbsp;</td><td style="text-align: center;"><img src="https://help.tableau.com/current/server/pt-br/Img/greencheckmark.png" alt="Ícone de marca de seleção indicando sucesso."></td><td>Dados de repositórios 3x + 250 MB + dados do armazenamento de arquivos 1,5x</td></tr><tr><td style="text-align: center;"><img src="https://help.tableau.com/current/server/pt-br/Img/greencheckmark.png" alt="Ícone de marca de seleção indicando sucesso."></td><td style="text-align: center;"><img src="https://help.tableau.com/current/server/pt-br/Img/greencheckmark.png" alt="Ícone de marca de seleção indicando sucesso."></td><td style="text-align: center;"><img src="https://help.tableau.com/current/server/pt-br/Img/greencheckmark.png" alt="Ícone de marca de seleção indicando sucesso."></td><td>Dados de repositórios 3x + 250 MB + dados do armazenamento de arquivos 1,5x</td></tr></tbody></table>

#### Requisitos de recuperação do espaço em disco

Você deve ter o espaço em disco adequado para que o processo de restauração do banco de dados seja executado com êxito.

Para restaurar o Tableau Server:

- Em nós de controlador, você precisa de espaço livre igual ao tamanho do arquivamento de backup.
- Em nós de repositório, você precisa de espaço livre igual ao triplo do tamanho dos dados do repositório no arquivamento de backup, além de 250 MB e do tamanho do diretório de dados pgsql.
- Em nós de armazenamento de arquivos, você precisa de espaço livre igual ao dobro do tamanho da pasta do mecanismo de dados no arquivamento de backup.

## Exportar e importar o site.

As exportações e importações de sites exigem espaço em disco adequado, assim como os processos de backup e restauração. No mínimo, você deve ter espaço suficiente para o arquivo exportado. Você pode usar os requisitos de backup e restauração como orientação para a quantidade de espaço em disco necessária ao fazer exportações e importações de sites.

A exportação de arquivo é gerada para o diretório definido na variável `basefilepath.site_export.exports` do TSM. Para obter detalhes adicionais, consulte [tsm sites export](https://help.tableau.com/current/server/pt-br/cli_sites_tsm.htm#TSMExport).

Para obter mais informações sobre os caminhos do arquivo e como alterá-los, consulte [tsm File Paths](https://help.tableau.com/current/server/pt-br/cli_default_filepaths_tsm.htm).