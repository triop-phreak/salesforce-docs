---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 862cb435ce04405cd8fe3f093facebcceda65c3893b387847676d1d48c8d8f99
title: Criar hierarquias
collection: tableau
version: current
locale: pt-br
portal_url: https://docs.salesforce.com/tableau/current/pt-br/pro/desktop/qs_hierarchies.md
canonical_url: https://help.tableau.com/current/pro/desktop/pt-br/qs_hierarchies.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 22ab3ed189e22224de74150f81fc4c49e5651592ccae30c0fe86af0dd2daae6e
description: Create hierarchies to quickly drill up and down between field levels in a viz.
products:
  - Tableau Desktop
  - Tableau Cloud
  - Tableau Server
---
[Pular para o conteúdo principal](#main-content)

# Criar hierarquias

Ao conectar-se a uma fonte de dados, o Tableau separa automaticamente os campos de data em hierarquias, para que você possa facilmente separar a visualização. Também é possível criar suas próprias hierarquias. Por exemplo, se você tiver um conjunto de campos chamados Região, Estado e País, você pode criar uma hierarquia a partir destes campos, para que você possa filtrar com rapidez entre os níveis na visualização.

## Criar uma hierarquia

Para criar uma hierarquia:

1. No painel **Dados**, arraste um campo e solte-o diretamente sobre outro campo.  
    
    **Observação:** Quando você quiser criar uma hierarquia com um campo dentro de uma pasta, clique com o botão direito do mouse (clique pressionando a tecla Control no Mac) no campo e, em seguida, selecione **Criar hierarquia**.
2. Quando solicitado, insira um nome para a hierarquia e clique em OK.
3. Arraste campos adicionais na hierarquia conforme necessário. Você também pode reordenar campos na hierarquia arrastando-os para uma nova posição.
    
    ![Crie hierarquias no painel de dados.](/tableau/current/pt-br/pro/desktop/pt-br/Img/hierarchies1.gif)
    
    ## Detalhar ou ocultar uma hierarquia
    
    Ao adicionar um campo de uma hierarquia à visualização, é possível detalhar ou ocultar a hierarquia rapidamente para adicionar ou subtrair mais níveis de detalhe.
    
    Para detalhar ou ocultar uma hierarquia no Tableau Desktop ou na criação na Web:
    
    - Na visualização, clique no ícone **+** ou **\-** no campo da hierarquia.
        
        ![Crie uma hierarquia na divisória de colunas.](/tableau/current/pt-br/pro/desktop/pt-br/Img/hierarchy1.gif)
        
        Ao editar ou exibir a visualização na Web, você tem a opção de clicar no ícone **+** ou **\-** próximo ao rótulo de campo.
        
        ![Crie uma hierarquia na visualização.](/tableau/current/pt-br/pro/desktop/pt-br/Img/hierarchy2.gif)
    
    ## Remover uma hierarquia
    
    Para remover uma hierarquia:
    
    - No painel **Dados**, clique com o botão direito do mouse (clique pressionando a tecla Control no Mac) na hierarquia e selecione Remover hierarquia.
        
        Os campos na hierarquia são removidos e a hierarquia desaparece do painel Dados.