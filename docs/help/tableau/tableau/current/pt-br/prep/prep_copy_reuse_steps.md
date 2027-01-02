---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: b51823e02e5559435e91aa01a04f5bdc31844dc5e0fb8da70252466f9c86afaa
title: Copiar etapas, ações e campos
collection: tableau
version: current
locale: pt-br
portal_url: https://docs.salesforce.com/tableau/current/pt-br/prep/prep_copy_reuse_steps.md
canonical_url: https://help.tableau.com/current/prep/pt-br/prep_copy_reuse_steps.htm
source_site: help.tableau.com
content_type: documentation
content_hash: d09ca5fb5139b88186b31926d9a6b880b74aab35ebb8fedfafe5c3e1e009d0f4
description: Copy and reuse steps, actions, and fields across Tableau Prep flows.
---
[Pular para o conteúdo principal](#main-content)

# Copiar etapas, ações e campos

**Observação**: a partir da versão 2020.4.1, é possível criar e editar fluxos no Tableau Server e Tableau Cloud. O conteúdo deste tópico se aplica a todas as plataformas, salvo observação específica. Para obter mais informações sobre os fluxos de criação na Web, consulte **Tableau Prep na Web** na ajuda do [Tableau Server](https://help.tableau.com/current/server/pt-br/prep_web_auth.htm) e [Tableau Cloud](https://help.tableau.com/current/online/pt-br/prep_web_auth.htm).

Ao limpar seus dados, geralmente você executa as mesmas operações ou ações de limpeza diversas vezes em seu fluxo. Para tornar a limpeza e a formatação de dados mais eficientes, é possível copiar e colar operações ou ações em todo o fluxo, ou mesmo copiar etapas ou grupos selecionados e salvá-los, para que você possa executar operações ou ações de limpeza uma vez e, posteriormente, reutilizá-las onde precisar. Você pode até mesmo duplicar campos para experimentar com diferentes operações de limpeza.

Para obter mais informações sobre a criação de grupos no fluxo, consulte [Agrupar etapas](https://help.tableau.com/current/prep/pt-br/prep_build_flow.htm#group_steps).

## Copiar e colar etapas

Copie uma ou mais etapas para usá-las em outra área do mesmo fluxo. Essa opção não está disponível para etapas de Entrada que incluem uma união de linhas na etapa de entrada.

1. No painel Fluxo, selecione uma ou mais etapas ou grupos no fluxo.
2. Clique com o botão direito do mouse ou pressione Ctrl e clique (MacOS) na etapa selecionada e escolha Copiar.
    
    ![Menu de clique direito para uma etapa em um painel de fluxo do Tableau Prep com a opção Copiar destacada.](/tableau/current/pt-br/prep/pt-br/Img/prep_copy1.png)
3. Para colar as etapas de copiadas, siga um destes procedimentos:
    
    - Passe o cursor sobre uma etapa ou linha de fluxo até que o ícone de adição ![Um botão com um sinal de mais.](/tableau/current/pt-br/prep/pt-br/Img/prep_addicon.png) apareça, em seguida clique nele e selecione Colar no menu suspenso.
    - Clique com o botão direito do mouse ou pressione Ctrl e clique (MacOS) em qualquer espaço em branco na tela e clique em Colar.
    
    ![A opção Colar ao criar um fluxo.](/tableau/current/pt-br/prep/pt-br/Img/prep_paste1.png)
4. Se as etapas foram coladas no espaço em branco do fluxo, arraste e solte as etapas onde desejar que fiquem no fluxo para organizá-las. Se estiver adicionando etapas no final de uma etapa do fluxo, elas serão adicionadas automaticamente ao final da etapa. Se estiver inserindo etapas entre as etapas de fluxo existentes, mova-as para o local que deseja no fluxo e corrija os erros.
    
    Você pode remover as linhas de fluxo ou mover as etapas se necessário. Por exemplo, para conectar uma etapa às etapas copiadas, remova a linha de fluxo existente, se houver, arraste a etapa existente para a nova etapa e solte em Adicionar.
    
    ![Linhas de fluxo sendo removidas.](/tableau/current/pt-br/prep/pt-br/Img/prep_paste_fix.png)
    
    Para obter mais informações sobre como organizar o fluxo, consulte [Reorganizar o layout do fluxo](https://help.tableau.com/current/prep/pt-br/prep_build_flow.htm#move_steps).

## Copiar e colar operações de limpeza

Você pode copiar e colar operações de limpeza no mesmo fluxo para reutilizar suas ações usando uma das seguintes opções:

- Copie uma operação do painel Alterações em uma etapa e cole-a no painel Alterações da mesma etapa ou de outra para aplicar a mesma operação nela.
- Arraste e solte uma operação do painel Alterações e solte em outros campos no painel Perfil dessa etapa para aplicar essa operação a vários campos. Essa opção não está disponível para operações que afetam vários campos, como campos calculados.

Para copiar e colar uma alteração em uma mesma etapa ou em outra, faça o seguinte:

1. No painel Alterações, selecione a alteração que deseja copiar.
2. Clique com o botão direito do mouse ou pressione Ctrl e clique (MacOS) no item de alteração, em seguida, selecione Copiar no menu.
    
    ![O menu do botão direito no painel Alterações com a opção Copiar destacada.](/tableau/current/pt-br/prep/pt-br/Img/prep_copy_changes1.png)
3. No painel Alterações, clique com o botão direito do mouse ou pressione Ctrl e clique (MacOS) onde deseja colar a alteração e selecione Colar. Selecione a alteração e clique em Editar para fazer ajustes conforme necessário.
    
    ![O painel Alterações mostrando a opção Colar.](/tableau/current/pt-br/prep/pt-br/Img/prep_paste_change1.png)

Para arrastar e soltar uma alteração em outros campos da etapa, faça o seguinte:

1. No painel Alterações, selecione a alteração que deseja copiar.
2. Arraste a alteração no campo em que deseja aplicá-la e solte-a. Repita essa ação conforme necessário.
    
    ![Uma tela mostrando que um gráfico de barras pode ser arrastado e solto.](/tableau/current/pt-br/prep/pt-br/Img/prep_paste_change_drag.png)

## Copiar campos

A partir do Tableau Prep Builder versão 2019.2.3, posteriores e na Web, se quiser experimentar as operações de limpeza em um campo, mas não quiser alterar os dados originais, poderá copiar os campos.

1. No painel Perfil, grade de dados, painel Resultados ou na exibição de lista, selecione o campo que deseja copiar.
2. No menu Mais opções, selecione Campo duplicado.
    
    ![A opção de menu Campo duplicado no menu Mais opções em um cartão de perfil no fluxo.](/tableau/current/pt-br/prep/pt-br/Img/prep_duplicate_field.png)

Um novo campo é criado com o mesmo nome e um modificador. Por exemplo, "Data de envio -1".

![Os resultados da opção Campo duplicado mostram o novo campo "Data de Envio -1" criado.](/tableau/current/pt-br/prep/pt-br/Img/prep_duplicate_field2.png)

## Criar etapas de fluxos reutilizáveis

_Compatível com o Tableau Prep Builder versão 2019.3.2 e posterior._

**Observação**: as etapas de fluxo reutilizáveis não podem ser criadas na Web, mas você pode usá-las em seus fluxos na Web. As etapas reutilizáveis que incluem etapas de entrada baseadas em arquivos ainda não são suportadas na Web.

Se você costuma executar repetidamente as mesmas ações com seus dados e quiser aplicar essas mesmas etapas a outros fluxos, na versão 2019.3.2 e posteriores do Tableau Prep Builder, pode selecionar uma ou mais etapas de fluxo ou grupos e suas ações correspondentes ou todo o fluxo e salvar localmente em um arquivo no seu computador. Você também pode publicar no Tableau Server ou no Tableau Cloud para compartilhar com outras pessoas.

Quando as etapas de fluxo são publicadas em seu servidor, uma marca de Etapas salvas é adicionada automaticamente para que você possa pesquisar e encontrá-las facilmente ao adicioná-las aos seus fluxos.

A partir da versão 2022.1.1, você pode criar etapas reutilizáveis que incluem parâmetros. Quando as etapas são salvas, o parâmetro é convertido em um valor estático usando o valor atual do parâmetro. Para obter mais informações sobre como usar parâmetros nos fluxos, consulte [Criar e usar parâmetros em fluxos](https://help.tableau.com/current/prep/pt-br/prep_parameters.htm).

### Criar etapas reutilizáveis

1. Selecione uma ou mais etapas.
2. Clique com o botão direito do mouse ou pressione Ctrl e clique (MacOS), em uma etapa selecionada e marque Salvar etapas como fluxo.
    
    ![Um diagrama de fluxo que mostra a capacidade de salvar etapas como um fluxo ou publicar em um servidor.](/tableau/current/pt-br/prep/pt-br/Img/prep_saved_steps_menu.png)
3. Selecione Salvar no arquivo para salvar o fluxo localmente ou Publicar no servidor para publicar o fluxo no Tableau Server ou Tableau Cloud.
4. Se você publicar o fluxo no Tableau Server ou Tableau Cloud, entre no servidor, se necessário, preencha os campos na caixa de diálogo Publicar fluxo e clique em Publicar.
    
    ![A caixa de diálogo Publicar fluxo de trabalho no Tableau Server.](/tableau/current/pt-br/prep/pt-br/Img/prep_saved_steps_publish.png)

### Inserir etapas reutilizáveis em um fluxo

1. Abra um fluxo.
2. No painel Fluxo, siga um destes procedimentos:
    
    - Passe o mouse sobre uma etapa ou linha de fluxo até que o ícone de adição ![Um botão com um sinal de mais.](/tableau/current/pt-br/prep/pt-br/Img/prep_addicon.png) seja exibido; em seguida, clique no ícone e selecione Inserir fluxo.
    - Na área branca da tela, clique com o botão direito do mouse ou Ctrl+clique (MacOS) e clique em Inserir fluxo ou Editar > Inserir fluxo no menu superior.<table style="width: 100%;"><colgroup><col style="width: 393px;"><col></colgroup><tbody><tr><th>Menu de etapas do fluxo</th><th>Menu da tela</th></tr><tr><td><img src="https://help.tableau.com/current/prep/pt-br/Img/prep_flow_menu.png" alt="O menu Mais na tela Fluxo."></td><td><p><img src="https://help.tableau.com/current/prep/pt-br/Img/prep_saved_steps_add.png" alt="Um fluxo para processamento de pedidos mostrando o menu Inserir fluxo."></p></td></tr></tbody></table>
3. Na caixa de diálogo Adicionar fluxo, selecione nos fluxos salvos no arquivo local ou no servidor e clique em Adicionar. A lista de fluxos é filtrada automaticamente para mostrar os fluxos marcados com Etapas salvas. Para inserir outros fluxos, altere o Tipo de fluxo para Todos os fluxos.
    
    Na versão 2019.4.2 e posteriores do Tableau Prep Builder e na Web, você pode clicar em Exibir fluxo para abrir e exibir o fluxo publicado no servidor em que está conectado.
    
    ![Caixa de diálogo Adicionar fluxo.](/tableau/current/pt-br/prep/pt-br/Img/prep_saved_steps_insert.png)
4. O fluxo é adicionado ao painel Fluxo. Se estiver adicionando um fluxo ao final de uma etapa do fluxo, as etapas do fluxo serão adicionadas automaticamente ao final da etapa. Se estiver inserindo etapas de fluxo entre as existentes, mova as etapas para o local que deseja no fluxo e corrija os erros.
    
    ![Um fluxo que contém alguns sinalizadores de erro.](/tableau/current/pt-br/prep/pt-br/Img/prep_saved_steps_add2.png)