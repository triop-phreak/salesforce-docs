---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 64a787eeb39bb7592233af5abe7adc0fe6792a2a910e829f784e759f9cb295d8
title: Gerenciar visibilidade do usuário
collection: tableau
version: current
locale: pt-br
portal_url: https://docs.salesforce.com/tableau/current/pt-br/server-linux/user_visibility.md
canonical_url: https://help.tableau.com/current/server-linux/pt-br/user_visibility.htm
source_site: help.tableau.com
content_type: documentation
content_hash: c71793492a8317968f18f3667be08bf3be5b1481758bbd423645b4df163d7145
description: Hide user and group names for users with Viewer and Explorer site roles on Tableau Cloud and Tableau Server.
---
[Pular para o conteúdo principal](#main-content)

# Gerenciar Visibilidade do usuário do site

Por padrão, todos os usuários do site poderão ver aliases, propriedade de projeto e comentários de outros usuários quando as permissões permitirem. A configuração Visibilidade do usuário permite que os administradores gerenciem se os usuários com funções de site Viewer e Explorer vêem outros usuários e grupos no site, o que pode ser importante para sites usados por vários clientes. Para saber mais sobre as funções que os usuários exercem no site, consulte [Definir funções dos usuários no site](https://help.tableau.com/current/server-linux/pt-br/users_site_roles.htm).

## Limitar a visibilidade do usuário

Definir a Visibilidade do usuário como **Limitada** afeta determinadas ferramentas de colaboração e oculta as informações do usuário no Tableau Cloud e no Tableau Server. A Visibilidade do usuário limitada desativa o recurso para Viewers e Explorers (exceto Explorers (Administradores de site) ou remove as informações do usuário de outras áreas. Observe que Creators e administradores ainda verão as informações do usuário, quando a Visibilidade do usuário for definida como Limitada.

Para limitar a visibilidade do usuário para Explorers e Viewers (exceto Explorers (Administradores de site)):

- Navegue até a página Configurações do site
- Selecione Limitado na configuração Visibilidade do usuário

Veja a seguir uma lista de áreas de site afetadas quando a Visibilidade do usuário é definida como Limitada. A menos que o recurso esteja desativado para todos os usuários, somente Explorers ou Viewers não administradores serão afetados.

<table style="width: 100%;" class="table--plain"><colgroup><col><col></colgroup><tbody><tr><td style="font-weight: bold;">Área</td><td style="font-weight: bold;">Impacto</td></tr><tr><td>Pesquisa</td><td>Informações do usuário não exibidas</td></tr><tr><td>Proprietários do conteúdo</td><td>Informações do usuário não exibidas (Explorers e Viewers não podem se ver, mas podem ver conteúdo deles em Meu conteúdo)</td></tr><tr><td>Imagens do perfil</td><td>Informações do usuário não exibidas</td></tr><tr><td>Assinaturas</td><td><p>Informações do usuário não exibidas</p><p>&nbsp;</p></td></tr><tr><td>Recomendações</td><td>Usuários semelhantes não exibidos (todos os usuários)</td></tr><tr><td>Adicionar/editar tags</td><td>Explorers e Viewers podem ver as tags, mas não podem excluí-las ou modificá-las</td></tr><tr><td>"Quem viu esta exibição?"</td><td>Desabilitado</td></tr><tr><td>Análise de uso do Pergunte aos dados</td><td>Desabilitado</td></tr><tr><td>Caixas de diálogo de permissões</td><td>Desabilitado</td></tr><tr><td>Compartilhamento nomeado</td><td>Desabilitada (todos os usuários)</td></tr><tr><td>Alertas</td><td><p>Desabilitada (todos os usuários)</p><p>Os alertas existentes pausados</p></td></tr><tr><td>Comentários</td><td>Desabilitada (todos os usuários)</td></tr><tr><td>Exibições publicas personalizadas</td><td><p>Desabilitada (todos os usuários)</p><p>As exibições personalizadas públicas existentes aparecem como privadas</p></td></tr><tr><td>Solicitar acesso</td><td>Desabilitada (todos os usuários)</td></tr><tr><td><span class="mc-variable Variables.TabsProductDesktop variable">Tableau Desktop</span></td><td><p>Publicação de pastas de trabalho desativada no Desktop</p><p>Informações do usuário não exibidas nos filtros do usuário</p></td></tr><tr><td>Tableau Pulse</td><td>O botão para ver e gerenciar seguidores não aparece nas métricas</td></tr><tr><td>O Tableau Catalog (com <span class="mc-variable Variables.DM_sku variable">Data Management</span>)</td><td><p>Informações do usuário não exibidas</p></td></tr></tbody></table>

Quando a Visibilidade do usuário está definida como Limitada, as chamadas da API REST do Tableau Server e da API de metadados se comportam conforme descrito na tabela acima. Ainda é possível fazer chamadas de API que fazem referência a uma ID de usuário conhecida.

Os usuários de um site podem interagir com as exibições e modificá-las, como a aplicação de filtros. Se esse usuário compartilhar a exibição modificada com outras pessoas ou se o usuário criar algo a partir dessa exibição modificada (como uma métrica ou uma exibição personalizada privada), o nome desse usuário será exibido na URL. Assegure que a URL dessa exibição modificada seja distribuída apenas para usuários que podem ver o nome dessa pessoa.

**Observação**: se um usuário é membro de vários sites, inserir um e-mail na página de logon do Tableau Cloud retornará os nomes de todos os sites de que o usuário é membro.

### Práticas recomendadas para limitar a visibilidade do usuário

Os administradores também podem verificar se as informações de usuário e grupo não estão visíveis das seguintes formas:

- Configure as permissões para fornecer somente conteúdo às partes apropriadas. Para obter mais informações, consulte [Permissões](https://help.tableau.com/current/server-linux/pt-br/permissions.htm).
    - A Visibilidade do usuário limitada oculta as informações de identificação do usuário na pesquisa, mas pode retornar o conteúdo que o usuário publicou, incluindo ao pesquisar pelo nome do proprietário, se a pessoa que está pesquisando tiver permissão de exibição para esse conteúdo.
    - Um usuário que publica uma pasta de trabalho com um título duplicado no mesmo projeto pode ver um aviso de que já existe uma pasta de trabalho com esse título.
- Aplique a segurança em nível de linha quando necessário.
- Verifique se os metadados nos painéis não contêm informações do usuário.
- Verifique se os cálculos acessíveis aos usuários não contêm metadados do usuário (por exemplo, filtros de usuário).

## Restaurar a visibilidade do usuário completa

Quando os administradores definem a Visibilidade do usuário novamente como Completa, os recursos desativados para todos os usuários por Visibilidade do usuário limitada (como comentários e alertas) permanecem desligados. Os administradores podem reativar esses recursos na página Configurações do site.

Todas as configurações de recursos anteriores não são retidas quando a Visibilidade do usuário está definida como Completa e os recursos afetados não são ativados automaticamente.