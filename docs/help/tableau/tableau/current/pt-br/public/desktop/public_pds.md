---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: dbff7387fd604168faef20bfc0efebe7db24e236f252cfb3a32c245d1e4ff694
title: Trabalhar com fontes de dados publicadas no Tableau Public
collection: tableau
version: current
locale: pt-br
portal_url: https://docs.salesforce.com/tableau/current/pt-br/public/desktop/public_pds.md
canonical_url: https://help.tableau.com/current/public/desktop/pt-br/public_pds.htm
source_site: help.tableau.com
content_type: documentation
content_hash: f630f85b186d9f75ee39d9e5ecfd9a316deedd749963ba3544c1988fe55f2f1a
description: Para criar uma visualização no Tableau Public, o primeiro passo é conectar-se aos dados que você deseja visualizar
products:
  - Tableau Public
---
[Pular para o conteúdo principal](#main-content)

# Trabalhar com fontes de dados publicadas no Tableau Public

Para criar uma visualização no Tableau Public, o primeiro passo é conectar-se aos dados que você deseja visualizar.Você tem a opção de se conectar a um arquivo, usar um conector para dados na nuvem ou se conectar a uma fonte de dados publicada.Para obter mais informações sobre conectar-se a dados no Tableau Public, consulte [Criadores: conectar a dados na Web](https://help.tableau.com/current/public/desktop/pt-br/creator_connect.htm).

Se você se conectar a um arquivo ou usar um conector, a extração de dados e as informações de conexão serão inseridas na sua visualização. Para usar o mesmo arquivo de fonte de dados para várias visualizações, você deve carregar o arquivo separadamente para cada visualização. Uma fonte de dados publicada separa os dados da visualização para que várias visualizações possam se conectar à mesma fonte de dados, e essa fonte de dados é gerenciada como sua própria entidade.Isso significa que, se a fonte de dados publicada for atualizada, essas alterações estarão disponíveis para todas as visualizações conectadas.

## Criar uma visualização com uma fonte de dados publicada

Conectar-se a uma fonte de dados publicada facilita experimentar no Tableau Public.Com uma fonte de dados publicada, você não precisa se preocupar em encontrar os dados apropriados e colocá-los na forma correta para uso com o Tableau.As fontes de dados publicadas são listadas no site do Tableau Public e prontas para conectar.

**Observação:** não é possível se conectar a fontes de dados publicadas no Tableau Public Desktop Edition.

1. No site do Tableau Public, acesse [Fontes de dados publicadas](https://public.tableau.com/app/published-data-sources).Certifique-se de que esteja usando um computador desktop para acessar esta página.Você não pode criar visualizações em um dispositivo móvel.
2. Leia as descrições das fontes de dados para localizar uma que pareça interessante.
3. Em Ações de uma fonte de dados, selecione Criar visualização. Você será levado diretamente para a tela de criação na Web do Tableau Public, onde pode começar a visualizar os dados.

Também é possível se conectar a uma fonte de dados publicada ao criar uma viz do zero com a criação na Web do Tableau Public.Na caixa de diálogo Conectar a dados que aparece ao criar uma visualização, selecione No Tableau Public para navegar por fontes de dados publicadas.

## Criar uma fonte de dados publicada

Para reutilizar a mesma fonte de dados em várias visualizações, crie uma fonte de dados publicada.Quando você publica uma fonte de dados no Tableau Public, outros usuários também podem criar visualizações com base nessa fonte de dados.Se você não vir a opção para criar uma fonte de dados publicada em seu perfil, não terá permissão para criar uma.

1. No seu perfil do Tableau Public, selecione Criar > Fonte de dados.
2. Na caixa de diálogo Conectar a dados, selecione o arquivo ou o conector a ser usado na sua fonte de dados.
3. Na guia Fonte de dados, arraste os dados para a tela e configure quaisquer relacionamentos ou uniões de colunas.Para obter informações sobre como configurar uma fonte de dados, consulte [Configurar fontes de dados](https://help.tableau.com/current/public/desktop/pt-br/datasource_prepare.htm).
4. Ao terminar de configurar seus dados, selecione Publicar como…
5. Insira um nome para a sua fonte de dados e selecione Publicar.
6. Adicione a descrição e a marca para a fonte de dados.Para a Descrição, insira informações sobre o que a fonte de dados contém, de onde vieram os dados ou outros detalhes.A descrição ajuda outros usuários a decidir se devem usar a fonte de dados.Para a Marca, insira uma única marca para categorizar a fonte de dados.

Você será levado para a guia Fontes de dados no seu perfil.Na coluna Ações, você pode editar a fonte de dados.

## Editar ou excluir uma fonte de dados publicada

As fontes de dados que você publicou estão listadas no seu perfil do Tableau Public.Depois de publicar uma fonte de dados, você pode editar os metadados ou a própria fonte de dados com as opções na coluna Ações.Quaisquer alterações que você fizer em uma fonte de dados publicada serão refletidas em todas as visualizações conectadas à fonte de dados.Se você excluir uma fonte de dados publicada e outros usuários tiverem criado visualizações com base nessa fonte de dados, essas visualizações serão interrompidas.

1. No seu perfil do Tableau Public, selecione a guia **Fontes de dados**.
2. Na coluna Ações, selecione o menu de mais ações (⋮).
3. Selecione a ação a ser executada.É possível editar a fonte de dados, renomeá-la, alterar a marca da fonte de dados, editar a descrição da fonte de dados e excluir a fonte de dados.