---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 094eaa2e45cc5abfd4b50146816d2ea5bedbd93ee5801fed8d92f7b6e7a3f525
title: Definir funções dos usuários no site
collection: tableau
version: current
locale: pt-br
portal_url: https://docs.salesforce.com/tableau/current/pt-br/online/users_site_roles.md
canonical_url: https://help.tableau.com/current/online/pt-br/users_site_roles.htm
source_site: help.tableau.com
content_type: documentation
content_hash: a9e70276aab259485b9af663c78efa508689cdb19c24b88e9661ff1e75d4a2cc
description: Set users' site roles to determine their level of access on a site.
---
[Pular para o conteúdo principal](#main-content)

# Definir funções dos usuários no site

Ao adicionar usuários a um site no Tableau Cloud, independente do tipo de licença deles, é necessário designá-lo uma _função no site_. A função no site significa o nível máximo de acesso que um usuário pode ter no site. Juntamente com as permissões de conteúdo, a função no site determina quem pode publicar, interagir ou apenas exibir o conteúdo publicado, ou quem pode gerenciar os usuários e administrar o próprio site.

## Como as licenças de usuário, funções de site e permissões de conteúdo funcionam juntas

A interseção de um tipo de licença do usuário, função no site e permissões de conteúdo determinam o nível de acesso que um usuário dispõe no site do Tableau.

1. O tipo de licença está associado ao usuário. A função que deseja atribuir ao usuário no site determina o tipo de licença que ele exige.
    
    Se um usuário é membro de vários sites do Tableau Cloud, ele deve ter uma licença para cada site a que pertence.
2. A função no site também está definida no nível de usuário. Se um usuário for membro de vários sites do Tableau Cloud, ele terá funções independentes no site. Por exemplo, o mesmo usuário pode ter a função “Creator de administrador de site” em um site e a função Viewer em outro.
    
    A função de site define os recursos máximos que o usuário pode ter.
3. A disponibilidade dos recursos máximos da função no site para usuários depende do conjunto de permissões nos recursos de conteúdo (projetos, fontes de dados, pastas de trabalho).

Por exemplo, digamos que um usuário dispõe do seguinte acesso em um site:

- Licença de Creator
- Função no site de Explorer
- Capacidade de permissão de salvar em um projeto

Nesse cenário, a licença permite conectar e criar novas fontes de dados no ambiente de edição na Web ou no Tableau Desktop, e uma regra de permissão permite que eles salvem em um projeto. No entanto, sua função de site os impede de salvar, portanto, suas permissões efetivas não incluem o recurso de salvamento. O usuário ou o grupo não pode publicar conteúdo no projeto.

Mesmo que um usuário tenha uma licença de Creator e uma função de site de Creator, se ele não tiver o recurso de salvar em pelo menos um projeto, ele não poderá publicar algo no site.

Para obter mais informações, consulte [Permissões](https://help.tableau.com/current/online/pt-br/permissions.htm).

## Alterar a função de site de um usuário

1. Entre no site como um administrador de site ou servidor e vá até a área Usuários.
2. Selecione os usuários e, em seguida, selecione Ações > Função de site.
    
    ![Uma tabela de usuários do site com um menu suspenso aberto mostra a opção para remover usuários.](/tableau/current/pt-br/online/pt-br/Img/users_siterole_change.png)
3. Selecione a nova função de site e clique em Alterar função de site.
    
    ![Selecione a nova função do site.](/tableau/current/pt-br/online/pt-br/Img/users_siterole_change_select_new.png)
    
    Você pode passar o ponteiro do mouse sobre o ícone de informações para exibir uma matriz, que mostra o nível máximo de recursos gerais que cada função de site permite. Para obter mais informações, vá até [Recursos gerais permitidos com cada função de site](#site-role-capabilities-summary).

## Recursos gerais permitidos com cada função de site

**Observação:** essas informações se concentram em funções no _site_ e são mais generalizadas. Para obter uma lista de tarefas específicas comuns disponíveis de acordo com a função da _licença_, consulte a matriz na guia [Para equipes e organizações](https://www.tableau.com/pt-br/pricing/teams-orgs "Abra a página de preços do Tableau para ver o licenciamento baseado em assinatura em uma nova janela do navegador.") da página de preços do Tableau.

### Funções de site do Tableau

<table class="simple-table" style="width: 100%;"><colgroup><col style="width:35%"><col style="width:65%"></colgroup><thead><tr><th style="background-color:#ccc;">Nome de função de site</th><th style="background-color:#ccc;">Recursos máximos que esta função no site permite</th></tr></thead><tbody><tr><td colspan="2" style="background-color: #eaeaea;"><p><strong>Funções de locatário que não usam licença</strong></p></td></tr><tr><td colspan="2">— Usuários com esta função têm acesso ao Tableau Cloud Manager.</td></tr><tr><td>Administrador de nuvem</td><td><p>Disponível somente no Tableau Cloud Manager; não atribuível em sites do Tableau Cloud.</p><p>Essa função é o mais alto nível de administração no Tableau Cloud, permitindo a criação de sites, o gerenciamento de usuários e a alocação de licenças em toda a sua organização no nível do locatário.</p><p>Os administradores de nuvem não consomem licenças e só têm acesso ao Tableau Cloud Manager. Para obter acesso ao site, os administradores de nuvem podem atribuir a si mesmos uma função de site por meio do Tableau Cloud Manager, obtendo assim acesso a qualquer site do locatário. Para saber mais, consulte <a href="https://help.tableau.com/current/online/pt-br/cloud_manager_intro.htm" class="xref">Usar o Tableau Cloud Manager</a>.</p></td></tr><tr><th colspan="2" style="background-color:#eaeaea;"><p><strong>Funções no site que usam uma licença de <span class="mc-variable Variables.sku-creator variable">Creator</span></strong></p></th></tr><tr><td colspan="2"><p>—Os usuários com essas funções no site têm acesso aos clientes do Tableau, como Tableau Prep, <span class="mc-variable Variables.TabsProductDesktop variable">Tableau Desktop</span>, Tableau Bridge e Tableau&nbsp;Mobile.</p></td></tr><tr><td><p><span class="mc-variable Variables.siterole-siteadmin-author variable">Creator (Administrador de site)</span></p></td><td><p>Este é o mais alto nível de acesso para um site do Tableau Cloud.</p><p>Acesso irrestrito ao conteúdo, conforme descrito acima, mas no nível do site. Conecte-se ao Tableau ou dados externos no navegador, <span class="mc-variable Variables.TabsProductDesktop variable">Tableau Desktop</span> ou Tableau Prep; crie novas fontes de dados; crie e publique conteúdo.</p><p>No Tableau Server, os administradores de servidor podem ou não permitir que os administradores de site gerenciem usuários e atribuam funções de site e associação ao site. Por padrão, no Tableau Server e sempre no Tableau Cloud, esses recursos são permitidos aos administradores de site.</p></td></tr><tr><td><p><span class="mc-variable Variables.siterole-author variable">Creator</span></p></td><td><p>Isso é semelhante à antiga função Publicador, mas permite novos recursos. Essa função do usuário no site oferece a não administradores o nível máximo de acesso ao <em>conteúdo</em>.</p><p>Conecte-se ao Tableau ou a dados externos no navegador, crie e publique fluxos, fontes de dados e pastas de trabalho, tenha acesso aos Dashboard Starters e use recursos de interação nas exibições publicadas. Também pode se conectar aos dados do Tableau Prep ou do <span class="mc-variable Variables.TabsProductDesktop variable">Tableau Desktop</span>, publicar (fazer upload/salvar) e baixar fluxos, pastas de trabalho e fontes de dados.</p></td></tr><tr><th colspan="2" style="background-color:#eaeaea;"><p>Funções no site que usam uma licença de <span class="mc-variable Variables.sku-explorer variable">Explorer</span></p></th></tr><tr><td colspan="2"><p>—Os usuários com essas funções no site podem acessar o servidor no navegador ou no Tableau Mobile.</p></td></tr><tr><td><p>Explorer (Administrador de site)</p></td><td><p>Mesmo acesso ao site e à configuração de usuário que o Creator (Administrador de site), mas não pode se conectar a dados externos ou a conexões virtuais no ambiente de edição na Web.</p><p>Pode se conectar às fontes de dados do Tableau para criar novas pastas de trabalho, assim como editar e salvar pastas de trabalho existente. Não é possível editar e salvar fluxos existentes. Não é possível publicar fluxos do Tableau Prep.</p></td></tr><tr><td><p>Explorer (pode publicar)</p></td><td><p>Pode publicar pastas de trabalho da Web usando as fontes de dados existentes, navegar e interagir com exibições publicadas e usar todos os recursos de interação.</p><p>No ambiente de edição na Web, é possível editar e salvar as pastas de trabalho existentes. Pode executar fluxos do Tableau Prep se as permissões <span class="uicontrol">Executar fluxos</span> forem concedidas. Não é possível salvar novas fontes de dados independentes nas conexões de dados inseridas nas pastas de trabalho e não é possível se conectar a dados externos ou conexões virtuais e criar novas fontes de dados. Não é possível editar e salvar fluxos existentes. Não é possível publicar fluxos do Tableau Prep.</p></td></tr><tr><td><p>Explorer</p></td><td><p>Pode navegar e interagir com exibições publicadas. Pode assinar conteúdo, criar alertas orientados por dados, se conectar às fontes de dados publicadas do Tableau e abrir pastas de trabalho no ambiente de criação na Web para consultas de ad hoc, mas não pode salvar o trabalho. Não é possível conectar-se a uma conexão virtual Não é possível editar e salvar fluxos existentes. Não é possível publicar ou executar fluxos do Tableau Prep.</p></td></tr><tr><th colspan="2" style="background-color:#eaeaea;"><p><a name="viewer"></a>Funções no site que usam uma licença de Viewer</p></th></tr><tr><td><p>Viewer</p></td><td><p>É possível ver as exibições publicadas criadas por outros e usar a maioria dos os recursos de interação. É possível assinar as exibições e fazer download como imagens ou dados de resumo. Não é possível conectar-se a dados, criar, editar ou publicar conteúdo ou definir alertas de dados.</p><p>Para obter uma lista de recursos específicos, consulte a coluna <strong>Viewer</strong> na matriz, na <a alt="Link opens the Tableau license pricing page in a new browser tab" href="https://www.tableau.com/pt-br/pricing/teams-orgs" target="_blank" title="O link abre a página de preços do Tableau em uma nova guia do navegador">página de preços do Tableau</a>.</p><p><strong>Observação:</strong>&nbsp;embora a função Viewer já existisse em versões anteriores, a nova função de site Viewer possui recursos adicionais.</p></td></tr><tr><th colspan="2" style="background-color:#eaeaea;"><p>Outras funções de site</p></th></tr><tr><td><p>Não licenciado</p></td><td><p>Usuários não licenciados não podem fazer logon no Tableau Server ou Tableau Cloud. Os usuários recebem a função de Não licenciado nas seguintes circunstâncias:</p><ul><li><p>você importa usuários de um arquivo CSV e seu nível de licença é definido como não licenciado.</p></li><li><p>O número de licenças disponíveis é atingindo no momento que você adiciona ou importa os usuários.</p></li><li><p>Você remove um usuário que é proprietário do conteúdo no site. O usuário continuará como proprietário do conteúdo, mas não poderá fazer nada com ele.</p></li></ul><p></p></td></tr></tbody></table>

## Quem pode publicar conteúdo

As funções de site a seguir permitem o nível especificado de acesso de publicação.

- Creador do administrador de site; e Creator têm acesso total de conexão e publicação.
    
    Isso inclui a conexão a dados e à publicação de novos fluxos, novas pastas de trabalho e novas fontes de dados do Tableau Desktop e do ambiente de edição na Web. Além disso, as funções de site permitem editar e salvar pastas de trabalho publicadas existentes, ou publicação de atualizações em fontes de dados existentes.
- O Explorer (pode publicar) e o Explorer (Administrador de site) possuem recursos de publicação limitados, conforme descrito em [Recursos gerais permitidos com cada função de site](#site-role-capabilities-summary).
- Explorer, Viewer , Somente leitura e Não licenciado não permitem publicação.