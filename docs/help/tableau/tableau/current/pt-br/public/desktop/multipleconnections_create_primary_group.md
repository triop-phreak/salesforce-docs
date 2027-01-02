---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 82b9a52227d47dad2c6da7780bbbcea70cda4df86d1f5839b031a4683ce0b48a
title: Inserir um campo na fonte de dados principal
collection: tableau
version: current
locale: pt-br
portal_url: https://docs.salesforce.com/tableau/current/pt-br/public/desktop/multipleconnections_create_primary_group.md
canonical_url: https://help.tableau.com/current/public/desktop/pt-br/multipleconnections_create_primary_group.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 3445f04beb84c7677386634064d0430a4de9e35910f53d03d92ac798e2ce8e9f
description: Use a primary group to bring only needed fields from a secondary data source.
products:
  - Tableau Desktop
---
[Pular para o conteúdo principal](#main-content)

# Inserir um campo na fonte de dados principal

A combinação de dados é um método de combinação de dados. A combinação de dados funciona complementando os dados da fonte de dados primária com os dados da fonte de dados secundária.

Nos casos onde são necessários apenas _alguns_ dos dados na fonte de dados secundária, é possível criar um grupo principal para inserir somente os campos que você precisa na fonte de dados principal. Isso elimina a necessidade para a fonte de dados secundária, o que reduz o tamanho da pasta de trabalho e pode melhorar seu desempenho.

Por exemplo, suponha que você tenha duas fontes de dados: Superstore e População. A fonte de dados Superstore contém muitos dados, mas o mais importante, ela contém dados sobre os estados e a região em que cada um dos estados está associado. A fonte de dados População contém dados de estado e população, mas não contém nenhum dado sobre as regiões. Neste caso, você pode combinar as fontes de dados População e Superstore para criar um grupo principal. Em seguida, é possível extrair o campo Região da fonte de dados Superstore para a fonte de dados População, eliminando assim, a necessidade da fonte de dados Superstore.

### Para combinar duas fontes de dados e criar um grupo principal

1. Baixe e abra a pasta de trabalho a seguir no Tableau Public.
    
    1. Acesse [https://public.tableau.com/profile/tableau.docs.team#!/vizhome/BringaFieldintothePrimaryDataSource/Sheet1](https://public.tableau.com/profile/tableau.docs.team#!/vizhome/BringaFieldintothePrimaryDataSource/Sheet1).
    2. Clique em Baixar pasta de trabalho no canto superior direito e abra a pasta de trabalho.
    
    Na pasta de trabalho, a dimensão Estado já está na divisória Linhas, tornando-a o primeiro campo na exibição e estabelecendo a fonte de dados População como a fonte de dados principal da planilha. A fonte de dados Superstore também está incluída na pasta de trabalho e funciona como a fonte de dados secundária.
2. No painel Dados, selecione Superstore e, em seguida, arraste a dimensão Região para a divisória Linhas e coloque-a na frente de Estado.
    
    A exibição mostra as regiões da fonte de dados Superstore (secundária) e os estados da fonte de dados População (principal), que estão associados a essas regiões. Existem dois estados, Alasca e Havaí, da fonte de dados População (principal) que não estão associados a uma região específica. Esses dois estados são atribuídos a uma região "nula" .
    
    ![Uma tabela exibe o Alasca e o Havaí atribuídos à região Nula.](/tableau/current/pt-br/public/desktop/pt-br/Img/create-primary-group-null.png)
3. Clique com o botão direito do mouse no campo Região, na divisória Linhas da fonte de dados Superstore (secundária) e selecione Criar grupo principal.
4. Na caixa de diálogo Editar grupo, arraste Alasca e Havaí (da região "nula") para a região **Oeste**. Esta tarefa atribui os estados da fonte de dados População (principal) na região "nula" para uma região.
    
    ![Caixa de diálogo Editar grupo para mover o Alasca do grupo Sul para o grupo Oeste.](/tableau/current/pt-br/public/desktop/pt-br/Img/create-primary-group-edit-group.png)
5. Clique em OK para fechar a caixa de diálogo Editar grupo.
6. No painel Dados, selecione a fonte de dados Estado (secundária). Agora, você verá um novo campo de grupo listado na fonte de dados População (principal), denominado Estado (grupo).
7. Arraste a dimensão **Estado (grupo)** para a dimensão Região na divisória Linhas para substituí-la.
8. Arraste a medida População 2016 para a divisória Colunas para ver a População com base nas regiões da fonte de dados Superstore (secundária).
9. (Opcional) Você pode fechar a fonte de dados Superstore (secundária) e, em seguida, continuar com a sua análise. Também é possível publicar a fonte de dados ou pasta de trabalho sem a fonte de dados secundária. Isso se deve ao fato de que o campo que você estava usando na fonte de dados secundária, **Região**, foi substituído pelo campo do grupo principal que você criou na fonte de dados principal.