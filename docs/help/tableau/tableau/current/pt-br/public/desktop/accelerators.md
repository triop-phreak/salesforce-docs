---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 53eb34244a8fc6466dc70852aaf8a2faea1014824f795b393cdf2f6c58886b50
title: Use aceleradores para visualizar dados rapidamente
collection: tableau
version: current
locale: pt-br
portal_url: https://docs.salesforce.com/tableau/current/pt-br/public/desktop/accelerators.md
canonical_url: https://help.tableau.com/current/public/desktop/pt-br/accelerators.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 465514394b66448993f70040c0cf261067004a3aa9d8f4f7643c61109e027e82
description: Deploy pre-built Accelerator dashboard templates by mapping your own data sources to the existing structure.
products:
  - Tableau Cloud
  - Tableau Desktop
---
[Pular para o conteúdo principal](#main-content)

# Use aceleradores para visualizar dados rapidamente

Os aceleradores do Tableau são painéis pré-criados projetados para ajudar você a obter um impulso inicial na análise de dados. Adaptados a setores específicos e aplicativos corporativos, os Aceleradores são criados com dados de amostra que você pode trocar por seus próprios dados, permitindo que você descubra insights com configuração mínima.

![Exemplo de acelerador](/tableau/current/pt-br/public/desktop/pt-br/Img/accelerator_example.png)

Acelerador de pipeline do Salesforce Sales Cloud

## Onde encontrar aceleradores

Você pode acessar o conjunto completo de Aceleradores no [Tableau Exchange](https://exchange.tableau.com) e no Tableau Desktop. Além disso, alguns Aceleradores estão disponíveis para uso quando você cria uma pasta de trabalho no Tableau Cloud.

### No site do Tableau Exchange

1. Visite a [página Aceleradores](https://exchange.tableau.com/accelerators) no site do Tableau Exchange. Você pode filtrar para encontrar Aceleradores com base no setor ao qual se aplicam e no tipo de dados aos quais se conectam.
2. Faça login no site do Tableau Exchange. Caso não tenha uma conta, crie uma.
3. Quando você encontrar um Acelerador que deseja usar, selecione Download para obter o arquivo TWBX.
    
    Como os Aceleradores são simplesmente pastas de trabalho empacotadas, você pode abrir o arquivo baixado no Tableau Desktop ou carregá-lo em seu site em Tableau Cloud ou no Tableau Server. Para obter informações sobre como carregar pastas de trabalho, consulte [Carregar pastas de trabalho em um site do Tableau](https://help.tableau.com/current/pro/desktop/pt-br/upload.htm).

### Em Tableau Desktop

1. Na página inicial do Tableau Desktop, selecione Mais aceleradores.
    
    ![Aceleradores na página inicial](/tableau/current/pt-br/public/desktop/pt-br/Img/accelerator_desktop_more.png)
2. Os Aceleradores nesta lista são os mesmos mostrados no site do Tableau Exchange, com a conveniência adicional de que você pode abrir os Aceleradores sem sair do Tableau Desktop.
3. Quando você encontrar um Acelerador que deseja usar, selecione Abrir para começar a trabalhar com ele.

### Em Tableau Cloud

Um número limitado de Aceleradores está disponível ao criar uma pasta de trabalho em Tableau Cloud. Esses aceleradores se conectam a dados baseados em nuvem, como Salesforce, ServiceNow ITSM, LinkedIn Sales Navigator, Marketo e Oracle Eloqua.

1. Se você for um Creator em Tableau Cloud, acesse a página Inicial ou Explorar; em seguida, selecione o botão Novo e selecione Pasta de trabalho.
    
    ![Criar opções de botão](/tableau/current/pt-br/public/desktop/pt-br/Img/jumpstarts_new_workbook.png)
    
    **Observação**: os administradores de site também podem acessar os Aceleradores na página inicial, na seção rotulada Aceleradores.
2. Na parte superior da janela Conectar-se aos dados, selecione Acelerador para navegar em Aceleradores disponíveis para conectar Tableau Cloud.

Você também pode carregar Aceleradores adicionais do Tableau Exchange para Tableau Cloud e usá-los como faria no Tableau Desktop. No entanto, você precisará seguir as instruções do Tableau Desktop para colocar seus dados no Acelerador em vez das instruções do Tableau Cloud.

## Usar um Acelerador do Tableau Exchange

Siga as instruções nesta seção para usar um Acelerador que você baixou do site do Tableau Exchange ou abriu no Tableau Desktop. Para obter instruções sobre como usar Aceleradores ao criar uma pasta de trabalho em Tableau Cloud, consulte [Usar um acelerador diretamente em Tableau Cloud](#Create).

### Adicionar seus dados ao Acelerador no Tableau Desktop

#### Use o mapeador de dados

O mapeamento de dados foi introduzido para um número limitado de Aceleradores no Tableau Desktop em 2023.1.

A partir de 2023.2, o mapeador de dados agora:

- Salva suas seleções, se você fechá-lo, para que possa continuar de onde parou
- Permite alternar entre diferentes fontes de dados conectadas
- Aceita um número maior de Aceleradores

O mapeador de dados ajuda você a se conectar aos dados e mapear os campos em seus dados para aqueles necessários para o Acelerador. Se o Acelerador que você baixou for compatível com o mapeador de dados, aparecerá um prompt para ajudar você a começar. Para encontrar Aceleradores compatíveis com o mapeador de dados, selecione o filtro Mapeamento de dados ativado no [site do Tableau Exchange](https://exchange.tableau.com/accelerators).

Para Aceleradores que não são compatíveis com o mapeador de dados, siga as instruções para [Adicione seus dados manualmente](#manual).

Quando você abre um Acelerador compatível, o mapeador de dados é aberto.

1. Selecione Iniciar.
    
    Se você fechar o mapeador de dados, poderá reabri-lo a qualquer momento selecionando Abrir mapeador de dados no menu Dados.
2. Se você já se conectou aos dados, selecione a fonte de dados a ser usada para mapeamento. Caso contrário, selecione Conectar aos dados e selecione o arquivo ou dados baseados em nuvem para usar com o Acelerador.
3. Para fontes de dados não publicadas com mais de uma tabela, você deve adicionar dados à tela para que o Tableau possa acessar os campos. Se você vir um prompt para configurar seus dados, arraste uma ou mais tabelas ou planilhas para a tela da fonte de dados. Os dados que você adicionar estarão disponíveis para mapear o Acelerador.
    
    ![Tela Fonte de dados](/tableau/current/pt-br/public/desktop/pt-br/Img/accelerator_data_source.gif)
    
    Para obter mais informações sobre a criação da fonte de dados, consulte [Usar relações para análise de dados de várias tabelas](https://help.tableau.com/current/pro/desktop/pt-br/datasource_multitable_normalized.htm).
4. Depois de adicionar seus dados, seus campos aparecem na coluna Para no mapeador de dados. Para cada campo Acelerador (De), selecione um campo do mesmo tipo de dados de seus dados (Para). Passe o mouse sobre os campos para ver detalhes sobre eles.
    
    - Se você perceber que um campo em seus dados está marcado como o tipo errado, altere o [tipo de dados](https://help.tableau.com/current/pro/desktop/pt-br/datafields_typesandroles_datatypes.htm) para que ele possa ser mapeado.
    
    - Se você quiser alternar a fonte de dados que está trazendo para o Acelerador, selecione o nome da fonte de dados depois de Para, depois selecione uma fonte de dados conectada diferente ou selecione Nova fonte de dados. Alternar a fonte de dados limpa todas as seleções feitas para campos individuais.
    
    ![Tela de seleção do mapeador de dados](/tableau/current/pt-br/public/desktop/pt-br/Img/data_mapper.png)
5. O indicador no canto inferior esquerdo do mapeador de dados mostra quantos campos você atribuiu. Depois de concluir suas tarefas, selecione Substituir dados.
    
    Quaisquer campos que você deixar não mapeados farão com que os painéis que usam esses campos quebrem. Isso ocorre porque todos os dados de amostra são removidos do Acelerador quando você substitui os dados.
6. Seus dados substituem os dados de amostra no Acelerador. Antes de fechar o mapeador de dados, verifique os painéis para certificar-se de que os dados foram mapeados conforme o esperado. Se você notar problemas com os dados, selecione Faça mudanças para retornar à página de atribuição. Faça seus ajustes e substitua os dados novamente.

A partir do Tableau Desktop 2023.2, se quiser fazer ajustes depois de fechar o mapeador de dados, selecione Dados > Abrir mapeador de dados para refinar suas seleções. No Tableau Desktop 2023.1, as seleções feitas não persistem e, se reabrir o mapeador de dados, será necessário repetir o processo de adição de uma fonte de dados e atribuição de cada campo.

#### Adicione seus dados manualmente

Existem dois métodos para adicionar seus dados ao Acelerador: substituir a fonte de dados por uma nova fonte de dados (método 1) ou adicionar uma nova conexão à fonte de dados existente (método 2).

| Método 1: substituir fonte de dados | Método 2: adicionar nova conexão |
| --- | --- |
| Funciona com fontes de dados com mais de uma tabela. | As fontes de dados devem ter apenas uma tabela física. |
| Permite alterar os nomes dos campos para corresponder ao Acelerador. | Os nomes dos campos em sua fonte de dados devem corresponder aos campos no Acelerador. |
| Não preserva a estrutura de pastas no Acelerador. | Preserva a estrutura de pastas, que mantém organizados os campos utilizados pelo Acelerador. |

#### Método 1: substituir a fonte de dados

Use este método se estiver adicionando uma fonte de dados com várias tabelas.

1. Com o Acelerador aberto no Tableau Desktop, selecione Dados > Nova fonte de dados.
    
    ![Menu Dados](/tableau/current/pt-br/public/desktop/pt-br/Img/accelerator_new_datasource.png)
2. Conecte os dados que deseja usar. Para obter mais informações, consulte [Conectar aos dados](https://help.tableau.com/current/pro/desktop/pt-br/basicconnectoverview.htm). Se você estiver usando o Salesforce Accelerator, certifique-se de que sua conta tenha acesso de API à sua instância do Salesforce.
3. Na guia Fonte de Dados, arraste as tabelas para a tela para criar sua nova fonte de dados. Para obter mais informações, consulte [Usar relações para análise de dados de várias tabelas](https://help.tableau.com/current/pro/desktop/pt-br/datasource_multitable_normalized.htm).
4. Abra um painel e selecione o ícone Ir para planilha em qualquer uma das planilhas listadas.
    
    ![Botão Ir para a planilha](/tableau/current/pt-br/public/desktop/pt-br/Img/accelerator_go_to_sheet.png)
    
    Esta etapa é necessária porque você só pode substituir dados de uma planilha, não de um painel ou guia de história. Para obter mais informações sobre os tipos de planilhas em uma pasta de trabalho, consulte [Pastas de trabalho e planilhas](https://help.tableau.com/current/pro/desktop/pt-br/environ_workbooksandsheets.htm).
5. Selecione Dados > Substituir fonte de dados. Para obter mais informações, consulte [Substituir fontes de dados](https://help.tableau.com/current/pro/desktop/pt-br/connect_basic_replace.htm).
    
    ![Menu Dados](/tableau/current/pt-br/public/desktop/pt-br/Img/accelerator_replace_datasource.png)
6. Em Substituição, selecione a fonte de dados que você adicionou e selecione OK.
7. No painel Dados, clique com o botão direito do mouse na fonte de dados original e selecione Fechar. Para obter mais informações, consulte [Fechar fontes de dados](https://help.tableau.com/current/pro/desktop/pt-br/close_connection.htm).
    
    ![Menu Fonte de dados](/tableau/current/pt-br/public/desktop/pt-br/Img/accelerator_datasource_close.png)

#### Corrigir referências quebradas

Se a nova fonte de dados não tiver os mesmos nomes de campo que a original, partes do Acelerador ficarão em branco. Substitua as referências quebradas, para que elas usem os campos corretos de sua nova fonte de dados.

1. Abra um painel e selecione o ícone Ir para planilha em uma das planilhas listadas.
    
    ![Botão Ir para a planilha](/tableau/current/pt-br/public/desktop/pt-br/Img/accelerator_go_to_sheet.png)
2. No painel Dados, identifique os campos obrigatórios para o Acelerador. A página Acelerador no [Tableau Exchange](https://exchange.tableau.com) deve listar esses campos na seção de descrição.
3. Substitua as referências de campo por todos os campos marcados com um ponto de exclamação vermelho.
    - Para isso, clique com o botão direito do mouse no nome do campo e selecione Substituir referências.... Em seguida, selecione o nome de campo correto na lista.
    - Para obter mais informações, consulte [Substituir referências de campo](https://help.tableau.com/current/pro/desktop/pt-br/howto_connect.htm#replace-field-references).
    
    ![Indicador de referência quebrada](/tableau/current/pt-br/public/desktop/pt-br/Img/accelerator_broken_references.png)

#### Método 2: editar a fonte de dados

Use este método se você tiver uma fonte de dados com apenas uma tabela física que possa substituir diretamente a tabela física no Acelerador.

1. Com o Acelerador aberto no Tableau Desktop, selecione a guia Fonte de dados.
    
    ![Guia Fonte de dados](/tableau/current/pt-br/public/desktop/pt-br/Img/accelerator_datasource_tab.png)
2. Ao lado de Conexões, selecione Adicionar. Conecte os dados que deseja usar. Para obter mais informações, consulte [Conectar aos dados](https://help.tableau.com/current/pro/desktop/pt-br/basicconnectoverview.htm).
    
    ![Adicionar conexão](/tableau/current/pt-br/public/desktop/pt-br/Img/accelerator_add_datasource.png)
3. Na tela da fonte de dados, clique duas vezes na tabela lógica para abrir a tabela física. Para obter mais informações sobre tabelas lógicas e físicas, consulte [Camadas de modelo de dados](https://help.tableau.com/current/online/pt-br/datasource_datamodel.htm#layers-of-the-data-model).
    
    ![Tabela lógica da fonte de dados](/tableau/current/pt-br/public/desktop/pt-br/Img/accelerator_table.png)
4. Arraste a tabela da fonte de dados que você adicionou e solte-a na tabela física existente para substituir os dados de amostra. Sua fonte de dados deve ser apenas uma tabela física.
    
    ![Arrastando nova tabela para substituir a tabela física](/tableau/current/pt-br/public/desktop/pt-br/Img/accelerator_table_replace.png)
5. Em conexões, clique com o botão direito do mouse na conexão dos dados de amostra e selecione Remover.
    
    ![Remover conexão](/tableau/current/pt-br/public/desktop/pt-br/Img/accelerator_connection_remove.png)

## Usar um acelerador diretamente em Tableau Cloud

Um número limitado de Aceleradores está disponível para você usar ao criar uma pasta de trabalho em Tableau Cloud. Esses Aceleradores solicitam que você se conecte diretamente a uma fonte de dados baseada em nuvem, em vez de exigir que você adicione dados manualmente.

1. No Tableau Cloud, crie uma nova pasta de trabalho.
2. Na parte superior da janela Conectar-se a dados, selecione Acelerador.
3. Na lista de designs pré-criados, encontre uma opção que reflita a fonte de dados e as métricas empresariais necessárias e selecione Usar painel.
4. Para ver rapidamente a aparência de uma pasta de trabalho com dados de exemplo, selecione Continuar sem entrar. Ou selecione Continuar para criar uma pasta de trabalho com seus dados.
5. Especifique um nome para a pasta de trabalho e o projeto que a contém.
6. Se você optar por criar uma pasta de trabalho com seus dados, conecte-se à sua fonte de dados. Enquanto o Tableau prepara uma extração de seus dados, os dados de amostra são exibidos para que o layout possa ser explorado.

**Observação:** se você baixar um Acelerador do Tableau Exchange com a intenção de carregá-lo no Tableau Cloud, precisará substituir os dados seguindo as instruções em [Usar um Acelerador do Tableau Exchange](#exchange).

## Alterar as permissões para compartilhar os Aceleradores com colegas

Por padrão, para evitar a exposição de dados confidenciais, as pastas de trabalho dos Aceleradores são visíveis apenas para autores e administradores. Para compartilhar um Acelerador com seus colegas, siga estas etapas:

1. No Tableau Cloud, [navegue até a pasta de trabalho](https://help.tableau.com/current/pro/desktop/pt-br/navigating.htm) do Acelerador.
2. Na pasta de trabalho, selecione Ações > Permissões.
3. Conceda permissões de Exibição para qualquer usuário ou grupo que você deseja ver no painel. Para obter mais informações, consulte [Editar permissões](https://help.tableau.com/current/online/pt-br/permissions.htm) na ajuda do Tableau Cloud.

## Substituir dados de amostra pelos seus dados

Se você optar por usar os dados de amostra em um painel, poderá substituí-los por seus dados a qualquer momento.

1. No Tableau Cloud, [navegue até a pasta de trabalho](https://help.tableau.com/current/pro/desktop/pt-br/navigating.htm) do Acelerador.
2. Na guia Fontes de dados, selecione a fonte de dados. No menu Ações, selecione Editar conexão.
3. Para autenticação, selecione Credenciais inseridas na conexão e selecione uma conta de usuário existente ou adicione uma nova. Em seguida, selecione Salvar.
4. Na guia Agendas de atualização, selecione a agenda. No menu Ações, selecione Executar agora.

## Corrigir as exibições esmaecidas substituindo os nomes de campos

Se a sua organização personalizou a estrutura de dados para um sistema baseado em nuvem, talvez seja necessário combinar essas alterações nos Aceleradores depois que os dados forem carregados. Por exemplo, se a sua organização tiver renomeado o campo “Conta” do Salesforce para “Cliente”, será necessário fazer uma alteração correspondente nos Aceleradores para evitar que as exibições fiquem esmaecidas, como mostrado abaixo:

![Um painel de desempenho de vendas esmaecido.](/tableau/current/pt-br/public/desktop/pt-br/Img/jumpstarts_grayed_out.png)

Substitua as referências de campo para corrigir os campos corrompidos.

1. No painel, clique em Editar.
2. [Navegue diretamente para a planilha esmaecida](https://help.tableau.com/current/pro/desktop/pt-br/help.htm#environ_workbooksandsheets_sheets_hideshow.htm#Temporar).
3. No painel Dados à esquerda, procure por pontos de exclamação vermelhos (!) ao lado dos nomes de campos, que indicam que sua organização usa nomes diferentes.
4. Clique com o botão direito do mouse em cada um desses campos e selecione Substituir referências.... Em seguida, selecione o nome de campo correto na lista.
    
    ![Menu de contexto expandido a partir de uma medida com a opção de substituir referências destacadas.](/tableau/current/pt-br/public/desktop/pt-br/Img/jumpstarts_replace_references.png)

## Corrigir painéis em branco alterando os intervalos de datas padrão

Se um painel estiver totalmente em branco, a causa provável é um intervalo de datas padrão que não corresponde às datas nos dados de origem.

1. [Baixe a pasta de trabalho](https://help.tableau.com/current/pro/desktop/pt-br/help.htm#export.htm) e abra-a no Tableau Desktop.
2. Selecione a guia Fonte de dados.
3. No canto superior esquerdo, selecione a seta ao lado do nome da fonte de dados e Editar conexão. Em seguida, faça logon.
    
    ![Menu de contexto para uma conexão com a opção de editar a conexão selecionada.](/tableau/current/pt-br/public/desktop/pt-br/Img/jumpstarts_empty_connection.png)
4. Especifique um intervalo de datas que reflita as datas nos seus dados e selecione Conectar.
5. Selecione Servidor > Publicar fonte de dados para atualizar as extração dos dados no Tableau Cloud.