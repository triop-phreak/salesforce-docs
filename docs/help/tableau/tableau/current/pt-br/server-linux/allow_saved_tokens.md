---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: efa509f567547e6ea3d7584c4433ebe2972f1d839365ef5387b6a4adf29644bb
title: Permitir tokens de acesso salvos
collection: tableau
version: current
locale: pt-br
portal_url: https://docs.salesforce.com/tableau/current/pt-br/server-linux/allow_saved_tokens.md
canonical_url: https://help.tableau.com/current/server-linux/pt-br/allow_saved_tokens.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 7b7c0f50d3094cf11a57257260d330c910c103bcd1a83081227afaf8169542f7
description: Enable users to save OAuth credentials for data sources, or manage stored credentials centrally.
---
[Pular para o conteúdo principal](#main-content)

# Permitir tokens de acesso salvos

Depois de configurar Tableau Server para OAuth, você pode decidir se deseja permitir que os usuários gerenciem suas próprias credenciais OAuth ou se prefere gerenciá-las de maneira centralizada. Se quiser que os usuários as gerenciem por conta própria, precisará permitir configurações do perfil do usuário no servidor.

**Observação:** caso você ainda não tenha configurado o servidor para permitir conexões de dados OAuth, consulte os tópicos relacionados listados abaixo.

**Observação**: tokens de atualização de uso único não são aceitos para conexões OAuth com o Tableau no momento. Na maioria dos casos, você pode configurar seu provedor de identidade (como o Okta IDC Redshift) para usar tokens de atualização contínua. Para obter mais informações, consulte a documentação do OAuth do seu provedor.

1. Entre no Tableau Server como administrador de servidor.
2. **Único site**: clique em Configurações \> Geral.
    
    **Vários sites**: no menu do site, clique em **Gerenciar. Todos os sites** e, em seguida, clique em Configurações \> Geral.
3. Na seção Credenciais salvas para fontes de dados, selecione o seguinte:
    
    - Permitir que usuários salvem senhas de fontes de dados (permite que os usuários salvem suas credenciais individuais com fontes de dados).
    - Permitir que usuários salvem tokens de acesso OAuth para fontes de dados
    
    ![](/tableau/current/pt-br/server-linux/pt-br/Img/allow_saved_tokens.png)
4. Clique em Salvar.

Uma vez marcadas essas caixas de seleção, os usuários verão em suas configurações de perfil uma seção Gerenciar credenciais, na qual poderão adicionar tokens de acesso para conexões de dados OAuth.

![](/tableau/current/pt-br/server-linux/pt-br/Img/allow_saved_tokens3.png)

## Gerenciamento de credenciais de maneira centralizada

Os administradores de servidor têm a opção de gerenciar credenciais OAuth de maneira centralizada. Isso pode funcionar bem, por exemplo, quando vários usuários trabalham na mesma data e você tem uma conta de usuário dedicada para o provedor de dados.

Para gerenciar credenciais de maneira centralizada, faça o seguinte:

- Desmarque as caixas de seleção descritas no procedimento anterior.
- Edite as informações de conexão quando as fontes de dados forem publicadas.
    
    Ao editar a conexão, insira credenciais que usem um token de acesso OAuth em vez de nome de usuário e senha de um indivíduo.

Quando as configurações para salvar senhas e tokens de acesso não estiverem habilitadas, a seção Gerenciar credenciais será excluída das configurações de perfil dos usuários.

## Consulte também

[Configurar OAuth para Google](https://help.tableau.com/current/server-linux/pt-br/config_oauth_google.htm)

[Alterar o OAuth do Salesforce.com para credenciais salvas](https://help.tableau.com/current/server-linux/pt-br/config_oauth_sfdc.htm)

[Configurar o OAuth para conexões do Snowflake no Tableau Server](https://help.tableau.com/current/server-linux/pt-br/config_oauth_snowflake.htm)

[Configurar OAuth para QuickBooks Online do Intuit](https://help.tableau.com/current/server-linux/pt-br/config_oauth_qbo.htm)