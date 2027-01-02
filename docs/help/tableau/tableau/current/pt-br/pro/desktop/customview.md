---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: b6a536577b6e5000ffdde9ec6a7473abb5b4924097977ae9e3278a2335c52c92
title: Usar exibições personalizadas
collection: tableau
version: current
locale: pt-br
portal_url: https://docs.salesforce.com/tableau/current/pt-br/pro/desktop/customview.md
canonical_url: https://help.tableau.com/current/pro/desktop/pt-br/customview.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 583f696fadf7d8144e5a592bc2d4a476d7aa67f3afe9523f9e89280f51458679
description: Create a custom view to save and share your modifications to a Tableau view and find custom views that others have saved.
products:
  - Tableau Cloud
  - Tableau Server
---
[Pular para o conteúdo principal](#main-content)

# Usar exibições personalizadas

Uma exibição personalizada é um atalho para um estado específico de interação, como seleções de filtro e classificação, para uma visualização publicada. As exibições personalizadas não afetam o conteúdo subjacente. São uma boa opção se você está ajustando os mesmos filtros ou ampliando os mesmos dados toda vez que olhar para uma visualização.

As exibições personalizadas não são iguais à edição da Web, que altera o próprio conteúdo publicado subjacente. Consulte [Editar exibições do Tableau na Web](https://help.tableau.com/current/pro/desktop/pt-br/web_author_build_view.htm).

Se as exibições personalizadas forem especificamente para configurações de filtro, considere o uso de parâmetros de filtro inseridos em uma URL compartilhada. Consulte [Filtrar um painel publicado editando a URL](https://www.thedataschool.co.uk/paul-hunt/filter-a-published-dashboard-by-editing-the-url) em [The Data School](https://www.thedataschool.co.uk/).

## Observações sobre exibições personalizadas

- Uma exibição personalizada não modifica o conteúdo em que foi criada.
- A exclusão do conteúdo original exclui suas exibições personalizadas.
- Se o conteúdo original for atualizado ou republicado, a exibição personalizada também será atualizada.
    
    > [!TIP]
    > 
    > **Dica**: algumas alterações no conteúdo original podem interromper a exibição personalizada. Consulte [Manter o conteúdo com exibições personalizadas](https://help.tableau.com/current/pro/desktop/pt-br/customview_update.htm) para obter as práticas recomendadas sobre como modificar o conteúdo com exibições personalizadas.
- Se um usuário for removido do site, todas as exibições personalizadas compartilhadas que ele tinha também serão perdidas.
- Assinaturas e alertas baseados em dados baseados em exibições personalizadas podem ser mais frágeis do que aqueles baseados no conteúdo original.

**Observação**: a partir da versão 2022.3, o Tableau substituiu os nomes de usuário na URL de exibição personalizada por IDs. URLs marcadas ainda funcionam, mas são redirecionadas para o novo esquema de URL. Essa mudança é para adicionar mais proteção de dados da empresa e do usuário.

## Criar uma exibição personalizada

Comece acessando a exibição individual. Faça as alterações que deseja capturar na exibição personalizada, como selecionar marcas, filtrar dados ou alterar classificações.

1. Quando estiver pronto para salvar as alterações feitas como uma exibição personalizada, selecione Salvar exibição personalizada na barra de ferramentas.
    
    **Observação**: salvar exibição personalizada aparece na barra de ferramentas após quaisquer alterações serem feitas na exibição atual.
2. Na caixa de diálogo Salvar exibição personalizada, digite um nome para a exibição personalizada.
3. (Opcional) Selecione Tornar meu padrão.
4. (Opcional) Selecione Tornar visível para outras pessoas. Isso torna a exibição personalizada disponível para todos que podem ver o conteúdo original. No entanto, há vários casos em que essa opção não está disponível:
    - O usuário tem uma função de site Viewer.
    - Os sites [Configuração de visibilidade do usuário](https://help.tableau.com/current/server/pt-br/user_visibility.htm#limit-user-visibility) está definido como Limitado.
    - A capacidade de permissão [Compartilhar personalizado](https://help.tableau.com/current/server/pt-br/permissions_capabilities.htm#workbooks) é negada na pasta de trabalho.
5. Salve as alterações.

## Localizar uma exibição personalizada

### De uma exibição

Quan você estiver procurando uma visualização, poderá alterar para uma exibição personalizada diferente selecionando o ícone Visualizar na barra de ferramentas. Se houver espaço na barra de ferramentas, o nome da exibição personalizada que você está visualizando será exibido.

Todas as exibições personalizadas que você criou e todas as exibições personalizadas visíveis feitas por outros usuários aparecem na lista.

### Da pasta de trabalho

Ao examinar o conteúdo no nível da pasta de trabalho, use a guia Exibições personalizadas para ver todas as exibições personalizadas disponíveis para essa pasta de trabalho.

![Tabela de visualizações personalizadas com nomes, ações, visualização original e informações do proprietário. O menu de contexto é expandido para uma das visualizações na lista, revelando as opções para alterar o proprietário ou excluir.](/tableau/current/pt-br/pro/desktop/pt-br/Img/customviews_tab.png)

## Definir uma exibição personalizada padrão

Depois de encontrar ou criar uma exibição personalizada, você a torna padrão quando abre essa visualização.

1. Selecione o ícone Visualizar na barra de ferramentas.
2. Marque a opção Definir esta exibição como seu padrão.
3. Feche a caixa de diálogo para salvar.

Na próxima vez que abrir essa visualização, você chegará a essa exibição personalizada.

## Compartilhar uma exibição personalizada

Por padrão, as exibições personalizadas são privadas e aparecem apenas para o usuário que as criou.

**Observação**: os usuários com uma função no site Viewer não podem tornar exibições personalizadas visíveis para outras pessoas. No entanto, eles podem compartilhar uma exibição personalizada copiando e compartilhando a URL.

Os usuários com uma função no site Explorer ou superior podem definir uma exibição personalizada como visível para outras pessoas. Essa configuração permite que qualquer pessoa com acesso ao conteúdo original veja a exibição personalizada.

Para alterar uma exibição personalizada, privada e existente para que fique visível para outras pessoas (ou para tornar uma exibição visível privada):

1. Selecione o ícone Visualizar na barra de ferramentas.
2. Alterne o ícone do olho para a exibição que deseja compartilhar no estado desejado.
3. Feche a caixa de diálogo para salvar.

O olho com uma barra ![O ícone Ocultar visualizações personalizadas, que é um olho com uma linha diagonal atravessando-o.](/tableau/current/pt-br/pro/desktop/pt-br/Img/customviews_hide.png) indica que a exibição é privada para você. O olho ![Mostrar ícone Exibições personalizadas, que é um símbolo de olho aberto.](/tableau/current/pt-br/pro/desktop/pt-br/Img/customviews_show.png) indica que a exibição está visível para outras pessoas.

## Excluir uma exibição personalizada

Para excluir uma exibição personalizada:

1. Selecione o ícone Visualizar na barra de ferramentas.
2. Selecione o ícone da lixeira da exibição que você deseja excluir.
3. Confirme se deseja excluir a exibição.

### Cuidado ao excluir

Se você for o proprietário de uma exibição personalizada visível para outras pessoas, lembre-se de que ela será excluída para todos se você excluí-la.

A exclusão de uma exibição personalizada também exclui quaisquer assinaturas ou alertas baseados em dados com base nessa exibição personalizada.

## Gerenciar exibições personalizadas

Os administradores podem alterar a propriedade de exibições personalizadas e excluir exibições personalizadas criadas por outros usuários, a menos que a [visibilidade do usuário](https://help.tableau.com/current/server/pt-br/user_visibility.htm) esteja definida como limitada para o site.

Exibições personalizadas podem ser gerenciadas para um conteúdo ou para um usuário específico.

1. Vá para a guia Exibições personalizadas da pasta de trabalho ou do usuário.
2. Use o menu de ação para alterar o proprietário ou excluir a exibição personalizada.

![Tabela de visualizações personalizadas com nomes, ações, visualização original e informações do proprietário. O menu de contexto é expandido para uma das visualizações na lista, revelando as opções para alterar o proprietário ou excluir.](/tableau/current/pt-br/pro/desktop/pt-br/Img/customviews_tab.png)

> [!TIP]
> 
> **Dica**: é uma prática recomendada alterar a propriedade de exibições personalizadas que pertencem a um usuário antes de removê-las do site. Excluir um usuário também exclui suas exibições personalizadas, inclusive exibições públicas que outras pessoas podem estar usando.

### Alterar o conteúdo com segurança usando exibições personalizadas

Se você modificar uma exibição que tenha exibições personalizadas (ou a fonte de dados na qual a exibição foi criada), saiba que certas alterações podem interromper as exibições personalizadas. Para obter mais informações, consulte [Manter o conteúdo com exibições personalizadas](https://help.tableau.com/current/pro/desktop/pt-br/customview_update.htm).

## Outros artigos nesta seção