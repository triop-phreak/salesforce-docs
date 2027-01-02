---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: c73674a61e697a30f2b68ab2794fbb787d8759250a0dbb085a59808e718bcc8c
title: Usar funções de dados para validar seus dados
collection: tableau
version: current
locale: pt-br
portal_url: https://docs.salesforce.com/tableau/current/pt-br/prep/prep_validate_data.md
canonical_url: https://help.tableau.com/current/prep/pt-br/prep_validate_data.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 002490e473f8d6a5b4beceb03d21b3c8bdb07c60a474d6bbdb13c6a9d0f0f65d
description: Use standard and custom data roles to validate data in Tableau Prep.
products:
  - Tableau Prep
---
[Pular para o conteúdo principal](#main-content)

# Usar funções de dados para validar seus dados

**Observação**: os proprietários das fontes de dados e os administradores do Tableau podem adicionar sinônimos dos nomes e valores de campo de dados específicos para o Pergunte aos dados.Para obter informações sobre o uso das funções de dados do Pergunte aos dados, consulte [Adicionar sinônimos para o Pergunte aos dados](https://help.tableau.com/current/pro/desktop/pt-br/ask_data_synonyms.htm) na ajuda do Tableau Desktop.

> [!WARNING]
> 
> **Observação**: o recurso Pergunte aos dados do Tableau foi descontinuado no Tableau Cloud em fevereiro de 2024 e no Tableau Server versão 2024.2.

Use funções de dados para identificar rapidamente se os valores em um campo são válidos ou não.O Tableau Prep oferece um conjunto padrão de funções de dados que você pode selecionar ou criar usando os valores de campo exclusivos no seu conjunto de dados.

Quando você atribui uma função de dados, o Tableau Prep compara os valores padrão definidos para a função de dados com os valores em seu campo.Qualquer valor não correspondente é marcados com um ponto de exclamação vermelho.Você pode filtrar seu campo para visualizar somente os valores válidos ou inválidos e tomar as medidas apropriadas para corrigi-los.Depois de atribuir uma função de dados aos campos, você pode usar a opção Agrupar valores para agrupar e corresponder os valores inválidos aos válidos com base na ortografia e na pronúncia.

**Observação**: a partir da versão 2020.4.1, é possível criar e editar fluxos no Tableau Server e Tableau Cloud.O conteúdo deste tópico se aplica a todas as plataformas, salvo observação específica.Para obter mais informações sobre os fluxos de criação na Web, consulte [Tableau Prep na Web](https://help.tableau.com/current/server/pt-br/prep_web_auth.htm) na ajuda do Tableau Server.

## Atribuir funções de dados padrão a seus dados

Atribua funções de dados fornecidas pelo Tableau Prep ao seu campo da mesma maneira que você atribui um tipo de dados.A função de dados identifica o que os seus valores de dados representam, para que o Tableau Prep possa validar automaticamente os valores e destacar aqueles que não sejam válidos para aquela função.

![Campos sem uma função de dados aplicada.](/tableau/current/pt-br/prep/pt-br/Img/prep_roles3.png)

Por exemplo, se você tiver valores de campo para dados geográficos, é possível atribuir uma função de dados Cidade e o Tableau Prep compara os valores no campo com um conjunto de valores de domínio conhecidos para identificar os valores sem correspondência.

**Observação**: cada campo é analisado de maneira independente para que um valor de Cidade como "Portland" no Estado de "Washington" no País "EUA" não possa ser uma combinação válida de cidade e estado, mas ele não será identificado dessa maneira porque é um nome de cidade válido.

O Tableau Prep Builder oferece suporte às seguintes funções de dados:

- E-mail
- URL
- Funções geográficas (baseadas nos dados geográficos atuais e são os mesmos dados usados pelo Tableau Desktop)
    
    - Aeroporto
    - Código de área (EUA)
    - CBSA/MSA
    - Cidade
    - Distrito congressional (EUA)
    - País/região
    - Município
    - NUTS Europa
    - Estado/Província
    - CEP/Código postal

> [!TIP]
> 
> **Dica**: no Tableau Prep Builder versão 2019.1.4 e posteriores e na Web, se você atribuir uma função geográfica a um campo, também poderá usar essa função de dados para correspondência, além de agrupar valores com o valor padrão definido por ela.Para obter mais informações sobre o agrupamento de valores usando funções de dados, consulte [Limpar e formatar dados](https://help.tableau.com/current/prep/pt-br/prep_clean.htm#Group_datarole).

Para atribuir uma função de dados para um campo, realize as ações a seguir:

1. No painel Perfil ou Resultados, ou na grade de dados, clique no tipo de dados do campo.
2. Selecione a função de dados para o campo.
    
    ![O menu de função Dados e o submenu geográfico.](/tableau/current/pt-br/prep/pt-br/Img/prep_datarolemenu.png)
    
    O Tableau Prep compara os valores de dados do campo com valores ou padrões de domínio conhecidos (para e-mail ou URL) para a função de dados selecionada e marca qualquer valor sem correspondência com um ponto de exclamação vermelho.
3. Clique na seta suspensa do campo e na seção Mostrar valores selecione uma opção para mostrar todos os valores ou somente valores válidos ou não válidos para a função de dados.
    
    <table><tbody><tr><td><img src="https://help.tableau.com/current/prep/pt-br/Img/prep_filterdataroles.png" alt="O menu Mais opções mostra apenas funções de dados válidas ou inválidas."></td><td><img src="https://help.tableau.com/current/prep/pt-br/Img/prep_invalidroles.png" alt="Preparar dados sem uma função de dados válida aplicada."></td></tr></tbody></table>
4. Use as opções de limpeza no menu Mais opções![O menu Mais opções é representado por 3 pontos.](/tableau/current/pt-br/prep/pt-br/Img/prep_moreoptions_icon.png) para corrigir qualquer valor inválido.Para obter mais informações sobre como limpar valores dos campos, consulte [Sobre as operações de limpeza](https://help.tableau.com/current/prep/pt-br/prep_clean.htm#Edit).

## Criar funções de dados personalizadas

> [!WARNING]
> 
> **Importante**: as funções de dados personalizadas serão descontinuadas no Tableau Cloud em fevereiro de 2024 e no Tableau Server versão 2024.2.

A partir do Tableau Prep Builder versão 2019.3.1 e na Web, você pode criar suas próprias funções de dados personalizadas usando os valores de campo em seus conjuntos de dados, para criar um conjunto padrão de valores que você ou outras pessoas podem usar para validar os campos ao limpar dados.Selecione o campo que deseja usar, aplique qualquer operação de limpeza a ele se necessário, publique-o no Tableau Server ou Tableau Cloud para usar o seu fluxo ou compartilhe suas funções de dados com outras pessoas.

Se criar funções de dados personalizadas ao editar fluxos na Web, você pode publicar a função de dados personalizada diretamente no servidor em que está conectado.

### Requisitos

- Você pode criar funções de dados personalizadas em campos únicos no seu conjunto de dados.A criação de funções de dados personalizadas de uma combinação de campos não é compatível.
- A publicação de funções de dados em projetos com permissões bloqueadas não é compatível.
- Você pode criar funções de dados personalizadas somente para campos atribuídos a um tipo de dados de Cadeia de caracteres e Número (inteiro).
- Quando você cria uma função de dados personalizada, o Tableau Prep cria uma etapa de saída no fluxo específico da publicação da função de dados.
- Não há suporte para a publicação de funções de dados personalizadas em vários sites no mesmo fluxo.Se você publicar o fluxo, deverá publicar a função de dados personalizada no mesmo site ou servidor no qual o fluxo será publicado.
- As funções de dados personalizadas são específicas para o site, servidor e projeto em que você as publica.Todos os usuários com permissões para o local podem usar a função de dados personalizada, mas devem entrar no site ou servidor para selecioná-la ou aplicá-la.Funções de dados personalizadas são atribuídas à permissão padrão do grupo Todos os usuários para novos projetos em vez de Nenhum.
- As funções de dados personalizadas não são específicas à versão.Ao aplicar uma função de dados personalizada, a versão mais atual é aplicada.
- Depois de publicada no usuário do Tableau Server ou Tableau Cloud com acesso ao site, o servidor e o projeto podem exibir todas as funções de dados nesse local.
    - Os usuários com permissões apropriadas podem mover, excluir ou editar permissões para as funções de dados.
    - As permissões que você pode definir e ações que podem ser executadas em uma função de dados personalizada são semelhantes ao que você pode fazer com um fluxo.Para obter mais informações, consulte [Gerenciar um fluxo](https://help.tableau.com/current/server/pt-br/prep_conductor_manage_flow.htm) e [Recursos de permissão](https://help.tableau.com/current/server/pt-br/permissions.htm#permission-capabilities) na ajuda do Tableau Server.
- Para editar uma função de dados, você deve fazer as alterações no Tableau Prep Builder ou no fluxo na Web e, em seguida, publicar a função de dados novamente usando o mesmo nome para substituí-la.Esse processo é semelhante à edição de uma fonte de dados publicada.

### Criar uma função de dados personalizada

1. No painel Perfil ou Resultados, ou na grade de dados, selecione o campo que deseja usar para criar uma função de dados personalizada.
2. Clique em Mais opções![O menu Mais opções é representado por 3 pontos.](/tableau/current/pt-br/prep/pt-br/Img/prep_moreoptions_icon.png) para o campo e selecione Publicar como função de dados.
    
    ![Um cartão de Perfil em um fluxo do Tableau Prep mostrando o menu Mais opções com a opção Publicar como função de dados destacada.](/tableau/current/pt-br/prep/pt-br/Img/prep_custom_data_role.png)
3. Selecione o servidor e o projeto no qual deseja publicar a fonte de dados.
    
    ![Painel de saída do fluxo do Tableau Prep, em que você seleciona o servidor e o projeto em que deseja publicar a função de dados.](/tableau/current/pt-br/prep/pt-br/Img/prep_custom_data_role3.png)
4. Clique em Executar fluxo para criar a função de dados.Depois que o processo de publicação for concluído com êxito, você poderá exibir a função de dados no Tableau Server ou Tableau Cloud.O processamento da função de dados pode levar algum tempo, de acordo com a carga no site do Tableau Server ou Tableau Cloud.Se a sua função de dados não estiver disponível imediatamente, aguarde alguns minutos e tente selecioná-la novamente.
    
    ![Uma função de dados personalizada para materiais de tijolos mostrando os valores incluídos na definição da função de dados.](/tableau/current/pt-br/prep/pt-br/Img/prep_custom_data_role_server2.png)

### Aplicar uma função de dados personalizada

1. No painel Perfil ou Resultados, ou na grade de dados, clique no tipo de dados do campo em que deseja aplicar a função de dados personalizada.
2. Selecione Personalizar e a função de dados que deseja aplicar ao campo.
    
    > [!IMPORTANT]
    > 
    > **Importante**: no Tableau Prep Builder, verifique se você entrou no site ou servidor em que a função de dados foi publicada ou você não verá essa opção.
    
    ![Um menu suspenso mostrando tipos de dados, funções de dados e um dicionário abrangente de materiais do Brick com 11 valores.](/tableau/current/pt-br/prep/pt-br/Img/prep_custom_data_role2.png)
    
    O Tableau Prep compara os valores de dados do campo a valores de domínio conhecidos para a função de dados selecionada e marca qualquer valor sem correspondência com um ponto de exclamação vermelho.
    
    ![Um cartão de Perfil em um fluxo do Tableau Prep mostrando um ponto de exclamação vermelho ao lado de valores inválidos para uma função de dados atribuída.](/tableau/current/pt-br/prep/pt-br/Img/prep_custom_data_role_invalid.png)
3. Clique na seta suspensa do campo e na seção Mostrar valores selecione uma opção para mostrar todos os valores ou somente valores válidos ou não válidos para a função de dados.
    
    ![Um cartão de Perfil em um fluxo do Tableau Prep mostrando a opção de menu Não válido selecionada para mostrar apenas valores que não são válidos para a função de dados.](/tableau/current/pt-br/prep/pt-br/Img/prep_custom_data_role_invalid2.png)
4. Use as opções de limpeza no menu Mais opções![O menu Mais opções é representado por 3 pontos.](/tableau/current/pt-br/prep/pt-br/Img/prep_moreoptions_icon.png) para corrigir qualquer valor inválido.Para obter mais informações sobre como limpar valores dos campos, consulte [Sobre as operações de limpeza](https://help.tableau.com/current/prep/pt-br/prep_clean.htm#Edit).

### Exibir e gerenciar funções de dados personalizadas

É possível exibir e gerenciar as funções de dados personalizadas publicadas no Tableau Server e no Tableau Cloud.Você pode visualizar todas as funções de dados personalizadas publicadas no site ou servidor.Clique em Mais ações![O menu Mais opções é representado por 3 pontos.](/tableau/current/pt-br/prep/pt-br/Img/prep_moreoptions_icon.png) para obter uma função de dados selecionada e movê-la para um projeto diferente, alterar permissões ou excluí-la.

![A página Explorar mostra um menu para visualizar e gerenciar suas funções de dados personalizadas publicadas no Tableau Server e no Tableau Cloud.](/tableau/current/pt-br/prep/pt-br/Img/prep_conductor_dataroles.png)

## Agrupar valores semelhantes por função de dados

**Observação**: no Tableau Prep Builder versão 2019.1.4 e 2019.2.1 essa opção foi rotulada como Correspondências de função de dados.

Se você atribuir uma função de dados geográficos a um campo, poderá usar os valores na função de dados para agrupar e corresponder valores no seu campo de dados com base na ortografia e na pronúncia para padronizá-los.Você pode usar a Ortografia ou Ortografia + Pronúncia para agrupar e corresponder valores inválidos aos válidos.

Essas opções usam o valor padrão definido pela função de dados.Se o valor padrão não estiver em sua amostra do conjunto de dados, o Tableau Prep vai adicioná-lo automaticamente e marcá-lo como não existente no conjunto de dados original.Para obter mais informações sobre como atribuir funções de dados a campos, consulte [Atribuir funções de dados padrão a seus dados](#datarole).

Para usar funções de dados para agrupar valores, conclua as etapas a seguir.

1. No painel Perfil ou Resultados, ou na grade de dados, clique no tipo de dados do campo.
2. Selecione uma das funções de dados a seguir para o campo:
    
    - Aeroporto
    - Cidade
    - País/região
    - Município
    - Estado/Província
    
    A partir do Tableau Prep Builder versão 2019.3.2 e na Web, você também pode selecionar suas funções de dados personalizadas.
    
    <table style="width: 100%;"><colgroup><col><col></colgroup><tbody><tr><th>Funções de dados padrão (versão 2019.1.4 e posterior)</th><th>Funções de dados personalizadas (versão 2019.3.2 e posterior)</th></tr><tr><td><p><img src="https://help.tableau.com/current/prep/pt-br/Img/prep_datarolemenu.png" alt="O menu de função Dados e o submenu geográfico."></p></td><td><img src="https://help.tableau.com/current/prep/pt-br/Img/prep_custom_data_role2.png" alt="Um menu suspenso mostrando tipos de dados, funções de dados e um dicionário abrangente de materiais do Brick com 11 valores."></td></tr></tbody></table>
    
    O Tableau Prep compara os valores de dados do campo a valores de domínio conhecidos para a função de dados selecionada e marca qualquer valor sem correspondência com um ponto de exclamação vermelho.
3. Clique em Mais opções![O menu Mais opções é representado por 3 pontos.](/tableau/current/pt-br/prep/pt-br/Img/prep_moreoptions_icon.png), selecione Agrupar valores (Agrupar e substituir em versões anteriores), em seguida selecione uma das opções a seguir:
    
    - Ortografia: corresponde valores inválidos aos valores válidos mais próximos que diferem, adicionando, removendo ou substituindo caracteres.
    - Pronúncia + Ortografia: essa opção corresponde os valores inválidos ao valor válido mais semelhante com base na ortografia e na pronúncia.
    
    ![O submenu Agrupar valores por mostra opções para agrupar e corresponder valores inválidos para a função de dados.](/tableau/current/pt-br/prep/pt-br/Img/prep_datarole_match3.png)
    
    Você também pode clicar no ícone de Recomendações![Ícone de sugestões do Tableau Prep.](/tableau/current/pt-br/prep/pt-br/Img/prep_suggestions_icon.png) no campo para aplicar a recomendação de agrupar e substituir os valores inválidos com os válidos.Essa opção usa a opção Agrupar valores de pronúncia + ortografia.
    
    O Tableau Prep compara os valores por ortografia ou ortografia e pronúncia e agrupa os valores semelhantes usando o valor padronizado para a função de dados.Se o valor padronizado não estiver no conjunto de dados, o valor será adicionado e marcado com um ponto vermelho.
    
    ![A caixa de diálogo Agrupar valores por pronúncia e ortografia é usada para agrupar valores semelhantes sob o valor padronizado para a função de dados.](/tableau/current/pt-br/prep/pt-br/Img/prep_datarole_match2.png)