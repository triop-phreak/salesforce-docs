---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 6e3fdb8d090e43baa06cc82eea1a1e0be55fc3be040037a0a864469128f75409
title: Função e tarefas do administrator de site
collection: tableau
version: current
locale: pt-br
portal_url: https://docs.salesforce.com/tableau/current/pt-br/online/to_site_startup.md
canonical_url: https://help.tableau.com/current/online/pt-br/to_site_startup.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 764de32a597bb41b48fbccb4333b7c6114b0a101e918371356e52a9999a5e845
description: Understand the site administrator role and tasks on Tableau Cloud.
---
[Pular para o conteúdo principal](#main-content)

# Função e tarefas do administrator de site

Este tópico descreve a função típica do administrador de site do Tableau Cloud e as diferenças em relação à função do gestor de dados. Em seguida, lista as principais tarefas que o administrador de site realiza para configurar o seu site do Tableau Cloud. Outros tópicos nesta sessão fornecem mais informações sobre cada uma das etapas.

## Como definimos a função do administrador de site

O administrador de site é definido como aquele que é responsável por criar e fazer a manutenção da estrutura que permite aos usuários do Tableau Desktop na sua empresa publicar, compartilhar, gerenciar e conectar-se a fontes de dados e pastas de trabalho. Por exemplo, ele trabalha com os usuário e as permissões, em vez de trabalhar diretamente com o conteúdo que é publicado no site.

O administrador de site do Tableau Cloud é, geralmente, parte da equipe de TI na sua empresa. Se a sua empresa não tem uma equipe específica de TI, a função de administrador de site pode ser ocupada por um usuário experiente do Tableau Desktop (o _administrador ocasional_, por assim dizer).

### Tarefas tipicamente fora do escopo do administrador de site

Nesta documentação, distinguimos as funções do administrador de site e do gestor de dados, que é a função desempenhada pela pessoa que cria e publica fontes de dados no Tableau Cloud. Mesmo assim, na sua empresa, a mesma pessoa pode desempenhar os dois papéis. Na prática, você poderá dividir estas responsabilidades da melhor maneira para o seu ambiente. Para saber mais sobre as funções do gestor de dados, consulte [Publicar fontes de dados e pastas de trabalho](https://help.tableau.com/current/pro/desktop/pt-br/help.htm#publish_overview.htm).

## Etapas para configurar o seu site

A tabela abaixo mostra uma sequência de etapas para configurar um site. Complete as etapas na ordem que for melhor para você. Ao fim deste tópico, você encontrará uma lista de links para mais recursos de cada uma das etapas.

Antes de configurar o site, recomendamos que aprenda as opções de autenticações de site, funções de site de usuários, projetos e permissões. Crie e documente um plano para seus projetos, grupos e sua estratégia geral de permissões. Criar um projeto teste para experimentar as diferentes configurações é uma boa maneira de resolver possíveis problemas. É possível alterar diversas configurações quando os usuários já estão usando o site, mas procure minimizar a necessidade por alterações pós-produção desde o início.

<table style="width: 90%; margin-left: 0; margin-right: auto;" class="simple-table"><colgroup><col><col></colgroup><thead><tr><td><strong>Carregue sua logo</strong></td><td><p>Esta primeira e simples etapa ajuda você a se familiarizar com o ambiente enquanto incorpora a marca da empresa ao site. Faça logon, acesse a página <span class="uicontrol">Configurações</span> e faça o upload da logo no local indicado.</p></td></tr></thead><tbody><tr><td><strong>Configure o acesso ao site</strong></td><td><p>Se sua empresa usar o logon único, você poderá configurar o site para usar a autenticação do Google ou por SAML. Também é possível utilizar a autenticação padrão do Tableau ID, em que o usuário usa um e-mail e uma senha que servem para fazer logon apenas no <span class="mc-variable Variables.ProductName variable">Tableau Cloud</span>.</p><p>Além do tipo de autenticação, é possível determinar se os usuários poderão fazer logon a partir de <em>clientes</em> do Tableau após o primeiro logon. Isto está habilitado por padrão.</p></td></tr><tr><td><strong>Crie projetos</strong></td><td><p>Os projetos auxiliam no gerenciamento do acesso dos usuários (permissões) a fontes de dados e pastas de trabalho publicadas no seu site. Defina grupos e permissões padrão para todo o conteúdo no projeto <span class="uicontrol">Padrão</span>, bloqueie e utilize mais tarde como modelo para outros projetos.</p><p>Os projetos também podem funcionar como ambientes de teste.</p></td></tr><tr><td><strong>Configure a estrutura de permissões</strong></td><td><p>No Tableau, as permissões trabalham em conjunto com as funções de site para determinar o acesso do usuário ao site e ao conteúdo.</p></td></tr><tr><td><strong>Adicione usuários</strong></td><td><p>Todo usuário que acessa o <span class="mc-variable Variables.ProductName variable">Tableau Cloud</span> deve fazer logon. Determine quais usuários deseja autorizar a fazer logon no site. Se você habilitou a autenticação do Google ou por SAML, determine quais desses usuários usarão as credenciais de logon único e quais usarão as credenciais do TableauID.</p><p>Adicione ou importe vários usuários de uma só vez com base no tipo de autenticação.</p></td></tr><tr><td><strong>Transfira seus dados para o <span class="mc-variable Variables.ProductName variable">Tableau Cloud</span></strong></td><td><p>Recomendamos designar um usuário do <span class="mc-variable Variables.TabsProductDesktop variable">Tableau Desktop</span> para publicar as fontes de dados controladas no site (ou seja, aquele que desempenhará a função de gestor de dados mencionada anteriormente). Elas serão fontes de dados compartilhadas às quais outros usuários do Tableau também poderão se conectar.</p><p>Como administrador de site, você pode gerenciar as permissões das fontes de dados centralmente. Outros atributos que você ou o gestor de dados podem gerir centralmente são as informações de conexão (credenciais, tokens de acesso) e as agendas de atualização das fontes de dados em nuvem. Para obter mais informações, consulte <a href="https://help.tableau.com/current/online/pt-br/to_keep_data_fresh.htm" class="xref">Manter dados atualizados</a>.</p></td></tr><tr><td><strong>Analise o uso e o desempenho do site</strong></td><td>É possível monitorar o uso de fontes de dados e pastas de trabalho publicadas, o sucesso das tarefas de atualização das extrações, atividades dos usuários e mais.</td></tr></tbody></table>

## Outros artigos nesta seção