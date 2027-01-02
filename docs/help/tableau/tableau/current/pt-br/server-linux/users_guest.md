---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: eb56a8dd82fdc8a91dc4e730ee39c3b16a1c695bea725883336e12ac07e177c4
title: Usuário Convidado
collection: tableau
version: current
locale: pt-br
portal_url: https://docs.salesforce.com/tableau/current/pt-br/server-linux/users_guest.md
canonical_url: https://help.tableau.com/current/server-linux/pt-br/users_guest.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 641189a7ac629b8ac5af1bca7d1603d2af9ddda578d823a525e9fa987bbd2df8
description: Enable or disable the Guest user for core-based Tableau Server licenses.
---
[Pular para o conteúdo principal](#main-content)

# Usuário Convidado

As licenças baseadas em núcleo do Tableau Server incluem uma opção de usuário Convidado. Esta opção pode ser usada para permitir que pessoas acessem as exibições do Tableau sem uma conta no servidor.

O acesso de usuário Convidado é habilitado por padrão quando o Tableau Server é instalado com uma licença baseada em núcleo.Não está disponível com licenciamento baseado no usuário.Se você não pretende usar o acesso de usuário Convidado, é recomendado que o desabilite.

O acesso de convidado permite que os usuários visualizem e interajam apenas com as exibições do Tableau e os comentários nessas exibições.O usuário convidado não pode navegar pela interface do Tableau Server e não verá comandos da interface do servidor na exibição, como nome de usuário, configurações da conta e assim por diante.Para obter mais informações sobre licenças, consulte [Gerenciar licenças](https://help.tableau.com/current/server-linux/pt-br/license_manage.htm).

**Dica:** para compartilhar exibições com usuários Convidado, forneça links de URL ou insira exibições nas páginas da Web.Para obter mais informações, [consulte Ajuda do usuário do Tableau](https://help.tableau.com/current/pro/desktop/pt-br/shareworkbooks.htm).

## Permissões do usuário convidado

Um usuário convidado pode ter os seguintes recursos:

- **Pastas de trabalho e exibições**: Visualizar, Exportar imagem, Dados de resumo, Visualizar comentários, Filtrar, Dados completos, Edição na Web, Baixar (para salvar uma cópia local)
- **Fontes de dados**: Visualizar e Baixar

Se adicionar o usuário convidado a um grupo com nível de acesso mais alto a um recurso de conteúdo, o acesso do usuário convidado não excede os recursos listados acima. Contudo, a conta de usuário convidado estará em conformidade com configurações de permissões mais restritivas.

O usuário convidado só pode acessar dados com credenciais inseridas ou onde as credenciais não são necessárias.Uma fonte de dados que solicita credenciais ao usuário não pode ser acessada pelo usuário convidado.Consulte [Acesso aos dados para fontes de dados publicadas do Tableau](https://help.tableau.com/current/server/pt-br/permissions.htm#data-access-for-published-tableau-data-sources).

## Habilitar ou desabilitar acesso de Convidado

É preciso ser um administrador de servidor para alterar as configurações da conta de Convidado no nível de servidor ou de site.

**Observação:** habilitar o usuário Convidado para um site aumenta o número de possíveis observadores simultâneos para além da lista de usuários esperada.A exibição administrativa Status > Tráfego para exibições pode ajudá-lo a medir a atividade.

1. no menu do site, clique em **Gerenciar todos os sites** e, em seguida, em Configurações \> Geral.
2. Para Acesso de convidado, selecione ou desmarque **Habilitar acesso de convidado**.
3. Clique em **Salvar**.

Isto habilita o usuário convidado em todos os sites.Em seguida, você pode acessar a mesma configuração para um site específico.Para remover o acesso de convidado para um site:

1. No menu do site, selecione um site.
2. Clique em Configurações e, na guia Geral, desmarque a caixa de seleção Habilitar acesso de convidado para este site.

Se a conta de convidado estiver habilitada em alguns ou em todos os sites e você desativá-la no nível de servidor, ela também será desativada para todos os sites.

Observação: é possível desativar o acesso do usuário convidado no nível do servidor ou do site; contudo, não é possível remover o usuário.Dessa forma, embora ninguém possa acessar dados ou exibições sem estar conectado ao servidor, o usuário convidado ainda aparece na lista de usuários de site e listas dos grupos aos quais você adicionou o usuário convidado.

## Características adicionais da conta de convidado

O usuário convidado é exclusivo das seguintes maneiras adicionais:

- Como uma única conta de usuário, ele representa todos os usuários não autenticados que acessam as exibições do Tableau.
- Quando habilitado, é membro do grupo Todos os usuários.
- É possível adicioná-la como um membro de grupos em um site.
- Não é possível editá-lo o selecioná-lo como o proprietário de um recurso de conteúdo.
- A conta não pode salvar exibições personalizadas.
- O convidado não pode ser usado em um filtro de usuário.
- Não é possível excluir a conta; no entanto, você pode desativar o acesso a ela desmarcando a caixa de seleção descrita nas etapas acima.