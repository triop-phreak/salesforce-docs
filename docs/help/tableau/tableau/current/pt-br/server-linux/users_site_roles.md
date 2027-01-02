---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 990b4ee53cd0e4bed3b686a4e6a1240e7e686b00e464c43b506bb7319e37e7eb
title: Definir funções dos usuários no site
collection: tableau
version: current
locale: pt-br
portal_url: https://docs.salesforce.com/tableau/current/pt-br/server-linux/users_site_roles.md
canonical_url: https://help.tableau.com/current/server-linux/pt-br/users_site_roles.htm
source_site: help.tableau.com
content_type: documentation
content_hash: ad555ec11e73b3587f82f52d75e2062ba7595eee3b3ef40888f6674c334bb141
description: Set users' site roles to determine their level of access on a site.
---
[Pular para o conteúdo principal](#main-content)

# Definir funções dos usuários no site

Ao adicionar usuários a um site no Tableau Server, independente do tipo de licença deles, é necessário designá-lo uma _função no site_. A função no site significa o nível máximo de acesso que um usuário pode ter no site. Juntamente com as permissões de conteúdo, a função no site determina quem pode publicar, interagir ou apenas exibir o conteúdo publicado, ou quem pode gerenciar os usuários e administrar o próprio site.

Procurando o Tableau Server no Windows? Consulte [Definir funções dos usuários no site](https://help.tableau.com/current/server/pt-br/users_site_roles.htm "Abre o tópico em uma nova guia do navegador").

## Como as licenças de usuário, funções de site e permissões de conteúdo funcionam juntas

A interseção de um tipo de licença do usuário, função no site e permissões de conteúdo determinam o nível de acesso que um usuário dispõe no site do Tableau.

**Observação:** a contagem do nível de licença na parte superior do cabeçalho na guia Usuários do servidor pode ser diferente da contagem no filtro Função máxima do usuário devido ao fato de alguns usuários terem funções diferentes nos sites.

1. O tipo de licença está associado ao usuário. A função que deseja atribuir ao usuário no site determina o tipo de licença que ele exige.
    
    Em um ambiente de vários sites no Tableau Server, uma licença de usuário se aplica a todos os sites que o usuário for membro.
2. A função no site também está definida no nível de usuário. Em um ambiente de vários sites, você atribui funções de site em cada um deles. Por exemplo, o mesmo usuário pode ter a função “Creator de administrador de site” em um site e a função Viewer em outro.
    
    A função de site define os recursos máximos que o usuário pode ter.
3. A disponibilidade dos recursos máximos da função no site para usuários depende do conjunto de permissões nos recursos de conteúdo (projetos, fontes de dados, pastas de trabalho).

Por exemplo, digamos que um usuário dispõe do seguinte acesso em um site:

- Licença de Creator (devido ao acesso em outro site)
- Função no site de Explorer (neste site)
- Capacidade de permissão de salvar em um projeto (neste site)

Nesse cenário, a licença permite conectar e criar novas fontes de dados no ambiente de edição na Web ou no Tableau Desktop, e uma regra de permissão permite que eles salvem em um projeto. No entanto, sua função de site os impede de salvar, portanto, suas permissões efetivas não incluem o recurso de salvamento. O usuário ou o grupo não pode publicar conteúdo no projeto.

Mesmo que um usuário tenha uma licença de Creator e uma função de site de Creator, se ele não tiver o recurso de salvar em pelo menos um projeto, ele não poderá publicar algo no site.

Para obter mais informações, consulte [Permissões](https://help.tableau.com/current/server-linux/pt-br/permissions.htm).

## Alterar a função de site de um usuário

1. Faça logon no site como administrador do servidor ou do site, ou como um usuário com um perfil de administrador com permissões suficientes, e acesse a área Usuários.
    
    Se você for um administrador de site e não visualizar a área Usuários, verifique com o administrador de servidor se ele negou os recursos de gerenciamento de usuários para os administradores de site.
2. Selecione os usuários e, em seguida, selecione Ações > Função de site.
    
    ![Uma tabela de usuários do site com um menu suspenso aberto mostra a opção para remover usuários.](/tableau/current/pt-br/server-linux/pt-br/Img/users_siterole_change.png)
3. Selecione a nova função de site e clique em Alterar função de site.
    
    ![Selecione a nova função do site.](/tableau/current/pt-br/server-linux/pt-br/Img/users_siterole_change_select_new.png)
    
    Você pode passar o ponteiro do mouse sobre o ícone de informações para exibir uma matriz, que mostra o nível máximo de recursos gerais que cada função de site permite. Para obter mais informações, vá até [Recursos gerais permitidos com cada função de site](#site-role-capabilities-summary).

## Recursos gerais permitidos com cada função de site

A tabela a seguir lista os tipos de licença, o nível mais alto de função no site permitido com cada um deles e resume os recursos máximos permitidos por cada função no site.

### O que este artigo abrange e onde encontrar o que não apresentamos aqui

- Essas informações se concentram em funções no _site_ e são mais generalizadas. Para obter uma lista de tarefas específicas comuns disponíveis de acordo com a função da _licença_, consulte a matriz na guia [Para equipes e organizações](https://www.tableau.com/pt-br/pricing/teams-orgs "Abra a página de preços do Tableau para ver o licenciamento baseado em assinatura em uma nova janela do navegador.") da página de preços do Tableau.
- Para saber mais sobre a relação entre o licenciamento baseado em núcleo e o licenciamento baseado no usuário, como as licenças são transferidas ou outros cenários de transição específicos do licenciamento, comece pelos seguintes tópicos:
    
    [Migrar do licenciamento baseado em núcleo para o licenciamento baseado em função](https://help.tableau.com/current/server-linux/pt-br/licensing_migrate_from_core.htm)
    
    [Solucionar problemas de licenciamento](https://help.tableau.com/current/server-linux/pt-br/unlicensed.htm)
    
    [Modelo de licença baseada em núcleo](https://help.tableau.com/current/server-linux/pt-br/license_product_keys.htm#Core-bas) (Conhecer os modelos de licença e chaves do produto)

### Funções de site do Tableau

<table class="simple-table" style="width: 100%;"><colgroup><col style="width:20%"><col style="width:60%"></colgroup><thead><tr><th style="background-color:#ccc;">Nome de função de site</th><th style="background-color:#ccc;">Recursos máximos que esta função no site permite</th></tr></thead><tbody><tr><th colspan="2" style="background-color:#eaeaea;"><p><strong>Funções no site que usam uma licença de <span class="mc-variable Variables.sku-creator variable">Creator</span></strong></p></th></tr><tr><td colspan="2"><p>—Os usuários com essas funções no site têm acesso aos clientes do Tableau, como Tableau Prep, <span class="mc-variable Variables.TabsProductDesktop variable">Tableau Desktop</span>, Tableau Bridge e Tableau&nbsp;Mobile.</p></td></tr><tr><td><p>Administrador de servidor</p></td><td><p>Disponível apenas no Tableau Server; não se aplica ao Tableau Cloud.</p><p>Esta função no site sempre ocupa a licença mais alta ativada no servidor entre o Creator e o Explorer. Ela permite acesso irrestrito às definições de configuração do ambiente do navegador do Tableau Server para todos os sites no servidor, a usuários e grupos, além de todos os ativos de conteúdo, como fluxos, projetos, fontes de dados (incluindo informações de conexão) e pastas de trabalho.</p><p>Conecte-se às fontes de dados publicadas ou dados externos do Tableau por meio do navegador, <span class="mc-variable Variables.TabsProductDesktop variable">Tableau Desktop</span> ou Tableau Prep; crie e publique novas fontes de dados; crie e publique pastas de trabalho.</p></td></tr><tr><td><p><span class="mc-variable Variables.siterole-siteadmin-author variable">Creator (Administrador de site)</span></p></td><td><p>Este é o nível de acesso mais elevado para o Tableau Cloud.</p><p>Acesso irrestrito ao conteúdo, conforme descrito acima, mas no nível do site. Conecte-se ao Tableau ou dados externos no navegador, <span class="mc-variable Variables.TabsProductDesktop variable">Tableau Desktop</span> ou Tableau Prep; crie novas fontes de dados; crie e publique conteúdo.</p><p>No Tableau Server, os administradores de servidor podem ou não permitir que os administradores de site gerenciem usuários e atribuam funções de site e associação ao site. Por padrão, no Tableau Server e sempre no Tableau Cloud, esses recursos são permitidos aos administradores de site.</p></td></tr><tr><td><p><span class="mc-variable Variables.siterole-author variable">Creator</span></p></td><td><p>Isso é semelhante à antiga função Publicador, mas permite novos recursos. Essa função do usuário no site oferece a não administradores o nível máximo de acesso ao <em>conteúdo</em>.</p><p>Conecte-se ao Tableau ou a dados externos no navegador, crie e publique fluxos, fontes de dados e pastas de trabalho, tenha acesso aos Dashboard Starters e use recursos de interação nas exibições publicadas. Também pode se conectar aos dados do Tableau Prep ou do <span class="mc-variable Variables.TabsProductDesktop variable">Tableau Desktop</span>, publicar (fazer upload/salvar) e baixar fluxos, pastas de trabalho e fontes de dados.</p><p>Essa função no site pode receber um perfil de administrador que concede recursos administrativos específicos sem acesso a todo o conteúdo.</p></td></tr><tr><th colspan="2" style="background-color:#eaeaea;"><p>Funções no site que usam uma licença de <span class="mc-variable Variables.sku-explorer variable">Explorer</span></p></th></tr><tr><td colspan="2"><p>—Os usuários com essas funções no site podem acessar o servidor no navegador ou no Tableau Mobile.</p></td></tr><tr><td><p>Administrador de servidor</p></td><td><p>Apenas no Tableau Server; não se aplica ao Tableau Cloud.</p><p>Se o Explorer for o tipo de licença mais alto ativado no servidor quando um novo usuário administrador de servidor for criado, a função de site do usuário será Administrador de servidor. No entanto, o usuário não terá todos os recursos de conexão e publicação que vêm apenas com a licença Creator.</p><p>Com a licença de Explorer, um administrador de servidor tem acesso irrestrito às definições de configuração do ambiente do navegador do Tableau Server para todos os sites no servidor, a usuários e grupos, além de todos os ativos de conteúdo, como projetos, fluxos, fontes de dados (incluindo informações de conexão) e pastas de trabalho.</p><p>No entanto, com a licença do Explorer, um Administrador do servidor não pode se conectar a dados externos do navegador para criar uma nova fonte de dados. Ele pode criar ou publicar pastas de trabalho e fontes de dados do <span class="mc-variable Variables.TabsProductDesktop variable">Tableau Desktop</span>. Com relação à publicação, eles têm os mesmos recursos que a função de site Explorer (pode publicar). Eles não podem publicar fluxos do Tableau Prep.</p></td></tr><tr><td><p>Explorer (Administrador de site)</p></td><td><p>Mesmo acesso ao site e à configuração de usuário que o Creator (Administrador de site), mas não pode se conectar a dados externos ou a conexões virtuais no ambiente de edição na Web.</p><p>Pode se conectar às fontes de dados do Tableau para criar novas pastas de trabalho, assim como editar e salvar pastas de trabalho existente. Não é possível editar e salvar fluxos existentes. Não é possível publicar fluxos do Tableau Prep.</p></td></tr><tr><td><p>Explorer (pode publicar)</p></td><td><p>Pode publicar pastas de trabalho da Web usando as fontes de dados existentes, navegar e interagir com exibições publicadas e usar todos os recursos de interação.</p><p>No ambiente de edição na Web, é possível editar e salvar as pastas de trabalho existentes. Não é possível salvar novas fontes de dados independentes nas conexões de dados inseridas nas pastas de trabalho e não é possível se conectar a dados externos ou conexões virtuais e criar novas fontes de dados. Pode executar fluxos se as permissões <span class="uicontrol">Executar fluxos</span> forem concedidas. Não é possível editar e salvar fluxos existentes.</p><p>Essa função no site pode receber um perfil de administrador que concede recursos administrativos específicos sem acesso a todo o conteúdo.</p></td></tr><tr><td><p>Explorer</p></td><td><p>Pode navegar e interagir com exibições publicadas. Pode assinar conteúdo, criar alertas orientados por dados, se conectar às fontes de dados publicadas do Tableau e abrir pastas de trabalho no ambiente de criação na Web para consultas de ad hoc, mas não pode salvar o trabalho. Não é possível conectar-se a uma conexão virtual Não é possível publicar ou executar fluxos do Tableau Prep, mesmo se as permissões <span class="uicontrol">Executar fluxos</span> forem concedidas. Não é possível editar e salvar fluxos existentes.</p><p>Essa função no site pode receber um perfil de administrador que concede recursos administrativos específicos sem acesso a todo o conteúdo.</p></td></tr><tr><th colspan="2" style="background-color:#eaeaea;"><p>Funções no site que usam uma licença de Viewer</p></th></tr><tr><td><p>Viewer</p></td><td><p>É possível ver as exibições publicadas criadas por outros e usar a maioria dos os recursos de interação. É possível assinar as exibições e fazer download como imagens ou dados de resumo. Não é possível conectar-se a dados; criar, editar ou publicar conteúdo; definir alertas de dados; ou receber um perfil de administrador.</p><p>Para obter uma lista de recursos específicos, consulte a coluna <strong>Viewer</strong> na matriz, na <a alt="Link opens the Tableau license pricing page in a new browser tab" href="https://www.tableau.com/pt-br/pricing/teams-orgs" target="_blank" title="O link abre a página de preços do Tableau em uma nova guia do navegador">página de preços do Tableau</a>.</p></td></tr><tr><th colspan="2" style="background-color:#eaeaea;"><p>Outras funções de site</p></th></tr><tr><td><p>Não licenciado</p></td><td><p>Usuários não licenciados não podem fazer logon no <span class="mc-variable Variables.TabsProductServer variable">Tableau Server</span> ou no <span class="mc-variable Variables.TabsProductOnline variable">Tableau Cloud</span>. Os usuários recebem a função de Não licenciado nas seguintes circunstâncias:</p><ul><li><p>você importa usuários de um arquivo CSV e seu nível de licença é definido como não licenciado.</p></li><li><p>O número de licenças disponíveis é atingindo no momento que você adiciona ou importa os usuários.</p></li><li><p>Você remove um usuário que é proprietário do conteúdo no site. O usuário continuará como proprietário do conteúdo, mas não poderá fazer nada com ele.</p></li><li><p>Uma chave do produto expirou. Consulte <a href="https://help.tableau.com/current/server-linux/pt-br/license_refresh.htm" class="xref">Atualizar data de expiração e atributos da chave do produto</a>.</p></li></ul><p></p></td></tr></tbody></table>

## Quem pode publicar conteúdo

As funções de site a seguir permitem o nível especificado de acesso de publicação.

- Administrador do servidor (apenas no Tableau Server), Creator (Administrador de site) e Creator permitem acesso completo de conexão e publicação.
    
    Isso inclui a conexão a dados e à publicação de novos fluxos, novas pastas de trabalho e novas fontes de dados do Tableau Desktop e do ambiente de edição na Web. Além disso, as funções de site permitem editar e salvar pastas de trabalho publicadas existentes, ou publicação de atualizações em fontes de dados existentes.
- O Explorer (pode publicar) e o Explorer (Administrador de site) possuem recursos de publicação limitados, conforme descrito em [Recursos gerais permitidos com cada função de site](#site-role-capabilities-summary).
- Explorer, Viewer , Somente leitura e Não licenciado não permitem publicação.

## Funções de site, importação e sincronização do Active Directory

Quando você importa usuários de um diretório externo como o Active Directory, pode especificar a função do site. Se um usuário não for ainda um membro de qualquer site no servidor, ele será adicionado ao site com a função atribuída. Ao sincronizar grupos de um diretório externo, a função de site será aplicada através da configuração Função mínima do site na página Grupos - Detalhes.

**Observação:** no contexto da sincronização de usuário e de grupo, o Tableau Server configurado com o armazenamento de identidades LDAP é equivalente ao Active Directory. Os recursos de sincronização do Active Directory no Tableau Server funcionam perfeitamente com soluções de diretório LDAP devidamente configuradas.

Se um usuário já existir no site do Tableau Server, a função de site atribuída durante o processo de importação ou sincronização será aplicada, se conceder ao usuário mais acesso ao site. A importação ou a sincronização de grupos e usuários AD pode promover a função no site de um usuário, mas não rebaixa essa função.

Se o usuário já tem a capacidade de publicar, essa capacidade será mantida.

A matriz abaixo mostra as regras aplicadas a funções de site na importação.

**Observação:** os cabeçalhos abreviados da linha **Importar função de site** indicam a função de site especificada para importação. Os cabeçalhos da coluna **Função de site atual** representam a função de site do usuário atual. Os valores da tabela representam a função de site resultante abreviada.

- Administrador de site:SA
- Creator (Administrador de site): CS
- Explorer (Administrador de site): ES
- Creator: C
- Explorer: E
- Explorer (pode publicar): EP
- Viewer: V
- Não licenciado:U

<table class="simple-table" style="width: 100%;"><colgroup><col style="width: 30%;"><col style="width: 10%;"><col style="width: 5%;"><col style="width: 5%;"><col style="width: 5%;"><col style="width: 10%;"><col style="width: 10%;"><col style="width: 10%;"></colgroup><thead><tr><th style="background-color: #ffffff;padding-left: 5px;padding-right: 5px;padding-top: 5px;padding-bottom: 5px;border-right-style: solid;border-right-width: 1px;border-right-color: #000000;border-bottom-style: solid;border-bottom-width: 1px;border-bottom-color: #000000;">&nbsp;</th><th colspan="7" style="text-align: center;background-color: #808080;padding-left: 5px;padding-right: 5px;padding-top: 5px;padding-bottom: 5px;border-bottom-style: solid;border-bottom-width: 1px;border-bottom-color: #000000;">Função de site atual</th></tr></thead><thead><tr><th style="background-color: #808080;padding-left: 5px;padding-right: 5px;padding-top: 5px;padding-bottom: 5px;border-right-style: solid;border-right-width: 1px;border-right-color: #000000;border-bottom-style: solid;border-bottom-width: 1px;border-bottom-color: #000000;">Importar a função do site</th><th style="background-color: #dcdcdc;"><p>CS</p></th><th style="background-color: #dcdcdc;"><p>C</p></th><th style="background-color: #dcdcdc;"><p>ES</p></th><th style="background-color: #dcdcdc;"><p>EP</p></th><th style="background-color: #dcdcdc;"><p>E</p></th><th style="background-color: #dcdcdc;"><p>V</p></th><th style="background-color: #dcdcdc;"><p>U</p></th></tr></thead><tbody><tr><td style="background-color: #dcdcdc;font-weight: bold;"><p>Creator (Administrador de site)</p><p>(CS)</p></td><td>CS</td><td>CS</td><td>CS</td><td>CS</td><td>CS</td><td>CS</td><td>CS</td></tr><tr><td style="background-color: #dcdcdc;font-weight: bold;"><p>Explorer (Administrador de site)</p><p>(ES)</p></td><td>CS</td><td>ES</td><td>ES</td><td>ES</td><td>ES</td><td>ES</td><td>ES</td></tr><tr><td style="background-color: #dcdcdc;font-weight: bold;"><p>Creator</p><p>(C)</p></td><td>CS</td><td>C</td><td>ES</td><td>C</td><td>C</td><td>C</td><td>C</td></tr><tr><td style="background-color: #dcdcdc;font-weight: bold;"><p>Explorer (pode publicar)</p><p>(EP)</p></td><td>CS</td><td>C</td><td>ES</td><td>EP</td><td>EP</td><td>EP</td><td>EP</td></tr><tr><td style="background-color: #dcdcdc;font-weight: bold;"><p>Explorer</p><p>(E)</p></td><td>CS</td><td>C</td><td>ES</td><td>EP</td><td>E</td><td>E</td><td>E</td></tr><tr><td style="background-color: #dcdcdc;font-weight: bold;"><p>Viewer</p><p>(V)</p></td><td>CS</td><td>C</td><td>ES</td><td>EP</td><td>E</td><td>V</td><td>V</td></tr><tr><td style="background-color: #dcdcdc;font-weight: bold;"><p>Não licenciado</p><p>(U)</p></td><td>CS</td><td>C</td><td>ES</td><td>EP</td><td>E</td><td>V</td><td>U</td></tr></tbody></table>