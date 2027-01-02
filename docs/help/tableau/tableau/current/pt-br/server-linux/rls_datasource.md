---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: d0ec828446a3766d3a0c97161f563a8be31641c0590614097ec8382763e980d7
title: Segurança em nível de linha no banco de dados
collection: tableau
version: current
locale: pt-br
portal_url: https://docs.salesforce.com/tableau/current/pt-br/server-linux/rls_datasource.md
canonical_url: https://help.tableau.com/current/server-linux/pt-br/rls_datasource.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 4491a9d287dbdd19bfab37c5da0956aa6765cce8003cd265e2f5ee77d18884c2
description: Use existing database row-level security techniques with Tableau.
---
[Pular para o conteúdo principal](#main-content)

# Segurança em nível de linha no banco de dados

Se sua organização já criou a segurança em nível de linha (RLS) em um banco de dados, você poderá usar uma das seguintes técnicas para tirar proveito da RLS existente.Para utilizar os modelos de segurança do banco de dados, são necessárias conexões em tempo real.Além disso, essas técnicas provavelmente não estão disponíveis no Tableau Cloud; o nome de usuário do Tableau para Tableau Cloud é um endereço de e-mail exclusivo, que normalmente não é a identidade do usuário no lado do banco de dados.

Não é necessariamente mais fácil ou melhor implementar um modelo de RLS integrada, em comparação a criá-la tendo em mente o Tableau. Geralmente, essas técnicas são utilizadas quando uma organização já investiu nessas tecnologias e querem aproveitar o investimento.

**Observação:** para obter informações sobre as alternativas que você pode usar para implementar a segurança em nível de linha no Tableau, consulte [Visão geral das opções de segurança em nível de linha no Tableau](https://help.tableau.com/current/server-linux/pt-br/rls_options_overview.htm).

## Representação (Microsoft SQL Server)

O Microsoft SQL Server (e alguns sistemas relacionados) pode ser configurado de modo que os usuários do banco de dados tenham acesso apenas a exibições com filtros de RLS incorporados, utilizando Tabelas de junção de segurança ou exibições criadas pelo DBA.O Tableau pode tirar proveito disso usando um conceito chamado “representação”.

Ao publicar uma fonte de dados do Tableau que contém uma conexão MS SQL Server para o Tableau Server, há duas opções de autenticação disponíveis para tirar proveito da representação.O menu visualizado dependerá do logon no SQL Server, se você usou a autenticação de rede ou digitou as credenciais de nome de usuário/senha.

Para ativar a filtragem de RLS para qualquer usuário que possa acessar a fonte de dados publicada no Tableau Server, a conta do AD Run-As ou as credenciais inseridas do SQL Server devem ter permissão para EXECUTE AS para todos os usuários do Tableau no banco de dados que acessará o painel ou a fonte de dados.Todos os usuários do Tableau devem existir no servidor do banco de dados como usuários, com direitos SELECT para as exibições às quais você está tentando se conectar (e aplicar a RLS).Consulte [Requisitos de representação](https://help.tableau.com/current/server-linux/pt-br/impers_requ.htm) para obter a lista abrangente de requisitos.

**Observação:**o Tableau Bridge não oferece suporte à representação de SQL usando SQL inicial

## Kerberos e delegação restrita

A delegação restrita no Tableau Server que usa o Kerberos opera de forma semelhante à representação na medida em que permite que o Tableau Server use as credenciais do Kerberos da exibição de uma pasta de trabalho ou da exibição para executar uma consulta em nome do visualizador, portanto, se a RLS for configurada no banco de dados, o visualizador da pasta de trabalho verá somente os dados dele.

Para ver a lista abrangente de bancos de dados em que a delegação do Kerberos é suportada, consulte [Habilitar a Delegação do Kerberos](https://help.tableau.com/current/server-linux/pt-br/kerberos_delegation.htm).É necessário o Active Directory; o computador em que o Tableau Server está instalado deve ser associado ao domínio do Active Directory.O [método de autenticação](https://help.tableau.com/current/pro/desktop/pt-br/publishing_sharing_authentication.htm#kerberos-environments) especificado ao publicar a fonte de dados deve ser as credenciais de visualizador.

Observe que o kerberos pode ser utilizado para a RLS ao usar o Microsoft Analysis Services.

### Fonte de dados multidimensional OLAP

As conexões da Fonte de dados multidimensional OLAP no Tableau não têm o equivalente a um filtro de fonte de dados, que é necessário para o método de RLS baseado na tabela de direitos no Tableau ou acesso à função USERNAME().Por essas razões, o Kerberos e a delegação restrita consistem em uma abordagem recomendada para a RLS com os bancos de dados OLAP, o que permite que o Tableau utilize a filtragem de usuário que já foi implementada no lado do Servidor OLAP.

Se os usuários que visualizam o painel não fizerem parte do domínio, será possível a abordagem manual para criar filtros de usuário.No entanto, como o Conjunto de filtros de usuário gerado não pode ser adicionado como um filtro de fonte de dados e, em vez disso, existirá na divisória Filtros, é importante que a funcionalidade de edição na Web e pasta de trabalho de download não seja permitida para as exibições publicadas que utilizam esse método.

## Delegação SAML e SAP HANA

Se o Tableau Server for configurado para usar [Configurar SSO para SAP HANA](https://help.tableau.com/current/server-linux/pt-br/config_sap_hana_sso.htm) para proporcionar uma experiência de logon único, as credenciais de visualizador serão usadas para executar a consulta como esse usuário, o que ocorrerá de acordo com a segurança aplicada no nível de usuário.O [método de autenticação](https://help.tableau.com/current/pro/desktop/pt-br/publishing_sharing_authentication.htm#kerberos-environments) especificado ao publicar a fonte de dados deve ser as credenciais de visualizador.

## SQL inicial para impor uma sessão específica do usuário (Oracle VPD)

O SQL inicial permite especificar um comando SQL que é executado quando há uma conexão com o banco de dados com a finalidade de configurar tabelas temporárias para uso durante a sessão ou de configurar um ambiente de dados personalizado.

Para o Oracle VPD, você pode configurar uma sessão específica para um usuário, executando um procedimento armazenado ou uma função específica para definir o contexto da conexão com o banco de dados para corresponder ao nome de usuário do Tableau:

begin
DBMS\_SESSION.SET\_IDENTIFIER(\[TableauServerUser\]);
end;

Os mesmos requisitos de alto nível são válidos para usá-lo no RLS e na representação; o DBA deve configurar o VPD e todos os usuários associados para existir no banco de dados.

No MS SQL Server, é possível impor um comando EXECUTE AS (no entanto, é semelhante ao que o Tableau já faz com a representação):

EXECUTE AS USER = \[TableauServerUser\] WITH NO REVERT;

**Observação**: se a fonte de dados for inserida e um usuário tiver permissões para editar na Web ou baixar a pasta de trabalho, a RLS não existe pois o SQL inicial que a impõe pode ser facilmente removido.A fonte de dados deve ser publicada separadamente, em vez de ser inserida na pasta de trabalho.

## Matriz de comparação para métodos de segurança em nível de linha

<table class="table--plain"><colgroup><col><col style="width: 28%;"><col style="width: 28%;"><col style="width: 28%;"></colgroup><tbody><tr><td>Método</td><td>Útil quando</td><td>Prós</td><td>Contras</td></tr><tr><td>Tabela de direitos (recomendado)</td><td><ul><li>Existe um conceito de direitos no banco de dados</li><li>A organização está configurando a Segurança em nível de linha pela primeira vez</li></ul></td><td><ul><li>Fácil de testar, atualizar, manter e dimensionar</li><li>Funciona para conexões em tempo real e extrações na versão 2018.3+</li></ul></td><td><ul><li>Requer a criação e a manutenção da tabela de direitos</li><li>Pode exigir a seleção e a criação de chaves apropriadas para otimizar o desempenho</li></ul></td></tr><tr><td>CONTAINS() com extrações</td><td><ul><li>Implementação de RLS em extrações antes da versão 2018.3</li></ul></td><td><ul><li>Permite que você aproveite a eficiência da extração</li></ul></td><td><ul><li>Requer o mapeamento de todos os usuários em uma única coluna</li><li>Difícil de voltar para conexões em tempo real devido ao cálculo da cadeia de caracteres</li></ul></td></tr><tr><td>Representação</td><td><ul><li>Cada usuário que acessar os dados existirá como um usuário no SQL&nbsp;Server (geralmente implantações internas)</li></ul></td><td><ul><li>A segurança é tratada e mantida em um só lugar - o banco de dados</li></ul></td><td><ul><li>Exige que cada pessoa que acessar a exibição exista como um usuário no SQL Server</li><li>Só funciona para o Microsoft SQL Server</li></ul></td></tr><tr><td>Kerberos</td><td><ul><li>Todos os bancos de dados necessárias são configuradas para a delegação do Kerberos e a RLS é configurada no banco de dados (geralmente implantações internas)</li></ul></td><td><ul><li>O nome do visualizador é exibido nos registros de acesso para o banco de dados</li><li>A segurança é tratada e mantida no banco de dados</li></ul></td><td><ul><li>O Tableau deve ser configurado para usar LDAP - Active Directory</li><li>O Tableau Server deve estar associado ao domínio do AD</li><li>Cada usuário deve existir no domínio do AD</li></ul></td></tr><tr><td>SQL inicial</td><td><ul><li>O banco de dados oferece suporte ao SQL inicial e a RLS é configurada no lado do banco de dados</li></ul></td><td><ul><li>Permite a transmissão dos parâmetros do Tableau no tempo de carregamento</li><li>A conexão dedicada que não pode ser compartilhada com outros usuários</li><li>Os usuários devem existir no banco de dados para executar a consulta como usuário</li></ul></td><td><ul><li>Nem todos os bancos de dados oferecem suporte ao SQL inicial</li><li>Possíveis implicações de desempenho devido ao compartilhamento restrito em cache</li></ul></td></tr></tbody></table>