---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 10ddf73286e2fb325d5f4dcdfe6013e5f4492b05a5d96037b2cf0a31ee66ad2e
title: Verificar a atualização do Tableau Server
collection: tableau
version: current
locale: pt-br
portal_url: https://docs.salesforce.com/tableau/current/pt-br/server/server-upgrade-baseline-verify-ug.md
canonical_url: https://help.tableau.com/current/server/pt-br/server-upgrade-baseline-verify-ug.htm
source_site: help.tableau.com
content_type: documentation
content_hash: be9916379e34be06ba483f33cc8ad4c0388ccdd38ddf7b26053c4a603d6d83e8
description: Verify that a Tableau Server upgrade was successful.
---
[Pular para o conteúdo principal](#main-content)

# Verificar a atualização do Tableau Server

Siga as seções deste tópico para verificar se a atualização do servidor foi bem sucedida.

## Verificar os processos do Tableau Service

Inicie o processo de verificação entrando no TSM com a linha de comando e verificando o status dos processos do Tableau Server.

1. Abra um novo prompt de comando como usuário com acesso de administrador.
    
    Para obter informações sobre o uso da linha de comando tsm, consulte [Uso da CLI do tsm](https://help.tableau.com/current/server/pt-br/tsm.htm#Using).
2. Execute o seguinte comando para ver o status de todos os processos do Tableau Server: `tsm status -v.`

**E se eu receber um erro de acesso negado ao tentar executar comandos do TSM?**

Verifique se a conta que está usando é um membro do grupo de Administradores locais no computador Windows onde está instalando o Tableau Server.

## Verificar as configurações globais do TSM

Como parte da preparação para atualização, você deve ter tirado capturas de tela das configurações da interface na Web do TSM. [Fazer logon na interface do usuário na Web do Tableau Services Manager](https://help.tableau.com/current/server/pt-br/sign_in_tsm.htm) e compare as configurações com as capturas de tela.

## Habilitar assinaturas e agendamento

1. [Fazer logon na área de administração do Tableau Server](https://help.tableau.com/current/server/pt-br/sign_in_server_admin.htm) como o administrador do Tableau Server.
2. Acesse a página Agendas em todo o servidor:
    
    - Em um Tableau Server onde há um único site (Padrão), clique em Agendas no painel à esquerda.
    - Em um Tableau Server com mais de um site, clique em Gerenciar todos os sites no menu suspenso na parte superior do painel à esquerda e, em seguida, clique em Agendas.
3. Na página Agendas, clique em Selecionar tudo.
4. No menu Ações, selecione Ativar e, em seguida, clique em Ativar no prompt resultante.

## Verificar acesso de usuário

Com uma conta de usuário, faça logon no Tableau Server com o Tableau Desktop e um navegador.

Se o Tableau Server estiver disponível fora da sua organização, verifique a conectividade da Internet.

Se sua organização oferecer suporte à conectividade móvel ao Tableau Server, faça logon no servidor com um dispositivo móvel.

Se estiver usando OAuth e não puder se conectar do Tableau Desktop, confirme se o arquivo `net.properties` não precisa ser atualizado. Para obter mais informações, consulte [Personalização de proxy](https://help.tableau.com/current/server/pt-br/server-upgrade-prepare-gather-config.htm#JREProxy)

## Exibir pastas de trabalho publicadas

Com uma conta de usuário, entre no Tableau Server e procure por pastas de trabalho publicadas. Abra as pastas de trabalho para visualizá-las em um navegador

## Verificar a publicação de pastas de trabalho e fontes de dados

Usando uma conta com uma licença Creator (Criador), verifique a funcionalidade de criação na Web para se conectar aos dados e para criar e publicar pastas de trabalho e fontes de dados:

- [Conectar a dados na Web](https://help.tableau.com/current/pro/desktop/pt-br/creator_connect.htm)
- [Publicar uma fonte de dados na Web](https://help.tableau.com/current/pro/desktop/pt-br/publish_datasource_on_web.htm)
- [Carregar pastas de trabalho para um site do Tableau](https://help.tableau.com/current/pro/desktop/pt-br/upload.htm)

## Verificar o Tableau Prep Builder

Se sua organização estiver executando o Tableau Prep Builder, verifique se você pode se conectar aos dados, abrir um fluxo e outras tarefas do Prep. Veja [Tableau Prep: Conectar aos dados](https://help.tableau.com/current/prep/pt-br/prep_connect.htm).

## Verificar a contagem de objetos do Tableau

Como parte da preparação para atualização, você deve ter observado quantos projetos, pastas de trabalho, exibições, fontes de dados, usuários e grupos estão em sua implantação. Verifique se todos os objetos ainda aparecem.

[Fazer logon na área de administração do Tableau Server](https://help.tableau.com/current/server/pt-br/sign_in_server_admin.htm) como o administrador do Tableau Server.

- Verifique a contagem de projetos, pastas de trabalho, exibições, fontes de dados
- Verificar a contagem de usuários e grupos

## Verificar a funcionalidade da API

Se sua organização implantou ou desenvolveu conteúdo com APIs do Tableau, verifique se elas funcionam.

### API REST

Verifique o acesso e a autenticação da API REST executando a cURL de amostra no [Tutorial de introdução: Introdução e configuração](https://help.tableau.com/current/api/rest_api/en-us/REST/rest_api_get_started_tutorial_intro.htm):

`curl "https://MY-SERVER/api/3.8/auth/signin" -X POST -d @signin.xml`

Conteúdo do signin.xml:

<tsRequest>
  <personalAccessTokenName="MY\_PAT\_NAME" 
	<credentials name="username" password="password" >
	 <site contentUrl="MarketingSite" />
  </credentials>
</tsRequest>

Resposta de exemplo:

<tsResponse version-and-namespace-settings>
  <credentials token="12ab34cd56ef78ab90cd12ef34ab56cd">
	<site id="9a8b7c6d-5e4f-3a2b-1c0d-9e8f7a6b5c4d"
	contentUrl="MarketingSite"/>
  </credentials>
</tsResponse>

### Teste de compatibilidade

Para outros recursos desenvolvidos, realize testes de compatibilidade para verificar se a versão atualizada do Tableau Server opera como esperado com as soluções existentes:

- Extensões de painel
- API JavaScript para Tableau incorporado
- Conectores (Conector de dados da Web, Tacos)

Acesse [Limpeza pós-atualização](https://help.tableau.com/current/server/pt-br/server-upgrade-baseline-post-ug-cleanup.htm).