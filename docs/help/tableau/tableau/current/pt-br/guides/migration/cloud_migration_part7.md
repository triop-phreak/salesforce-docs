---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 0b1f27b08970c5ae7ce96856946fcf042cb28c1734b2bfeefcd31b6b353420d3
title: Lista de verificação de migração do usuário final
collection: tableau
version: current
locale: pt-br
portal_url: https://docs.salesforce.com/tableau/current/pt-br/guides/migration/cloud_migration_part7.md
canonical_url: https://help.tableau.com/current/guides/migration/pt-br/cloud_migration_part7.htm
source_site: help.tableau.com
content_type: documentation
content_hash: b958669028cdeb5951b51a8e00071fc46bd51082433b618fd28ade8a1b18606a
description: Você está no Guia de migração manual do Tableau Cloud
---
[Pular para o conteúdo principal](#main-content)

# Lista de verificação de migração do usuário final

Você está no [Guia de migração manual do Tableau Cloud.](https://help.tableau.com/current/guides/migration/pt-br/emg_intro.htm) Esse guia descreve como migrar manualmente implantações do Tableau Server com menos de 100 usuários para o Tableau Cloud.

Bem-vindo ao Tableau Cloud!

Você está aqui porque seu administrador do Tableau migrou recentemente seu ambiente do Tableau Server para o [Tableau Cloud](https://online.tableau.com/), a plataforma de análise totalmente gerenciada do Tableau.

Como parte da migração, as tarefas a seguir precisam de alguns minutos do seu tempo para garantir uma transição tranquila para o Tableau Cloud. Se você estiver usando qualquer um dos recursos abaixo no Tableau Server, eles precisarão ser recriados no Tableau Cloud. Revise esta lista para entender quais recursos precisam ser recriados e siga as etapas fornecidas para fazer isso!

Trabalhe com o administrador do Tableau para acessar o Tableau Server e o Tableau Cloud enquanto você migra esses itens.

- **Ações de URL**: você precisará atualizar as ações de URL originadas no Tableau Server para que apontem para as URLs do Tableau Cloud ou pode usar variáveis de campo atualizadas. Consulte [Ações de URL](https://help.tableau.com/current/pro/desktop/pt-br/actions_url.htm).
- **Assinaturas**: você precisará se inscrever novamente em exibições, pastas e fluxos de trabalho no site do Tableau Cloud. Consulte [Criar uma assinatura para uma exibição ou pasta de trabalho.](https://help.tableau.com/current/online/pt-br/subscribe_user.htm)
- **Exibições personalizadas**: uma exibição personalizada é uma cópia de uma exibição que tem suas seleções e filtros aplicados. Você precisará reaplicar exibições personalizadas em seu site do Tableau Cloud. Consulte [Usar exibições personalizadas.](https://help.tableau.com/current/pro/desktop/pt-br/customview.htm)
- **Segurança em nível de linha**: os nomes de usuários e grupos podem mudar em uma migração. Se você usou grupos e nomes de usuário em soluções de segurança em nível de linha nas políticas de dados, fontes de dados ou pastas de trabalho do Tableau, eles precisarão ser atualizados após uma migração.
- **Ampliações Pergunte aos dados**: você precisará reconfigurar as Ampliações Pergunte aos dados no Tableau Cloud. Consulte [Criar ampliações que concentram Pergunte aos dados a públicos específicos](https://help.tableau.com/current/pro/desktop/pt-br/ask_data_lenses.htm).
- **Favoritos**: você deve recriar seus favoritos. Você pode adicionar qualquer tipo de conteúdo aos seus favoritos, exceto fontes de dados inseridas. Consulte [Marcar favoritos](https://help.tableau.com/current/pro/desktop/pt-br/favorites.htm).
- **Coleções**: as coleções precisarão ser recriadas pelos usuários no Tableau Cloud.
- **Configurações da conta do usuário**: atualize suas configurações de e-mail e opções de interface do usuário. Consulte [Gerenciar suas configurações de conta](https://help.tableau.com/current/pro/desktop/pt-br/useracct.htm).
- **Credenciais salvas para fontes de dados**: você deve atualizar todas as fontes de dados e fluxos que incluíam anteriormente suas credenciais salvas. Consulte [Gerenciar credenciais salvas para as conexões de dados](https://help.tableau.com/current/pro/desktop/pt-br/manage_stored_credentials.htm).
- **Webhooks**: você deve recriar Webhooks no Tableau Cloud. Consulte [Webhooks do Tableau](https://help.tableau.com/current/developer/webhooks/pt-br/index.html) .
- **Inserir soluções**: se as exibições do Tableau Server estiverem inseridas em qualquer outro aplicativo, essas soluções precisarão ser atualizadas para usar as configurações do Tableau Cloud. Isso inclui, entre outros, a URL do item de conteúdo, como a página da Web interage com os itens e a autenticação para a visualização.
- **Extensões de painel**: dependendo do caso de uso, as extensões de painel podem precisar ser adaptadas ao novo ambiente do Tableau Cloud. Consulte [Extensões de painel](https://help.tableau.com/current/pro/desktop/pt-br/dashboard_extensions.htm). O administrador do Tableau pode precisar [configurar o suporte à extensão do painel em seu site na nuvem](https://help.tableau.com/current/online/pt-br/dashboard_extensions_server.htm).
- **Data Management**: se sua organização tiver recursos de Data Management (por meio do Data Management adquirido anteriormente ou da compra do Tableau Enterprise), você deverá atualizar os avisos de qualidade de dados e as descrições de campo. Consulte [Conexões virtuais e políticas de dados.](https://help.tableau.com/current/online/pt-br/dm_vconn_overview.htm)

## Fluxo de trabalho de migração

Este guia é organizado de acordo com um processo passo a passo para migrar para o Tableau Cloud:

1. [Planejamento da sua migração](https://help.tableau.com/current/guides/migration/pt-br/cloud_migration_part1.htm)
2. [Criar e configurar um site do Tableau Cloud](https://help.tableau.com/current/guides/migration/pt-br/cloud_migration_part2.htm)
3. [Migrar conexões virtuais](https://help.tableau.com/current/guides/migration/pt-br/cloud_migration_part2-5.htm)
4. [Migrar fontes de dados, pastas de trabalho e fluxos do Prep para o Tableau Cloud](https://help.tableau.com/current/guides/migration/pt-br/cloud_migration_part3.htm)
5. [Recrie agendamentos de atualização para o Tableau Cloud](https://help.tableau.com/current/guides/migration/pt-br/cloud_migration_part4.htm)
6. [Configurar permissão e acesso a conteúdo para usuários migrados](https://help.tableau.com/current/guides/migration/pt-br/cloud_migration_part5.htm)
7. [Adicionar usuários remanescentes ao Tableau Nuvem](https://help.tableau.com/current/guides/migration/pt-br/cloud_migration_part6.htm)
8. **Você está aqui**: lista de verificação de migração de usuários