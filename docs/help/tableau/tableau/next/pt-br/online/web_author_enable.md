---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 3ec096bf920de2e4d009be58fc47cc4d75b0f40c8d426bf3a78e76f953ffeea6
title: Definir acesso de criação na Web de um site
collection: tableau
version: next
locale: pt-br
portal_url: https://docs.salesforce.com/tableau/next/pt-br/online/web_author_enable.md
canonical_url: https://help.tableau.com/v0.0/online/pt-br/web_author_enable.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 02f9df77a9f57f9675af986a7b7a7cc00f13d4b4dbeb6f6b0f027f2e42930163
description: Set a site's web authoring access and functionality on Tableau Server.
products:
  - Tableau Cloud
  - Tableau Server
---
[Pular para o conteúdo principal](#main-content)

# Definir acesso de criação na Web ou funções de um site

Os administradores do Tableau Server podem especificar no site se os usuários têm ou não permissão para editar as exibições publicadas no ambiente da Web e configurar outra funcionalidade de criação na Web.

Por padrão, a funcionalidade de criação na Web está habilitada para todos os sites, Usuários com o recurso Edição na Web podem criar e editar pastas de trabalho diretamente no servidor. Desative essa funcionalidade caso deseje que os usuários visualizem e interajam com as pastas de trabalho publicadas sem causar alterações nas informações principais.

As etapas abaixo descrevem como configurar a criação na Web e outra funcionalidade associada para todo um site: Para um controle mais granular sobre quais usuários podem usar a edição na Web, use projetos, grupos e permissões. Consulte [Definir acesso de Edição na Web, Salvar e Baixar conteúdo](https://help.tableau.com/current/server/pt-br/web_author_who.htm).

Para obter informações sobre como ativar a Criação para fluxos na Web, consulte [Criar e interagir com fluxos na Web](https://help.tableau.com/current/server/pt-br/web_author_flows.htm) .

## Ativar ou desativar a criação na Web para um site

**Observação**: esta configuração está disponível apenas para Tableau Server. A criação na Web está ativada para o Tableau Cloud e não pode ser desligada.

1. Em um navegador da Web, entre no servidor como um administrador e acesse o site para o qual deseja habilitar a criação na Web. Neste site, clique em Configurações.
2. Na seção **Criação na Web**, selecione Pastas de trabalho. Deixe que os usuários editem pastas de trabalho em seu navegador. para habilitar a funcionalidade.
    
    Desmarque a caixa de seleção para desativar a criação na Web para o site.
    
    ![Tornar as visualizações do seu site não editáveis](/tableau/next/pt-br/online/pt-br/Img/web_author_disable4.png)
3. Se o site já estiver em produção e você quiser que a alteração entre em vigor imediatamente, reinicie o servidor.
    
    Caso contrário, a alteração terá efeito depois que o cache da sessão do servidor expirar na próxima vez que um usuário fizer logon, depois que sair.

### Observações

- Ao habilitar a criação na Web, certifique-se de que, nas pastas de trabalho e exibições apropriadas, a regra de permissão para um usuário ou grupo permite o recurso **Edição na Web**.
- Se optar por desabilitar a criação na Web em um site de produção e não concluir a última etapa para reiniciar o servidor, é possível que os usuários continuem com acesso à criação até que façam logout ou até que os caches da sessão expirem.

## Ver quais sites permitem a criação na Web

Para confirmar quais sites permitem criação na Web, no menu de seleção de site, clique em Gerenciar todos os sites e vá para a página Sites.

![A página Sites mostra quais sites permitem a criação na Web.](/tableau/next/pt-br/online/pt-br/Img/web_author_disable3.png)

## Sobre uniões de colunas entre banco de dados

Para melhorar o desempenho das uniões de colunas entre bancos de dados, o Tableau agora decidirá por padrão se deve executar as uniões de colunas dentro do Tableau usando o Hyper ou mover os dados para o banco de dados ativo conectado como uma tabela temporária e executar as uniões nele.

A opção em Configurações para cada site configurar uniões de colunas entre bancos de dados ainda está visível, mas não pode mais ser alterado do padrão.

![Configuração de uniões de coluna entre bancos de dados com opções para sempre executá-las no banco de dados ou deixar que o Tableau decida onde unir.](/tableau/next/pt-br/online/pt-br/Img/cross_database_join_web_setting.png)

Para obter mais informações, consulte [Melhorar o desempenho da união entre bancos de dados](https://help.tableau.com/current/pro/desktop/pt-br/joining_tables.htm#cross_dbase_joins_perf).