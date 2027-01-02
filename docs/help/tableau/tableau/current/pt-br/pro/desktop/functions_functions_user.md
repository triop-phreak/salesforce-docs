---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 9b9018569d5506edde1e4f0343da946370525c3610a040fea5987f600fa52ee3
title: Funções de usuário
collection: tableau
version: current
locale: pt-br
portal_url: https://docs.salesforce.com/tableau/current/pt-br/pro/desktop/functions_functions_user.md
canonical_url: https://help.tableau.com/current/pro/desktop/pt-br/functions_functions_user.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 4ed0223eff3d1f7a37d8a96f4bae7215905a055534d6ee7f9eae4ca1d19212bf
description: Reference for user functions used to build user filters and row-level security.
products:
  - Tableau Desktop
  - Tableau Cloud
  - Tableau Public
  - Tableau Server
---
[Pular para o conteúdo principal](#main-content)

# Funções de usuário

Este artigo apresenta as funções de usuário e seus usos no Tableau. Ele também demonstra como criar um cálculo de usuário com um exemplo.

## Porque usar as funções de usuário

É possível usar as funções de usuário para criar filtros de usuário ou filtros de segurança a nível da linha que afetam as visualizações publicadas no Tableau Server ou no Tableau Cloud, para que apenas certas pessoas possam ver sua visualização.

Por exemplo, se você tiver uma visualização que mostra o desempenho de vendas de cada empregado do seu departamento publicada no Tableau Server ou no Tableau Cloud, pode querer apenas permitir que os empregados visualizem os números das suas próprias vendas ao acessarem essa visualização.

Nesse caso, é possível usar a função ISMEMBEROF para criar um campo que retorna true se o nome do usuário da pessoa que fez logon no servidor é o de um membro de um grupo especificado (no servidor), como o grupo "Gerentes", por exemplo. Então ao filtrar a visualização com desse campo calculado, apenas uma pessoa que seja parte daquele grupo pode visualizar os dados.

O cálculo nesse caso deve ficar mais ou menos assim:

ISMEMBEROF('Managers')

Observação: se os nomes de usuário ou de grupo tiverem alguns caracteres não alfanuméricos, será necessário usar a codificação de URL HTML para os caracteres especiais ao usar as funções.

Alguns caracteres especiais são permitidos sem codificação de URL de HTML, como sublinhados, parênteses e pontos de exclamação. `_ ( ) !` Muitos outros caracteres devem ser codificados.

Por exemplo, a função `ISMEMBEROF("USERS+")` precisa ser escrita como `ISMEMBEROF("USERS%2B")`, porque o '%2B’ é a codificação de URL HTML URL do símbolo '+'. Para obter informações sobre a codificação de URL HTML, consulte [Referência da codificação de URL HTML](https://www.w3schools.com/tags/ref_urlencode.asp) no site do desenvolvedor W3schools.

### Funções de atributo do usuário para controlar e personalizar o acesso a dados

Entre as funções do usuário no Tableau, um subconjunto de funções, chamadas funções de atributo do usuário, pode ser usado para ocultar ou mostrar dados com base em quem está acessando o conteúdo. Para que as funções de atributo do usuário funcionem, os atributos do usuário devem ser passados para o Tableau em tempo de execução como parte do fluxo de trabalho de autenticação.

Considerações durante a criação:

- As funções de atributo do usuário podem ser incluídas no conteúdo criado no Tableau Desktop, no Tableau Cloud ou no Tableau Server.
- As funções de atributo do usuário no conteúdo acessado por meio de fluxos de trabalho de logon único (SSO) de OIDC ou SAML são compatíveis apenas com o Tableau Cloud e com o Tableau Server.
- Visualização do conteúdo com essas funções não está disponível durante a criação no Tableau Desktop, no Tableau Cloud ou no Tableau Server. As funções de atributo do usuário retornarão valores NULL ou FALSE. Para garantir que as funções de atributo do usuário funcionem conforme o esperado, recomendamos que você revise o conteúdo após ele ser disponibilizado. Para obter mais informações sobre fluxos de trabalho que incluem essas funções de usuário, consulte a [Ajuda da API de Incorporação v3 do Tableau](https://help.tableau.com/current/api/embedding_api/pt-br/docs/embedding_api_user_attributes.html), os tópicos [OIDC](https://help.tableau.com/current/online/pt-br/openid_auth_server_config.htm#user_attributes) ou [SAML](https://help.tableau.com/current/online/pt-br/saml_config_site.htm#user_attributes) do Tableau Cloud ou os tópicos [OIDC](https://help.tableau.com/current/server/pt-br/openid_auth_requirements.htm#user_attributes) ou [SAML](https://help.tableau.com/current/server/pt-br/config_saml.htm#user_attributes) do Tableau Server.
- As funções de atributo de usuário não podem ser usadas em fluxos de trabalho que dependem do Tableau Bridge.

#### Fluxo de trabalho 1: inserir fluxos de trabalho (JWT com aplicativos conectados do Tableau ou tokens de acesso unificados)

As funções de atributo do usuário (USERATTRIBUTE e USERATTRIBUTEINCLUDES) no conteúdo inserido podem ser habilitadas por meio de atributos do usuário passados em um token da Web JSON (JWT) por meio de:

- [Aplicativos conectados do Tableau](https://help.tableau.com/current/online/pt-br/connected_apps.htm) no Tableau Cloud
- [Aplicativos conectados do Tableau](https://help.tableau.com/current/online/pt-br/connected_apps.htm) no Tableau Server 2025.1 e posterior
- [Tokens de acesso unificados](https://help.tableau.com/current/api/cloud-manager/pt-br/docs/unified_access_tokens.html) no Tableau Cloud a partir de dezembro de 2025

Quando os atributos do usuário são transmitidos de JWTs, o conteúdo inserido criado com essas funções pode controlar e personalizar os dados exibidos aos usuários.

**Observações:**

- Verifique a Ajuda [Embedding API v3 do Tableau](https://help.tableau.com/current/api/embedding_api/pt-br/docs/embedding_api_user_attributes.html#known-issues) para _problemas conhecidos_ e _limitações_ que podem afetar seu fluxo de trabalho.
- Para que o atributo de usuário funcione:
    
    - No Tableau Cloud, o administrador de site deve 1) habilitar a configuração Controlar o acesso do usuário em fluxos de trabalho de autenticação, 2) configurar o aplicativo conectado ou o token de acesso unificado com os valores de declaração de atributos do usuário no JWT e 3) o autor do conteúdo deve criar uma função de atributo do usuário ( USERATTRIBUTE ou USERATTRIBUTEINCLUDES ).
    - No Tableau Server, o administrador de servidor deve 1) habilitar o recurso de atributo do usuário por meio do método [Atualizar site](https://help.tableau.com/current/api/rest_api/pt-br/REST/rest_api_ref_site.htm#update_site) usando a API REST do Tableau e, opcionalmente, habilitar a opção TSM [features.VizDataServiceClientEnable](https://help.tableau.com/current/server/pt-br/cli_configuration-set_tsm.htm#uaf), 2) configurar o aplicativo conectado com os valores de declaração de atributo do usuário no JWT e 3) o autor do conteúdo deve criar uma [função de atributo do usuário](https://help.tableau.com/current/pro/desktop/pt-br/functions_functions_user.htm#user_attributes).
        
        Para obter mais informações, consulte [Personalizar e controlar o acesso a dados usando atributos do usuário](https://help.tableau.com/current/api/embedding_api/pt-br/docs/embedding_api_user_attributes.html) na Ajuda de Embedding API v3 do Tableau.

#### Fluxo de trabalho 2: fluxos de trabalho de conteúdo com logon direto de SAML ou OIDC

Além do fluxo de trabalho de inserção descrito acima, o recurso de funções de atributo do usuário é expandido para fluxos de trabalho adicionais de inserção e não inserção. As funções de atributo do usuário no conteúdo podem ser habilitadas por meio de atributos de usuário passados em declarações OIDC ou asserções de SAML, que são capturadas quando o usuário faz logon para acessar o conteúdo, se eles estiverem configurados para entrar usando SSO de OIDC ou SAML. Quando os atributos são transmitidos a partir das declarações ou asserções, o conteúdo criado com essas funções (USERATTRIBUTE e USERATTRIBUTEINCLUDES) pode controlar e personalizar os dados exibidos aos usuários.

**Observações:**

- Consulte os tópicos [OIDC](https://help.tableau.com/current/online/pt-br/openid_auth_server_config.htm#user_attributes_known_issues) ou [SAML](https://help.tableau.com/current/online/pt-br/saml_config_site.htm#user_attributes_known_issues) do Tableau Cloud, ou o os tópicos [OIDC](https://help.tableau.com/current/server/pt-br/openid_auth_requirements.htm#user_attributes) ou [SAML](https://help.tableau.com/current/server/pt-br/config_saml.htm#user_attributes) do Tableau Server (começando com Tableau Server 2026.2) para saber mais sobre os problemas conhecidos e as limitações que podem afetar seu fluxo de trabalho.
- Para que o atributo do usuário funcione, o administrador deve incluir os atributos do usuário nas declarações OIDC ou asserções SAML, e o autor do conteúdo deve criar uma função de atributo de usuário (USERATTRIBUTE ou USERATTRIBUTEINCLUDES).

## Funções de usuário disponíveis no Tableau

### FULLNAME( )

<table class="table--plain" style="width: 100%;"><colgroup><col style="width: 20%;"><col></colgroup><tbody><tr><td>Sintaxe</td><td><code>FULLNAME( )</code></td></tr><tr><td>Saída</td><td>Cadeia de caracteres</td></tr><tr><td>Definição</td><td><p>Retorna o nome completo do usuário atual.</p></td></tr><tr><td>Exemplo</td><td><pre>FULLNAME( )</pre><p>Isso retorna o nome completo do usuário conectado, como "Hamlin Myrer".</p><pre xml:space="preserve">[Manager] = FULLNAME( )</pre><p>Se o gerente "Hamlin Myrer" estiver conectado, este exemplo retornará TRUE se o campo Gerente da exibição contiver "Hamlin Myrer".</p></td></tr><tr><td>Observações</td><td><p>Esta função verifica:</p><ul><li><span class="mc-variable Variables.TabsProductOnline variable">Tableau Cloud</span> e <span class="mc-variable Variables.TabsProductServer variable">Tableau Server</span>:&nbsp;o nome completo do usuário conectado</li><li><span class="mc-variable Variables.TabsProductDesktop variable">Tableau Desktop</span>: o nome completo local ou de rede do usuário</li></ul><p><b>Filtros de usuário</b></p><p>Quando usado como um filtro, esse campo calculado, como <code>[Username field] = FULLNAME( )</code>, poderá ser usado para criar um filtro de usuário que mostra apenas dados relevantes para a pessoa conectada ao servidor.</p></td></tr></tbody></table>

### ISFULLNAME

<table class="table--plain" style="width: 100%;"><colgroup><col style="width: 20%;"><col></colgroup><tbody><tr><td>Sintaxe</td><td><code>ISFULLNAME("User Full Name")</code></td></tr><tr><td>Saída</td><td>Booleano</td></tr><tr><td>Definição</td><td><p>Retorna <code>TRUE</code> se o nome completo do usuário atual coincide com o nome completo ou <code>FALSE</code> se não coincide.</p></td></tr><tr><td>Exemplo</td><td><pre>ISFULLNAME("Hamlin Myrer")</pre></td></tr><tr><td>Observações</td><td><p>O argumento <code>&lt;"User Full Name"&gt;</code> deve ser uma cadeia de caracteres constante, e não um de campo.</p><p>Esta função verifica:</p><ul><li><span class="mc-variable Variables.TabsProductOnline variable">Tableau Cloud</span> e <span class="mc-variable Variables.TabsProductServer variable">Tableau Server</span>:&nbsp;o nome completo do usuário conectado</li><li><span class="mc-variable Variables.TabsProductDesktop variable">Tableau Desktop</span>: o nome completo local ou de rede do usuário</li></ul></td></tr></tbody></table>

### ISMEMBEROF

<table class="table--plain" style="width: 100%;"><colgroup><col style="width: 20%;"><col></colgroup><tbody><tr><td>Sintaxe</td><td><code>ISMEMBEROF("Group Name")</code></td></tr><tr><td>Saída</td><td>Booleano ou nulo</td></tr><tr><td>Definição</td><td><p>Retorna <code>TRUE</code> se a pessoa que usa o Tableau atualmente for membro de um grupo que corresponda à cadeia de caracteres fornecida, <code>FALSE</code> se eles não forem membros, e <code>NULL</code> se eles não estiverem conectados.</p></td></tr><tr><td>Exemplo</td><td><pre>ISMEMBEROF('Superstars')</pre><pre>ISMEMBEROF('domain.lan\Sales')</pre></td></tr><tr><td>Observações</td><td><p>O argumento <code>&lt;"Group Full Name"&gt;</code> deve ser uma cadeia de caracteres constante, e não um de campo.</p><p>Se o usuário estiver conectado ao <span class="mc-variable Variables.TabsProductOnline variable">Tableau Cloud</span> ou <span class="mc-variable Variables.TabsProductServer variable">Tableau Server</span>, a associação ao grupo é determinada pelos grupos do Tableau. A função retornará TRUE se a cadeia de caracteres fornecida for "Todos os usuários"</p><p>A função <code>ISMEMBEROF( )</code> também aceitará domínios do Active Directory. O domínio do Active Directory deve ser declarado no cálculo com o nome do grupo.</p><p>Se for feita uma alteração na associação ao grupo de um usuário, a alteração nos dados baseados na associação ao grupo será refletida em uma pasta de trabalho ou exibição com uma nova sessão. A sessão existente refletirá dados obsoletos.</p></td></tr></tbody></table>

### ISUSERNAME

<table class="table--plain" style="width: 100%;"><colgroup><col style="width: 20%;"><col></colgroup><tbody><tr><td>Sintaxe</td><td><code>ISUSERNAME("username")</code></td></tr><tr><td>Saída</td><td>Booleano</td></tr><tr><td>Definição</td><td>Retorna <code>TRUE</code> se o nome de usuário do usuário atual coincide com o nome de usuário especificado ou <code>FALSE</code> se não coincide.</td></tr><tr><td>Exemplo</td><td><pre xml:space="preserve">ISUSERNAME("hmyrer")</pre></td></tr><tr><td>Observações</td><td><p>O argumento <code>&lt;"username"&gt;</code> deve ser uma cadeia de caracteres constante, e não um de campo.</p><p>Esta função verifica:</p><ul><li><span class="mc-variable Variables.TabsProductOnline variable">Tableau Cloud</span> e <span class="mc-variable Variables.TabsProductServer variable">Tableau Server</span>:&nbsp;o nome completo do usuário conectado</li><li><span class="mc-variable Variables.TabsProductDesktop variable">Tableau Desktop</span>: o nome de usuário local ou de rede do usuário</li></ul></td></tr></tbody></table>

### USERDOMAIN( )

<table class="table--plain" style="width: 100%;"><colgroup><col style="width: 20%;"><col></colgroup><tbody><tr><td>Sintaxe</td><td><code>USERDOMAIN(&nbsp;)</code></td></tr><tr><td>Saída</td><td>Cadeia de caracteres</td></tr><tr><td>Definição</td><td>Retorna o domínio de usuário do usuário atual.</td></tr><tr><td>Observações</td><td><p>Esta função verifica:</p><ul><li><span class="mc-variable Variables.TabsProductOnline variable">Tableau Cloud</span> e <span class="mc-variable Variables.TabsProductServer variable">Tableau Server</span>: o domínio do usuário conectado</li><li><span class="mc-variable Variables.TabsProductDesktop variable">Tableau Desktop</span>: o domínio local se o usuário do estiver em um domínio</li></ul></td></tr></tbody></table>

### USERNAME( )

<table class="table--plain" style="width: 100%;"><colgroup><col style="width: 20%;"><col></colgroup><tbody><tr><td>Sintaxe</td><td><code>USERNAME( )</code></td></tr><tr><td>Saída</td><td>Cadeia de caracteres</td></tr><tr><td>Definição</td><td>Retorna o nome de usuário do usuário atual.</td></tr><tr><td>Exemplo</td><td><pre xml:space="preserve">USERNAME( )</pre><p>Isso retorna o nome do usuário do usuário conectado, como "hmyrer".</p><pre xml:space="preserve">[Manager] = USERNAME( )</pre><p>Se o gerente "hmyrer" estiver conectado, este exemplo retornará TRUE se o campo Gerente da exibição contiver "hmyrer".</p></td></tr><tr><td>Observações</td><td><p>Esta função verifica:</p><ul><li><span class="mc-variable Variables.TabsProductOnline variable">Tableau Cloud</span> e <span class="mc-variable Variables.TabsProductServer variable">Tableau Server</span>:&nbsp;o nome completo do usuário conectado</li><li><span class="mc-variable Variables.TabsProductDesktop variable">Tableau Desktop</span>: o nome de usuário local ou de rede do usuário</li></ul><p><b>Filtros de usuário</b></p><p>Quando usado como um filtro, esse campo calculado, como <code>[Username field] = USERNAME( )</code>, poderá ser usado para criar um filtro de usuário que mostra apenas dados relevantes para a pessoa conectada ao servidor.</p></td></tr></tbody></table>

### USERATRIBUTE

**Observação**: antes usar esta função, consulte [Funções de atributo do usuário para controlar e personalizar o acesso a dados](#user_attributes). Para obter mais informações, dependendo do seu fluxo de trabalho, consulte os tópicos [Autenticação e Exibições inseridas](https://help.tableau.com/current/api/embedding_api/pt-br/docs/embedding_api_auth.html) na Ajuda de Embedding API v3, os tópicos [OIDC](https://help.tableau.com/current/online/pt-br/openid_auth_server_config.htm#user_attributes) ou [SAML](https://help.tableau.com/current/online/pt-br/saml_config_site.htm#user_attributes) no Tableau Cloud ou os tópicos [OIDC](https://help.tableau.com/current/server/pt-br/openid_auth_requirements.htm#user_attributes) ou [SAML](https://help.tableau.com/current/server/pt-br/config_saml.htm#user_attributes) no Tableau Server.

<table class="table--plain" style="width: 100%;"><colgroup><col style="width: 20%;"><col></colgroup><tbody><tr><td>Sintaxe</td><td><code>USERATTRIBUTE('attribute_name')</code></td></tr><tr><td>Saída</td><td>Cadeia de caracteres ou nulo</td></tr><tr><td>Definição</td><td><p>Se <code>&lt;'attribute_name'&gt;</code> fizer parte do JWT (por aplicativos conectados, UAT, declaração OIDC) ou da resposta&nbsp;SAML&nbsp;XML passada para o Tableau, o cálculo retornará o primeiro valor de <code>&lt;'attribute_name'&gt;</code>.</p><p>Retorna nulo se <code>&lt;'attribute_name'&gt;</code> não existe.</p></td></tr><tr><td>Exemplo</td><td><p>Suponha que “Region” seja o atributo de usuário incluído no JWT ou na resposta&nbsp;SAML e passado para o Tableau.</p><p>Como autor da pasta de trabalho, você pode configurar sua visualização para filtrar dados com base em uma região especificada. Nesse filtro, você pode fazer referência ao seguinte cálculo.</p><pre xml:space="preserve">[Region] = USERATTRIBUTE("Region")</pre><p>Quando User2, da região oeste, exibe a visualização incorporada, o Tableau mostra os dados apropriados apenas para a região oeste.</p></td></tr><tr><td>Observações</td><td>Você pode usar a função <code>USERATTRIBUTEINCLUDES</code> se espera que <code>&lt;'attribute_name'&gt;</code> retorne vários valores.</td></tr></tbody></table>

### USERATTRIBUTEINCLUDES

**Observação**: antes usar esta função, consulte [Funções de atributo do usuário para controlar e personalizar o acesso a dados](#user_attributes). Para obter mais informações, dependendo do seu fluxo de trabalho, consulte os tópicos [Autenticação e Exibições inseridas](https://help.tableau.com/current/api/embedding_api/pt-br/docs/embedding_api_auth.html) na Ajuda de Embedding API v3, os tópicos [OIDC](https://help.tableau.com/current/online/pt-br/openid_auth_server_config.htm#user_attributes) ou [SAML](https://help.tableau.com/current/online/pt-br/saml_config_site.htm#user_attributes) no Tableau Cloud ou os tópicos [OIDC](https://help.tableau.com/current/server/pt-br/openid_auth_requirements.htm#user_attributes) ou [SAML](https://help.tableau.com/current/server/pt-br/config_saml.htm#user_attributes) no Tableau Server.

<table class="table--plain" style="width: 100%;"><colgroup><col style="width: 20%;"><col></colgroup><tbody><tr><td>Sintaxe</td><td><code>USERATTRIBUTEINCLUDES('attribute_name', 'expected_value')</code></td></tr><tr><td>Saída</td><td>Booleano</td></tr><tr><td>Definição</td><td><p>Retorna <code>TRUE</code> se ambos os seguintes são verdadeiros:</p><ul><li><code>&lt;'attribute_name'&gt;</code> faz parte do JWT (por aplicativo conectado, UAT, declaração OIDC) ou da resposta&nbsp;SAML&nbsp;XML passada para o Tableau</li><li>um dos valores <code>&lt;'attribute_name'&gt;</code> são iguais a <code>&lt;'expected_value'&gt;</code>.</li></ul><p>Caso contrário, retorna <code>FALSE</code>.</p></td></tr><tr><td>Exemplo</td><td><p>Suponha que “Region” seja o atributo de usuário incluído no JWT ou na resposta&nbsp;SAML e passado para o Tableau.</p><p>Como autor da pasta de trabalho, você pode configurar sua visualização para filtrar dados com base em uma região especificada. Nesse filtro, você pode fazer referência ao seguinte cálculo.</p><pre xml:space="preserve">USERATTRIBUTEINCLUDES('Region', [Region])</pre><p>Se User2 da região Oeste acessar a visualização inserida, o Tableau verificará se o atributo de usuário Region corresponde a um dos valores do campo [Region]. Quando true, a visualização mostra os dados apropriados.</p><p>Quando User3 da região Norte acessa a mesma visualização, ela não consegue ver nenhum dado porque não há correspondência com os valores do campo [Região].</p></td></tr></tbody></table>

## Criar um cálculo de usuário

Cálculos de usuários funcionam diretamente com os usuários e grupos que você configurou no Tableau Server ou no Tableau Cloud. É possível criar cálculos de usuário para usar como filtros de modo que os usuários apenas visualizem os dados relevantes para eles.

Por exemplo, caso tenha uma visualização de mapa similar a seguinte, que mostra dados de vendas para os 48 estados, é possível criar um cálculo de usuário para mostrar apenas as partes do mapa que sejam relevantes para cada usuário, como dados relevantes para um gerente regional versus um gerente nacional. (Um gerente nacional deve ser capaz de visualizar os dados do país inteiro, enquanto um gerente regional deve ser capaz de visualizar apenas os dados da região que gerencia).

Quando o gerente nacional faz logon, ele se depara com a seguinte visualização:

![Um mapa preenchido dos Estados Unidos mostra o total de vendas por região.](/tableau/current/pt-br/pro/desktop/pt-br/Img/userfunctions1.png)

Quando o gerente regional do oeste faz logon, ele visualiza apenas as vendas da sua região:

![Um mapa codificado por cores do oeste dos Estados Unidos, com a Califórnia se destacando pelo maior volume de vendas.](/tableau/current/pt-br/pro/desktop/pt-br/Img/userfunctions2.png)

Para criar uma função de usuário que realiza algo similar a este exemplo, siga as etapas abaixo.

### Antes de começar

Para seguir este exemplo, é necessário ter acesso ao Tableau Server ou ao Tableau Cloud. Também é necessário ser um administrador de servidor ou de site.

### Etapa 1: criar os usuários e os grupos

1. Faça logon no Tableau Server ou Tableau Cloud.
2. No Tableau Server ou no Tableau Cloud, adicione os seguintes usuários:
    
    - Sadie Pawthorne
    - Chuck Magee
    - Fred Suzuki
    - Roxanne Rodriguez
    
    Para obter mais informações, consulte [Adicionar usuários a um site](http://onlinehelp.tableau.com/current/server/pt-br/sites_addusers.htm) na Ajuda do Tableau Server.
3. Crie um novo grupo chamado **Gerentes nacionais**.
    
    Para obter mais informações, consulte [Criar um grupo local](http://onlinehelp.tableau.com/current/server/pt-br/groups_create_local.htm) na Ajuda do Tableau Server.
4. Adicione você mesmo ao grupo dos Gerentes nacionais.
    
    Para obter mais informações, consulte [Adicionar usuários a um grupo](http://onlinehelp.tableau.com/current/server/pt-br/users_add_group.htm) na Ajuda do Tableau Server.

### Etapa 2: criar a visualização

1. Abra o Tableau Desktop e se conecte com a fonte de dados **Sample-Superstore**, incluída no Tableau.
2. No canto inferior esquerdo da área de trabalho, clique na guia Fonte de dados.
3. Na página Fonte de dados, do painel Conexões à esquerda, arraste a planilha Pessoas até o canvas.
4. Clique no ícone de união e selecione Esquerda.
    
    ![Crie uma união esquerda.](/tableau/current/pt-br/pro/desktop/pt-br/Img/user_functions1.gif)
5. Navegue até uma nova planilha.
6. No painel **Dados**, em Dimensões, clique duas vezes em Estado.
    
    Uma visualização de mapa é criada.
7. No painel **Dados**, em Medidas, arraste Vendas até Cor no cartão Marcas.
8. Na divisória Colunas, selecione o campo Longitude e pressione Control (Command no Mac) no teclado para copiá-lo. Arraste a cópia até a direita do original na divisória Colunas.
    
    ![Crie um mapa de eixo duplo no Tableau.](/tableau/current/pt-br/pro/desktop/pt-br/Img/user_functions2.gif)
9. No cartão Marcas, clique na segunda guia **Longitude** (inferior).
10. No painel **Dados**, arraste Região até Cor no cartão Marcas.
    
    A exibição de mapa à direita é atualizada com as novas cores.
    
    ![Uma visualização de mapa com a nova paleta de cores aplicada.](/tableau/current/pt-br/pro/desktop/pt-br/Img/user_functions3.png)
11. No cartão Marcas, clique no menu suspenso Tipo de marcas e selecione **Mapa**.
    
    ![O cartão Marcas com o Mapa selecionado.](/tableau/current/pt-br/pro/desktop/pt-br/Img/user_functions4.png)
12. No cartão Marcas, clique em **Cor** e, em Opacidade, ajuste o controle deslizante para 50%.
13. No cartão Marcas, clique na primeira guia **Longitude**.
14. No cartão Marcas, clique em Cor \> Editar cores e depois selecione **Cinza** na lista suspensa da paleta de cores.
    
    A exibição de mapa à esquerda é atualizada.
    
    ![Uma visualização de mapa com a nova paleta de cores aplicada.](/tableau/current/pt-br/pro/desktop/pt-br/Img/user_functions5.png)
15. Na divisória Colunas, clique com o botão direito do mouse no campo **Longitude** à direita e selecione Eixo duplo.
    
    ![O menu Colunas com Eixo duplo selecionado.](/tableau/current/pt-br/pro/desktop/pt-br/Img/user_functions7.png)

O mapa se parece com o seguinte:

![Uma visualização de mapa com as novas colunas aplicadas.](/tableau/current/pt-br/pro/desktop/pt-br/Img/user_functions6.png)

### Etapa 3: criar o cálculo de usuário

1. Selecione Análise > Criar campo calculado.
2. No editor de cálculo aberto, faça o seguinte:

- Nomeie o campo calculado, filtro de usuário.
- Insira a fórmula a seguir:
    
    `[Regional Manager] = USERNAME() OR ISMEMBEROF("National Managers")`
    
    Este cálculo verifica se uma pessoa está incluída no campo Region (People) ou se ela está incluída no grupo de National Managers. Se estiver, ele retorna true.
- Ao terminar, clique em OK.

O novo cálculo de usuário aparece em Dimensões no painel Dados. Assim como os outros campos, é possível usá-lo em uma ou mais visualizações.

### Etapa 4: adicionar o cálculo de usuário à divisória Filtros

1. No painel Dados, em Dimensões, arraste Filtro de usuário até a divisória Filtros.
2. Na caixa de diálogo Filtro aberta, selecione Verdadeiro e depois clique em OK.
    
    **Observação**: para que a opção Verdadeiro esteja visível, faça logon no Tableau Server ou no Tableau Cloud. No Tableau Desktop, faça logon no Tableau Server ou no Tableau Cloud para selecioná-la. Consulte [Entrar no Tableau Server ou no Tableau Cloud a partir do Tableau Desktop](https://help.tableau.com/current/pro/desktop/pt-br/sign_in_server.htm) para obter mais informações.

### Etapa 5: testar o cálculo

1. No Tableau Desktop, no canto inferior direito da área de trabalho, clique no menu suspenso Filtrar como usuário e altere o usuário para Sadie Pawthorne.
    
    O mapa é atualizado para mostrar apenas a região Oeste dos Estados Unidos porque a Sadie está atribuída a região Oeste na planilha Pessoas.
2. Selecione o menu suspenso Filtrar como usuário novamente e altere o usuário para Roxanne Rodriguez.
    
    O mapa é atualizado para mostrar apenas a região Central dos Estados Unidos porque a Roxanne está atribuída a região Central na planilha Pessoas.
3. Selecione o menu suspenso Filtrar como usuário novamente e altere o usuário para Chuck Magee.
    
    O mapa é atualizado para mostrar apenas a região Leste dos Estados Unidos porque o Chuck está atribuído a região Leste na planilha Pessoas.
4. Selecione o menu suspenso Filtrar como usuário novamente e altere o usuário para Fred Suzuki.
    
    O mapa é atualizado para mostrar apenas a região Sul dos Estados Unidos porque o Fred está atribuída a região Sul na planilha Pessoas.
5. Selecione o menu suspenso Filtrar como usuário mais uma vez e altere o usuário de volta para você mesmo(a).
    
    O mapa é atualizado e mostra todos os dados porque você faz parte do grupo de Gerentes nacionais no servidor.

Este comportamento persiste ao publicar a exibição no Tableau Server ou no Tableau Cloud. Usuários não listados no grupo de Gerentes nacionais ou na planilha Pessoas na fonte de dados Sample Superstore visualizam apenas uma visualização vazia.

## Consulte também

[Funções no Tableau](https://help.tableau.com/current/pro/desktop/pt-br/functions.htm)

[Funções do Tableau (por categoria)](https://help.tableau.com/current/pro/desktop/pt-br/functions_all_categories.htm)

[Funções do Tableau (em ordem alfabética)](https://help.tableau.com/current/pro/desktop/pt-br/functions_all_alphabetical.htm)