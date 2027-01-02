---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 2d5c41002eae5a5598f68f88bc562f30b3ec0f959eeb069e6df51b9c959b5a7d
title: Gerenciar credenciais
collection: tableau
version: current
locale: pt-br
portal_url: https://docs.salesforce.com/tableau/current/pt-br/online/manage_stored_credentials.md
canonical_url: https://help.tableau.com/current/online/pt-br/manage_stored_credentials.htm
source_site: help.tableau.com
content_type: documentation
content_hash: e87e5de68fb53e276b1cfd4494d43f2452275964658a36038a85152a1e5b05b4
description: Manage saved credentials for data connections on your account settings page.
products:
  - Tableau Cloud
  - Tableau Server
---
[Pular para o conteúdo principal](#main-content)

# Gerenciar credenciais salvas para as conexões de dados

As credenciais salvas permitem a conexão com uma fonte de dados sem a solicitação das credenciais. As credenciais salvas para a conexão podem ser tokens de acesso OAuth ou de outro tipo, como nome de usuário e senha. Você pode gerenciar as credenciais salvas na página de configurações da sua conta.

No Tableau Cloud, é possível gerenciar credenciais salvas na página Configurações de conta.

**Observação**: ao editar fluxos do Tableau Prep na Web, você ainda pode ser solicitado a autenticar novamente.

## Testar conexões usando credenciais salvas

Se o conector suporta funcionalidade de teste, é possível testar a conexão pelo uso das credenciais salvas.

1. Enquanto estiver conectado ao Tableau Server ou Tableau Cloud, exiba sua página de Configurações de conta.
2. Na seção Credenciais salvas, selecione o link Testar ao lado da conexão armazenada que deseja testar.

Esse teste confirma se o Tableau Cloud ou o Tableau Server podem acessar a sua conta pelo uso da credencial salva correspondente. Se o teste for bem-sucedido, mas não for possível acessar os dados por meio da conexão gerenciada, confirme se as credenciais informadas para essa conexão podem acessar os dados.

Por exemplo, se a conexão foi criada, acidentalmente, usando a conta pessoal do Gmail, mas outra conta é usada para acessar o banco de dados do Google Analytics, será necessário excluir as credenciais salvas e fazer logon nos dados usando a conta do Gmail adequada.

## Atualizar credenciais salvas

Para ajudar a garantir o acesso ininterrupto aos dados do conteúdo existente do Tableau após a configuração de um cliente OAuth personalizado para o seu site, recomendamos que você atualize as credenciais salvas. Para atualizar as credenciais salvas, você pode excluir as credenciais salvas anteriormente para um determinado conector e adicioná-las novamente.

Quando você adiciona credenciais salvas novamente, tanto o conteúdo novo quanto o existente do Tableau acessarão os dados usando o cliente OAuth personalizado configurado pelo administrador do site. Para obter mais informações sobre clientes OAuth personalizados, consulte [Conexões OAuth](https://help.tableau.com/current/online/pt-br/protected_auth.htm#custom_oauth).

1. Entre no Tableau Server e acesse a página Minhas configurações de conta.
2. Em Credenciais salvas para fontes de dados, faça o seguinte:
    
    1. Clique em Excluir ao lado das credenciais salvas para um conector.
    2. Ao lado do mesmo conector, clique em Adicionar e siga as instruções para 1) conectar-se ao cliente OAuth personalizado sobre o qual o administrador do site o notificou e 2) salvar as credenciais mais recentes.

## Desmarcar todas as credenciais salvas

Quando você seleciona Limpar todas as credenciais salvas, os seguintes itens são removidos de sua conta de usuário:

- Todas as credenciais salvas para conexões que são armazenadas na sua conta.
    
    **Cuidado:** se alguma dessas credenciais salvas estiver armazenada em pastas de trabalho ou fontes de dados publicadas, sua exclusão também removerá o acesso à fonte de dados desses locais. Efetivamente, isso é como “mudar as fechaduras” em qualquer lugar onde as credenciais salvas afetadas sejam usadas.
- As senhas usadas para acessar extrações de dados ou pastas de trabalho publicadas que se conectam a elas.

## Remover credenciais salvas

Para remover o acesso do Tableau aos dados, exclua da sua conta as credenciais salvas associadas a estes dados. Após excluir as credenciais, será necessário fazer logon para acessar os dados da próxima vez. Isso cria novas credenciais salvas.

Seu administrador pode escolher que todos os usuários usem as mesmas credenciais compartilhadas para conexão com a fonte de dados. Nesse caso, a credencial salva é associada à conexão de dados para todos usuários e não aparece em Credenciais salvas na página Configurações de conta.

**Observação:** se você for um usuário do Tableau Server e não puder excluir credenciais salvas, pergunte ao administrador se ele desmarcou a opção Permitir que usuários salvem tokens de acesso da fonte de dados nas configurações do servidor.