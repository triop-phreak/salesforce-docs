---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 51681c9872ee2b9007527a4c31d78b8cfcbd6801de2f18d4b7a176f05510ce0a
title: Lixeira
collection: tableau
version: current
locale: pt-br
portal_url: https://docs.salesforce.com/tableau/current/pt-br/server-linux/recycle_bin.md
canonical_url: https://help.tableau.com/current/server-linux/pt-br/recycle_bin.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 0a920d77609c1839b71d4b39e62335f75af52413463931e9142a71cfb5595c4a
description: Restore previously deleted content from the Recycle Bin on your Tableau site.
products:
  - Tableau Cloud
  - Tableau Server
---
[Pular para o conteúdo principal](#main-content)

# Lixeira

A Lixeira permite que Administradores do site, Administradores do servidor e autores com as funções de site Explorer (pode publicar) ou Creator restaurem projetos, pastas de trabalho, fontes de dados e fluxos excluídos anteriormente.

Você pode acessar a Lixeira na página inicial do seu site do Tableau. Expanda o painel lateral e selecione Lixeira. Se você não vir a Lixeira, o recurso deve ser ativado pelo seu administrador.

## Que conteúdo é armazenado na Lixeira?

Quando a Lixeira estiver ativada, os seguintes tipos de conteúdo serão movidos temporariamente para a Lixeira após a exclusão:

- Pastas de trabalho (incluindo histórico de revisão, visualizações, credenciais incorporadas, fontes de dados incorporadas e extrações)
- Fontes de dados (incluindo extratos e credenciais incorporadas)
- Projetos (incluindo pastas de trabalho e fontes de dados)
- Fluxos do Tableau Prep (observação: rascunhos de fluxo do Tableau Prep ainda são excluídos permanentemente e não irão para a Lixeira)

No entanto, quando você exclui e restaura pastas de trabalho, fontes de dados e projetos, alguns elementos do conteúdo original serão perdidos, incluindo:

- Exibições personalizadas
- Assinaturas
- Alertas orientados por dados
- Permissões
- Estatísticas agregadas sobre o item excluído (contadores de visualização e uso)
- Marcas
- Informações favoritas (se o item foi favorito)
- Comentários
- Agendas de fluxo
- Agendas de atualização da extração

> [!TIP]
> 
> **Dica**: se você não vir algo que espera que esteja na Lixeira, verifique se o arquivo está correto. Tipo de conteúdo é selecionado.

### Conteúdo: notas e melhores práticas

- Quando excluídos, os tipos de conteúdo suportados mantêm seus nomes originais. A ação Restaurar falhará se o projeto restaurado já tiver um item com o mesmo nome. Para resolver esse problema, restaure em um projeto diferente, renomeie o conteúdo recém-restaurado e mova o conteúdo para o local desejado.
- Pastas de trabalho e fontes de dados armazenadas na Lixeira ainda ocupam espaço em um site. Se uma pasta de trabalho ou fonte de dados usar uma extração, esse tamanho de extração ainda será contabilizado na cota do site.
- Quando excluídos, os tipos de conteúdo suportados não alteram seu proprietário. Usuários que originalmente tinham conteúdo ainda são considerados proprietários.
- Na restauração, os itens restaurados assumirão as permissões padrão definidas para o contêiner restaurado. Ao restaurar conteúdo crítico, o usuário operacional deve verificar se as permissões estão definidas conforme necessário. A operação Restaurar não restaurará as permissões de conteúdo originais.
- Os usuários podem ver o conteúdo que excluíram na Lixeira, mesmo que não sejam administradores ou não sejam proprietários do conteúdo.

### Projetos: notas e melhores práticas

Os projetos podem conter uma variedade de conteúdo ou projetos aninhados. Observe o seguinte sobre projetos quando a Lixeira está ativada.

**Observação**: a Lixeira respeita a hierarquia para projetos aninhados na ação de exclusão original e ao restaurar o conteúdo. Por exemplo, você pode excluir uma ramificação inteira do projeto raiz para enviar a raiz e todos os projetos aninhados para a Lixeira, e pode restaurar uma ramificação inteira do projeto da Lixeira se restaurar o projeto raiz (e todos os projetos aninhados ainda estiverem na Lixeira). Entretanto, a hierarquia não é respeitada quando você exclui conteúdo da Lixeira. Para excluir todos os projetos de uma ramificação do projeto original da Lixeira, você precisará excluir cada projeto individualmente.

**Projeto de exemplo**: o Projeto A inclui 2 pastas de trabalho (A e B), uma fonte de dados e um fluxo.

- Quando um projeto é inicialmente excluído e enviado para a Lixeira, todo o conteúdo desse projeto que é compatível com a Lixeira é armazenado individualmente. Para o Projeto A, você verá um projeto, a Pasta de Trabalho A, a Pasta de Trabalho B e uma fonte de dados na Lixeira. Outros tipos de conteúdo, como fluxos, são excluídos imediatamente e não podem ser recuperados.
- Todo o conteúdo compatível de um projeto pode ser restaurado ou excluído individualmente. Por exemplo, você pode excluir permanentemente a Pasta de Trabalho A do Projeto A, deixando apenas um projeto, a Pasta de Trabalho B, e a fonte de dados na Lixeira.
- Se você restaurar um projeto, todo o conteúdo compatível que ainda estiver armazenado na Lixeira no momento também será restaurado. Para o Projeto A, se você já tiver excluído a Pasta de Trabalho A e depois restaurado o Projeto A, o projeto será restaurado apenas com a Pasta de Trabalho B e uma fonte de dados.
- Se você excluir um projeto da Lixeira, somente o projeto será excluído. Por exemplo, se você excluir o Projeto A da Lixeira, a Pasta de Trabalho B e a fonte de dados permanecerão na Lixeira até serem excluídas individualmente, restauradas ou até que o tempo de armazenamento expire.

**Projeto de exemplo**: o Projeto A inclui as Pastas de Trabalho A, a Pasta de Trabalho B, uma fonte de dados e um Projeto B aninhado que inclui a Pasta de Trabalho C.

- Se um projeto excluído contiver projetos aninhados, todos os projetos aninhados que ainda estiverem armazenados na Lixeira no momento serão restaurados se o projeto de nível superior for restaurado. Por exemplo, restaurar o Projeto raiz A restaura o Projeto A de nível superior, a Pasta de Trabalho B, uma fonte de dados, o Projeto B e a Pasta de Trabalho C para o local de restauração selecionado.
- Projetos aninhados na Lixeira podem ser restaurados independentemente do projeto de nível superior. Se um projeto aninhado for restaurado de forma independente e, posteriormente, o projeto de nível superior for restaurado, o projeto de nível superior será restaurado sem nenhum conteúdo do projeto aninhado. Por exemplo, se você restaurar o Projeto B de forma independente e depois restaurar o Projeto A, o Projeto A será restaurado com o projeto de nível superior, a Pasta de Trabalho B e a fonte de dados. O Projeto B restaurado não estará mais aninhado dentro do Projeto A.

**Projeto de exemplo**: o Projeto 1 (P1) é um ramo de projeto que inclui 4 projetos aninhados (P2-P3-P4-P5).

**Cenário**: inicialmente, você exclui P1 e envia o ramo inteiro (a raiz P1 e os aninhados P2-P3-P4-P5) para a Lixeira.

- Na Lixeira, você pode excluir qualquer projeto individual da hierarquia original (P1-P2-P3-P4-P5).
- Excluir projetos aninhados da Lixeira interromperá a hierarquia do projeto original.
    
    - Se você excluir P3, P1, P2, P4 e P5 permanecerão na Lixeira, porém P4 não estará mais conectado a P2. O ramo original do projeto único agora está dividido em dois ramos: P1-P2 e P4-P5.
    - Com P3 excluído, se você restaurar P1, a ação Restaurar também restaurará P2, mas deixará P4 e P5 na Lixeira.
    - Com P3 excluído, se você restaurar P4, a ação Restaurar também restaurará P5, pois P4 agora é considerado a raiz de P5.
    - Você pode restaurar qualquer um dos projetos originalmente aninhados individualmente.
- Você não pode remover uma hierarquia de projeto inteira da Lixeira. Você deve excluir cada projeto individualmente.

## Restaurar conteúdo da Lixeira

Você pode restaurar o conteúdo da Lixeira para um projeto dentro do período de armazenamento configurado pelo administrador.

1. Na página inicial, expanda o painel lateral e selecione Lixeira.
2. Para Tipo de conteúdo, selecione Pastas de trabalho, Projetos, Fontes de dados ou Fluxos.
3. Selecione o menu Mais ações para o conteúdo que você deseja restaurar e, em seguida, selecione Restaurar.
4. Selecione um projeto como local de restauração.
5. Selecione Restaurar.

## Excluir conteúdo da Lixeira

Você pode excluir permanentemente o conteúdo da Lixeira antes do final do período de armazenamento configurado pelo administrador. _Essa ação não pode ser desfeita._

1. Na página inicial, expanda o painel lateral e selecione Lixeira.
2. Para Tipo de conteúdo, selecione Pastas de trabalho, Projetos, Fontes de dados ou Fluxos.
3. Selecione o menu Mais ações para o conteúdo que você deseja excluir permanentemente e, em seguida, selecione Excluir.
4. Selecione Excluir.

## Habilitar a Lixeira

Os administradores do site ou do servidor podem habilitar a Lixeira para um site do Tableau nas configurações do site. Para obter detalhes, consulte a [Referência de configurações do site](https://help.tableau.com/current/server-linux/pt-br/sites_add.htm).

1. Em ambientes de vários sites, selecione o site e acesse Configurações.
2. Na guia Geral, role a página até a seção Lixeira.
3. Selecione a caixa de seleção para Permitir Lixeira para este site.
4. Selecione o número de dias que o conteúdo será armazenado na Lixeira. Você pode escolher 1, 7 ou 30 dias.
    
    > [!IMPORTANT]
    > 
    > **Importante**: o conteúdo é excluído permanentemente após o número de dias selecionado.
5. Selecione Salvar.

## Desativar a Lixeira

> [!WARNING]
> 
> **Aviso**: se um administrador desabilitar a Lixeira, qualquer conteúdo armazenado nela será excluído permanentemente.

Os administradores do site ou do servidor podem desabilitar a Lixeira para um site do Tableau nas configurações do site. Para obter detalhes, consulte a [Referência de configurações do site](https://help.tableau.com/current/server-linux/pt-br/sites_add.htm).

1. Em ambientes de vários sites, selecione o site e acesse Configurações.
2. Na guia Geral, role a página até a seção Lixeira.
3. Desmarque a caixa de seleção para Permitir Lixeira para este site.
4. Selecione Salvar.

## Entre em contato com seu administrador

A Lixeira só pode ser ativada e configurada por um administrador do site ou do servidor do Tableau. Para ver as informações de contato do seu administrador, na página inicial, selecione o ícone Mostrar menu de ajuda e, em seguida, selecione Entre em contato com o administrador do Tableau.