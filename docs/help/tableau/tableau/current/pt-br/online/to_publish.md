---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 224b9a0c5dfc543470afadb7043dad3147db7ce275639cf4628c53a8a33a8020
title: Gerenciar dados
collection: tableau
version: current
locale: pt-br
portal_url: https://docs.salesforce.com/tableau/current/pt-br/online/to_publish.md
canonical_url: https://help.tableau.com/current/online/pt-br/to_publish.htm
source_site: help.tableau.com
content_type: documentation
content_hash: f9c90d7bebae0f19a7d3129e821c662471c2461391fe6f631f553780ff85c27d
description: Plan and manage publishing content to your Tableau Cloud site.
---
[Pular para o conteúdo principal](#main-content)

# Gerenciar dados

Após configurar o site do Tableau Cloud com suas opções de logotipo e autenticação, você pode começar a organizar a estrutura _conteúdo_ para o modo que você e seus usuário desejam compartilhar os dados do Tableau. Para popular seu site do Tableau Cloud com conteúdo (dados, relatórios e assim por diante), você ou os seus profissionais de dados na sua empresa _publica_ tal conteúdo. Dependendo do tipo de licença, os usuários podem se conectar ao Tableau Desktop e publicar o conteúdo dele, ou do ambiente de edição na Web do Tableau Cloud.

Os tipos de conteúdo que você pode publicar incluem fontes de dados autônomos que os usuários podem compartilhar entre várias pastas de trabalho com conexões de dados _inseridas_ que tenham visualizações baseadas naqueles dados. Cada um desses tipos tem vantagens e desvantagens, que serão explicadas em [Recursos de publicação](#publishing-resources-user-help-links) a seguir.

## Determinar as necessidades da sua empresa

Como administrador de site, antes de abrir o site para publicação, avalie a quantidade de preparação necessária que acredite ser apropriada para seu nível de uso do Tableau Cloud:

- Se você não tiver requisitos rigorosos sobre acesso de dados — por exemplo, tem poucos usuários que compartilham os mesmos dados — leia [Recursos de publicação](#publishing-resources-user-help-links), começando com as etapas de publicação e ajuste as práticas de publicação e gerenciamento de conteúdo durante a leitura.
- Se as pessoas usarem o Tableau em áreas diferentes da sua empresa, ou se houver muitos usuários do Tableau, recomendamos usar os [Recursos de publicação](#publishing-resources-user-help-links) para criar um ambiente de teste e solucionar problemas de acesso e descoberta. Você ainda pode ajustar as práticas, mas não é fácil fazer isso após abrir o site para um grande grupo de usuários ativos.
    
    Os exemplos de fatores adicionais que você pode considerar são autorização (permissão de acesso para pessoas e sites), segurança de dados e requisitos de conformidade, minimização da necessidade do usuário entrar em contato para ajuda, se não puderem descobrir onde publica ou encontrar seus dados e assim por diante. Para obter informações, consulte [Configurar projetos, grupos, conjuntos de grupos e permissões para o serviço de autoatendimento gerenciado](https://help.tableau.com/current/online/pt-br/projects_data_gov.htm)

### Resumo do processo de publicação

No Tableau Desktop, você abre a pasta de trabalho ou a conexão de dados que deseja carregar para o Tableau Cloud e vai para o menu servidor para publicá-la.

Durante as etapas de publicação, você faz logon no Tableau Cloud, inserindo o endereço do Tableau Cloud (https://online.tableau.com) e as suas credenciais.

As etapas de publicação requerem que você tome decisões relacionadas a como você e as outras pessoas em sua empresa acessarão sua fonte de dados ou pasta de trabalho. Em alguns casos, isso pode envolver algumas camadas de complexidade e ajuda que você compreenda como essas camadas se encaixam. Use os tópicos nas listas a seguir para determinar o nível de complexidade que você precisa e estabelecer as diretrizes apropriadas.

### Recursos de publicação

Esses recursos são parte da Ajuda do Usuário do Tableau e são abertos em uma nova janela do navegador.

- **Conceitos de publicação**
    
    [Preparação para publicação em uma pasta de trabalho](https://help.tableau.com/current/pro/desktop/pt-br/publish_workbooks_prepare.htm)
    
    [Publicar fontes de dados e pastas de trabalho](https://help.tableau.com/current/pro/desktop/pt-br/publish_overview.htm)
    
    [Práticas recomendadas para fontes de dados publicadas](https://help.tableau.com/current/pro/desktop/pt-br/publish_datasources_about.htm)
- **Etapas de publicação básica para colaboração informal**
    
    [Etapas simples para compartilhar uma pasta de trabalho](https://help.tableau.com/current/pro/desktop/pt-br/publish_workbooks_share.htm)
- As etapas completas de planejamento e publicação de fonte de dados para atender aos padrões de conformidade e segurança, criar uma “fonte verdadeira” de dados e usar práticas recomendadas
    
    [Planejar a fonte de dados](https://help.tableau.com/current/pro/desktop/pt-br/datasource_plan.htm "Abre o artigo vinculado em uma nova guia do navegador")
    
    [Publicar uma fonte de dados](https://help.tableau.com/current/pro/desktop/pt-br/publish_datasources.htm)
    
    [Publicar uma pasta de trabalho](https://help.tableau.com/current/pro/desktop/pt-br/publish_workbooks_howto.htm)

## Limite de armazenamento do Tableau Cloud

Um site tem um limite de armazenamento de 1 TB para pastas de trabalho e extrações. O limite de armazenamento não é configurável. Para empresas que exigem mais armazenamento, o licenciamento do Tableau ou do Tableau Enterprise pode ser uma boa opção. Para obter mais informações, consulte [Conheça os modelos de licenças](https://help.tableau.com/current/online/pt-br/license_product_keys.htm).

Para obter especificações técnicas adicionais para o Tableau Cloud, consulte [Especificações técnicas](https://www.tableau.com/pt-br/products/techspecs) no site do Tableau.

## Suporte de conexão de dados do Tableau Cloud

Você pode publicar fontes de dados e pastas de trabalho usando conexões diretas (em tempo real) ou de extração no banco de dados subjacente. Você também pode publicar fontes de dados de várias conexões, que usam um ou ambos os tipos de conexão. As conexões do banco de dados definidas na pasta de trabalho ou na fonte de dados determinam como você pode publicar e manter os dados atualizados no Tableau Cloud.

Se estiver familiarizado com os tipos de conexão e quiser uma lista mais específica dos tipos de dados e as conexões suportadas, consulte [Manter dados atualizados](https://help.tableau.com/current/online/pt-br/to_keep_data_fresh.htm). Caso contrário, continue lendo.

### Tipos de conector que suportam conexões diretas (em tempo real) ao Tableau Cloud

Ao usar as conexões em tempo real, as pastas de trabalho e as fontes de dados publicadas sempre refletirão o que é atual no banco de dados subjacente.

O Tableau Cloud é compatível com as conexões em tempo real para:

- Os dados do Google BigQuery, Amazon Redshift ou os dados baseados em SQL hospedados em uma plataforma na nuvem, por exemplo, Amazon RDS, Microsoft SQL Azure ou serviço similar.
    
    Para conexões diretas com dados na nuvem, normalmente é necessário adicionar Tableau Cloud à lista autorizada do provedor de dados.
- Dados relacionais locais, como o SQL Server ou o Oracle, ao usar o Tableau Bridge para manter a conexão.
    
    Para saber mais sobre o Tableau Bridge, consulte [Usar o Bridge manter os dados atualizados](https://help.tableau.com/current/online/pt-br/qs_refresh_local_data.htm).

É possível inserir credenciais de banco de dados em conexões em tempo real para que todos os usuários que tenham acesso ao conteúdo publicado possam visualizar os dados subjacentes. Ou você pode solicitar que os usuários forneçam suas próprias credenciais de banco de dados. Nesse caso, mesmo que eles possam abrir o conteúdo publicado no servidor, será necessário fazer logon no banco de dados subjacente para visualizá-lo.

### Tipos de conectores que suportam conexões de extração

Para qualquer tipo de dado que o Tableau pode se conectar, os usuários podem publicar extrações com credenciais de banco de dados inseridas e configurar agendas de atualização recorrentes.

É possível criar uma extração no Tableau Desktop, antes de iniciar o processo de publicação, para um controle mais preciso sobre a definição da conexão. Faça isso se quiser publicar uma amostra dos dados ou definir a capacidade de atualização incremental. Caso contrário, o Tableau cria a extração durante a publicação e é possível fazer apenas atualizações completas.

Após o Tableau completar a etapa de publicação, ele o guiará pelas etapas para a definição de uma agenda de atualização dos seus dados. Se a fonte de dados ou a pasta de trabalho do Tableau se conecta aos dados subjacentes na nuvem, as atualizações são executadas diretamente no Tableau Cloud. Se os dados subjacentes estiverem na sua rede local, é possível usar o Tableau Bridge.

Para saber mais sobre o Tableau Bridge, consulte [Usar o Bridge manter os dados atualizados](https://help.tableau.com/current/online/pt-br/qs_refresh_local_data.htm).

## Outros artigos nesta seção