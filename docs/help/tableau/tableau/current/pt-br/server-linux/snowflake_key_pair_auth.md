---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: ba71b9f638eda1f7c2d77ca2b56c7b67f7ff5cb2ee2e61b229f0a3209875172b
title: Configurar Snowflake para autenticação de par de chaves
collection: tableau
version: current
locale: pt-br
portal_url: https://docs.salesforce.com/tableau/current/pt-br/server-linux/snowflake_key_pair_auth.md
canonical_url: https://help.tableau.com/current/server-linux/pt-br/snowflake_key_pair_auth.htm
source_site: help.tableau.com
content_type: documentation
content_hash: e50f2750db81c3c8672f609156bfae7fa146ce659af6b7668d906ee81b6918c1
description: Configure Tableau for Snowflake key-pair authentication.
products:
  - Tableau Desktop
  - Tableau Cloud
  - Tableau Server
---
[Pular para o conteúdo principal](#main-content)

# Configurar o Tableau para autenticação de par de chaves do Snowflake

Para publicar pastas de trabalho ou fluxos usando fontes de dados do Snowflake protegidas com autenticação de par de chaves do Tableau Desktop ou Tableau Prep em um Tableau Cloud ou site do Tableau Server, você também deve configurar esse site para oferecer suporte a essas credenciais. Isso envolve adicionar seus detalhes de autenticação novos ou atualizados para autenticação do par de chaves Snowflake na seção Credenciais salvas das suas Configurações da conta.

**Observações**

- Para aceitar o uso de autenticação de par de chaves para se conectar ao Snowflake, instale um driver de ODBC do Snowflake com versão 3.4.0 ou posterior.
- Você precisa usar o OpenSSL versão 3.x ou mais recente para criar as chaves para esta autenticação.
- Cada instância do Tableau Desktop que usa dados do Snowflake protegidos pela autenticação de par de chaves exigirá que o usuário forneça o arquivo-chave como parte da conexão com os dados. Para obter mais informações, consulte [Snowflake](https://help.tableau.com/current/pro/desktop/pt-br/examples_snowflake.htm).
- Pastas de trabalho, fontes de dados e fluxos do Prep que contêm autenticação de par de chaves devem ser publicados no Tableau Cloud ou Tableau Server no Tableau Desktop ou Tableau Prep Builder.
- A autenticação de par de chaves não é aceita no momento para o seguinte:
    
    - Criação na Web de pasta de trabalho ou fonte de dados, incluindo a edição de pastas de trabalho ou fontes de dados publicadas existentes na Web
    - Criação na Web do Prep, incluindo a edição de fluxos existentes do Prep na Web
    - Conexões virtuais (VConns)

## Adicionar detalhes de autenticação de par de chaves

1. Entre no Tableau Cloud ou no Tableau Server e acesse a página Minhas configurações de conta.
2. Localize Credenciais salvas para fontes de dados na seção Segurança.
3. Ao lado de Snowflake, clique em Adicionar.
4. Na janela Adicionar uma nova credencial salva, selecione Autenticação de par de chaves e clique em Adicionar.
5. Na janela Adicionar credencial de autenticação de par de chaves, insira seu servidor Snowflake, sua Função (opcional) e o nome de usuário associado a essas credenciais.
    
    Observação: a função e o nome de usuário diferenciam maiúsculas de minúsculas e devem corresponder ao que foi salvo no Tableau Cloud ou no Tableau Server em Minhas configurações de conta > Informações do par de chaves do Snowflake.
6. Para Arquivo de chave privada, clique em Escolher um arquivo e selecione o arquivo .p8 que contém sua chave privada.
7. (Opcional) Se a chave tiver uma senha ou frase secreta associada a ela, insira-a no campo Senha campo e clique em Adicionar.

Agora você está pronto para compartilhar pastas de trabalho e fluxos protegidos pela autenticação de par de chaves de Tableau Desktop ou do Tableau Prep Builder para seu site.

## Consulte também

- [Snowflake](https://help.tableau.com/current/pro/desktop/pt-br/examples_snowflake.htm) - Aprenda a configurar uma conexão com o Snowflake para recuperar e analisar dados.