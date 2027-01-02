---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 2b9b40aee54c56e58cf9920403235b66c21e81952a26d3b2d3dd4d0e4c6fa1a2
title: Trabalhar com conjuntos de grupos
collection: tableau
version: current
locale: pt-br
portal_url: https://docs.salesforce.com/tableau/current/pt-br/server-linux/group_sets.md
canonical_url: https://help.tableau.com/current/server-linux/pt-br/group_sets.htm
source_site: help.tableau.com
content_type: documentation
content_hash: a45d3f67d9ffec3df383499ca7138849b1ad2f74b6ce5c6f93479e752c05755e
description: Create and use group sets to apply granular, group-dependent content permissions.
---
[Pular para o conteúdo principal](#main-content)

# Trabalhar com conjuntos de grupos

A partir do Tableau Server 2024.2, você pode criar um contêiner para seus grupos usando conjuntos de grupos. Um conjunto de grupos pode conter um ou mais grupos e ser usado para aplicar regras mais granulares para permissões de conteúdo que dependem do conjunto de grupos. Ao ativar recursos com base em um conjunto de grupos, os usuários nos grupos que pertencem ao conjunto de grupos devem ser membros de todos os grupos para que o recurso seja avaliado. Dessa forma, os conjuntos de grupos impõem a lógica AND.

**Benefícios dos conjuntos de grupo:**

- Você pode misturar e combinar grupos sincronizados com grupos locais em regras de permissão para permitir cenários de controle de acesso mais dinâmicos.
- Use a lógica AND para grupos em regras de permissão, o que pode simplificar o controle de acesso em alguns cenários

**Observações:**

- As regras de permissão definidas por grupo são avaliadas após as regras de usuário e grupo. Para obter mais informações sobre essas regras, consulte [Avaliar regras de permissão](https://help.tableau.com/current/server-linux/pt-br/permission_effective.htm#EvaluatePermRules).
- Conjuntos de grupos só podem ser criados por administradores de servidor.
- Os conjuntos de grupos não devem ser usados como um grupo de grupos.

## Ativar conjuntos de grupos

Antes que os conjuntos de grupos possam ser usados para permissões, as configurações dos conjuntos de grupos devem ser habilitadas.

1. Entre no Tableau Server como administrador de servidor.
2. Navegue até a página Configurações.
3. Na seção Conjuntos de grupos, marque a caixa de seleção Permitir conjuntos de grupos.
    
    ![](/tableau/current/pt-br/server-linux/pt-br/Img/abac_groupset_setting.png)

Depois de ativar os Conjuntos de grupos, uma página dedicada de Conjuntos de grupos é exibida no painel de navegação.

## Criar conjuntos de grupos

Para criar um conjunto de grupos, navegue até a página Conjuntos de grupos e crie um conjunto de grupos como faria com um grupo.

1. Entre no Tableau Server como administrador de servidor.
2. Navegue até a página Conjuntos de grupos e clique no botão Novos conjuntos de grupos.
3. Insisra um nome para o conjunto de grupos e clique em Criar.
    
    ![](/tableau/current/pt-br/server-linux/pt-br/Img/abac_groupset_create.png)
4. Na tabela Conjuntos de grupos, clique no nome do conjunto de grupos que você acabou de criar e clique no botão Adicionar grupos.
5. Na lista de grupos disponíveis, selecione os grupos que deseja adicionar ao conjunto de grupos e clique no botão Adicionar.
    
    ![](/tableau/current/pt-br/server-linux/pt-br/Img/abac_groupset_add_groups.png)

## Definir permissões em conjuntos de grupos

Para usar conjuntos de grupos, como administrador do site, líder de projeto ou proprietário do conteúdo, adicione ou edite as permissões do conteúdo para usar o conjunto de grupos.

Por exemplo, suponha que você seja o proprietário da pasta de trabalho “Batedores”. Para aplicar permissões com base no conjunto de grupos, faça o seguinte:

1. Vá para a pasta de trabalho e selecione Permissões no menu de ações.
2. Na caixa de diálogo Permissões, clique no botão Adicionar regra de grupo/usuário e faça o seguinte:
    1. Na caixa de texto, insira o nome do conjunto de grupo, por exemplo “Todos os empreiteiros”.
    2. Selecione os recursos desejados no modelo.
    3. Clique em Salvar.
        
        ![](/tableau/current/pt-br/server-linux/pt-br/Img/abac_groupset_permissions.png)

Quando as permissões são aplicadas usando o modelo de conjunto de grupos, você cria permissões que afetam os usuários que têm associação em _todos_ grupos no conjunto de grupos.

Por exemplo você pode restringir o acesso a diferentes exibições da pasta de trabalho com base na afiliação do grupo regional de um usuário. Suponha que você tenha usuários que são contratados, gerentes de contratados, funcionários em tempo integral e gerentes em tempo integral acessando essas visualizações de pasta de trabalho.

Grupos que têm permissões padrão para visualizar a pasta de trabalho: Todos, Norte, Sul, Leste, Oeste, Tempo Integral e Gerentes.

- Para a exibição detalhada da Região Norte:
    
    - As permissões são baseadas no conjunto de grupos: Região Norte
    - Grupos no conjunto de grupos: Tempo integral, Norte
    
    Resultado: somente funcionários em tempo integral e gerentes em tempo integral no norte podem ver os dados na exibição detalhada da região norte.
- Para a visualização detalhada de todas as regiões:
    
    - O conjunto de grupos é denominado Gerentes
    - Grupos no conjunto de grupos: Todos, Gerentes
    
    Resultado: somente gerentes de contratados e gerentes de tempo integral podem ver os dados na exibição detalhada de todas as regiões.

Para obter informações sobre permissões, consulte [Configurar projetos, grupos, conjuntos de grupos e permissões para o serviço de autoatendimento gerenciado](https://help.tableau.com/current/server-linux/pt-br/projects_data_gov.htm)