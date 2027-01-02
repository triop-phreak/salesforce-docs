---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: ce68266853c30f6016cc08a5675f8be2fe6f91e29040d7bbb1a1e58e25ea1d3d
title: "Etapa 2: configurar o Data Cloud e habilitar o Tableau Next"
collection: tableau
version: current
locale: pt-br
portal_url: https://docs.salesforce.com/tableau/current/pt-br/tableau-next/tableau_next_setup_guide_configure_data_cloud.md
canonical_url: https://help.tableau.com/current/tableau-next/pt-br/tableau_next_setup_guide_configure_data_cloud.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 7c7472522da96111cc3b49d9e462f20c56e56048269fd9cfe84a778935539aa1
description: "Step 2 of Tableau Next setup: configure Data 360 and enable Tableau Next."
products:
  - Tableau Next
---
[Pular para o conteúdo principal](#main-content)

# Etapa 2: configurar o Data Cloud e habilitar o Tableau Next

> [!WARNING]
> 
> A partir de 14 de outubro de 2025, o Data Cloud foi renomeado como Data 360. Durante essa transição, você pode ver referências a Data Cloud em nosso aplicativo e documentação. Embora o nome seja novo, a funcionalidade e o conteúdo permanecem inalterados.

**Quem faz essa etapa?** O administrador do Salesforce ou os usuários com conjuntos de permissões de administrador do Tableau Next.

**Sobre esta etapa:** o Tableau Next usa o Data 360 para hospedar e gerenciar todos os seus dados. Depois de habilitados e configurados, o Data 360 e o Tableau Next precisam que seus conjuntos de permissões sejam fornecidos aos usuários.

**Observação:** esta etapa configura apenas o Data 360, não adiciona dados. Os dados são necessários para usar o Tableau Next e serão adicionados posteriormente neste guia.

## Habilitar o Tableau Next na configuração do Salesforce

**Por quê:** esta etapa ativa o Tableau Next, que é necessário antes que você possa adicionar permissões, recursos e dados do Tableau Next.

Como fazer

1. Na caixa Busca rápida em Configuração, digite `Tableau Next` e selecione Configuração do Tableau Next.
2. Ative Tableau Next.
3. Do Tableau Next, escolha Administração no canto inferior esquerdo.
4. Clique em Configurações.
5. Ative o alternador de Conectores beta.

Caso o Tableau Next já esteja habilitado, é possível que alguém na sua organização já tenha configurado o desempenho de marketing para o Marketing Cloud.

## Atribuir conjuntos de permissões do Data 360 e do Tableau Next aos usuários

**Por quê:** os usuários precisam das permissões do Data 360 e Tableau Next para acessar os dados no Tableau Next. Os diferentes conjuntos de permissões do Tableau Next mapeiam para um conjunto necessário de permissões do Data 360 e controlam o que os usuários podem fazer no Tableau Next e Data 360. Nesta etapa, você atribuirá aos usuários os conjuntos de permissões do Tableau Next e Data 360.

Para obter informações sobre as licenças necessárias para esses conjuntos de permissões, consulte [Conjuntos de permissões e licenças do Tableau Next](https://help.salesforce.com/s/articleView?id=analytics.tua_admin_permsets_licenses.htm&type=5).

<table style="width: 100%;border-top-left-radius: ;border-top-right-radius: ;border-bottom-right-radius: ;border-bottom-left-radius: ;" class="simple-table"><colgroup><col><col><col></colgroup><tbody><tr><td style="font-weight: bold;">Conjunto de permissões do <span class="mc-variable Variables.TableauNext variable">Tableau Next</span></td><td style="font-weight: bold;">Descrição do conjunto de permissões do <span class="mc-variable Variables.TableauNext variable">Tableau Next</span></td><td style="font-weight: bold;">Requisito do conjunto de permissões do Data 360</td></tr><tr><td>Administrador ilimitado do Tableau</td><td>Permite acesso à configuração do <span class="mc-variable Variables.TableauNext variable">Tableau Next</span> e edição do acesso a recursos do <span class="mc-variable Variables.TableauNext variable">Tableau Next</span> no ambiente de produção. O acesso inclui cargas de trabalho ilimitadas de informações analíticas e de análises de agentes.</td><td>Arquiteto do Data Cloud</td></tr><tr><td>Analista de plataforma ilimitado do Tableau Next</td><td>Permite acesso de edição a recursos do <span class="mc-variable Variables.TableauNext variable">Tableau Next</span> em organizações de produção. O acesso inclui cargas de trabalho ilimitadas de informações analíticas e de análises de agentes.</td><td>Arquiteto do Data Cloud</td></tr><tr><td>Analista de autoatendimento ilimitado do Tableau Next</td><td>Permite acesso de edição a recursos do <span class="mc-variable Variables.TableauNext variable">Tableau Next</span> em organizações pessoais e acesso somente para exibição na organização de produção. O acesso inclui cargas de trabalho ilimitadas de informações analíticas e de análises de agentes.</td><td>Usuário do Data Cloud</td></tr><tr><td>Consumidor de autoatendimento ilimitado do Tableau Next</td><td>Permite acesso somente leitura a recursos do <span class="mc-variable Variables.TableauNext variable">Tableau Next</span>. O acesso inclui cargas de trabalho ilimitadas de informações analíticas e de análises de agentes.</td><td>Usuário do Data Cloud</td></tr><tr><td><span class="mc-variable Variables.TableauNext variable">Tableau Next</span> Consumer (ilimitado)</td><td>O usuário pode visualizar painéis, pastas de trabalho e métricas do <span class="mc-variable Variables.TableauNext variable">Tableau Next</span>. O acesso inclui cargas de trabalho ilimitadas de informações analíticas e de análises de agentes.</td><td>Usuário do Data Cloud</td></tr><tr><td><span class="mc-variable Variables.TableauNext variable">Tableau Next</span> Admin</td><td>O usuário pode configurar o <span class="mc-variable Variables.TableauNext variable">Tableau Next</span> e atribuir permissões aos usuários, e tem acesso de edição a recursos do <span class="mc-variable Variables.TableauNext variable">Tableau Next</span> no ambiente de produção.</td><td>Arquiteto do Data Cloud</td></tr><tr><td><span class="mc-variable Variables.TableauNext variable">Tableau Next</span> Platform Analyst</td><td>O usuário tem acesso de edição aos recursos do <span class="mc-variable Variables.TableauNext variable">Tableau Next</span> no ambiente de produção.</td><td>Arquiteto do Data Cloud</td></tr><tr><td><span class="mc-variable Variables.TableauNext variable">Tableau Next</span> Self-Service Analyst</td><td>O usuário pode visualizar painéis, pastas de trabalho e métricas do <span class="mc-variable Variables.TableauNext variable">Tableau Next</span>.</td><td>Usuário do Data Cloud</td></tr><tr><td><span class="mc-variable Variables.TableauNext variable">Tableau Next</span> Consumer</td><td>O usuário pode visualizar painéis, pastas de trabalho e métricas do <span class="mc-variable Variables.TableauNext variable">Tableau Next</span>.</td><td>Usuário do Data Cloud</td></tr><tr><td><span class="mc-variable Variables.TableauNext variable">Tableau Next</span> Limited Consumer</td><td>O usuário tem acesso somente leitura a aplicativos Inteligentes do <span class="mc-variable Variables.TableauNext variable">Tableau Next</span>.</td><td>Usuário do Data Cloud</td></tr><tr><td><span class="mc-variable Variables.TableauNext variable">Tableau Next</span> Included App</td><td>. O usuário pode visualizar análises predefinidas do <span class="mc-variable Variables.TableauNext variable">Tableau Next</span>.</td><td>Usuário do Data Cloud</td></tr></tbody></table>

Como fazer

Antes de atribuir permissões, faça uma lista de usuários e use a tabela acima para mapear o conjunto de permissões do Tableau Next e o conjunto de permissões do Data Cloud correspondente que cada usuário precisa.

1. Em Configuração, na caixa Busca rápida, digite `Users` e selecione Usuários.
2. Selecione um usuário e clique em Atribuições do conjunto de permissões.
3. Clique em Editar atribuições.
4. Selecione um conjunto de permissões do Tableau Next para esse usuário na tabela acima.
5. Selecione o conjunto de permissões do Arquiteto do Data Cloud e clique em Adicionar.
6. Selecione o conjunto de permissões Tableau Next Admin ou Tableau Next Unmetered Admin e clique em Adicionar.
7. Salve seu trabalho.

Repita essa etapa para cada usuário da sua lista.

### Adicionar usuários por conjunto de permissões

Se você precisar atribuir permissões a um grande número de usuários, poderá adicionar vários usuários a um conjunto de permissões de uma só vez. Para fazer isso, você precisa agrupar os usuários pelos conjuntos de permissões que eles precisam no Tableau Next e no Data 360, em seguida, adicionar esses usuários aos conjuntos de permissões Tableau Next Platform Analyst e Data Cloud Architect.

1. Em Configuração, na caixa Busca rápida, digite `Permission` e selecione Conjuntos de permissões.
2. Selecione o conjunto de permissões do Tableau Next apropriado.
3. Clique em Gerenciar atribuições.
4. Clique em Adicionar atribuições.
5. Selecione um ou mais usuários marcando a caixa ao lado de seus nomes.
6. Clique em Atribuir.
7. Execute essas etapas novamente para os mesmos usuários, selecionando o conjunto de permissões do Data Cloud apropriado.

## Concluído!

Parabéns! Agora você tem o Data Cloud e o Tableau Next na sua organização do Salesforce e usuários com permissões do Data Cloud e do Tableau Next. Você adicionará dados ao Data Cloud em uma etapa posterior. Continue para a próxima etapa para configurar os recursos que fazem o Tableau Next se destacar.

_Continue com a_ [Etapa 3: habilitar a IA generativa](https://help.tableau.com/current/tableau-next/pt-br/tableau_next_setup_guide_enable_gen_ai.htm)

## Recursos

- [Conjuntos de permissões do Data Cloud](https://help.salesforce.com/s/articleView?id=data.c360_a_userpermissions.htm&type=5)
- [Configuração da fonte de dados no Data 360](https://help.salesforce.com/s/articleView?id=data.c360_a_connection_tasks.htm&type=5)
- [Conjuntos de permissões e licenças do Tableau Next](https://help.salesforce.com/s/articleView?id=analytics.tua_admin_permsets_licenses.htm) e [Atribuir a um usuário um conjunto de permissões do Tableau Next](https://help.salesforce.com/s/articleView?id=analytics.tua_admin_assign_tableau_permset_to_users.htm&type=5)
- Vídeo: [Configuração do Tableau Next Admin](https://salesforce.vidyard.com/watch/2uKhbtkYpmmxQ67zkZhGjV)