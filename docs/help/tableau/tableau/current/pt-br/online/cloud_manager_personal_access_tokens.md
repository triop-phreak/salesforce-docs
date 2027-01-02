---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: e783972a5be2c2e5f684861a99881181cb19df920277fa931aa0d55874dfd3f8
title: Tokens de acesso pessoal para Tableau Cloud Manager
collection: tableau
version: current
locale: pt-br
portal_url: https://docs.salesforce.com/tableau/current/pt-br/online/cloud_manager_personal_access_tokens.md
canonical_url: https://help.tableau.com/current/online/pt-br/cloud_manager_personal_access_tokens.htm
source_site: help.tableau.com
content_type: documentation
content_hash: c2121faa2dc7439677b84e9fcd1e43a09a8b589a5ee8fa989c10913db56f42ae
description: Create and revoke personal access tokens to authenticate to the Tableau Cloud Manager REST API.
---
[Pular para o conteúdo principal](#main-content)

# Tokens de acesso pessoal para Tableau Cloud Manager

Os tokens de acesso pessoal (PATs) fornecem a você a capacidade de criar tokens de autenticação de longa duração. Os PATs permitem que você faça logon na API (Cloud Manager) REST do Tableau Cloud Manager (TCM) sem precisar de credenciais codificadas (nome de usuário e senha) ou logon interativo. Para obter mais informações, veja [API REST do Tableau Cloud Manager](https://help.tableau.com/current/api/cloud-manager/pt-br/index.html).

> [!WARNING]
> 
> **Importante:** PATs do TCM não podem ser usados para entrar na API REST do Tableau. Para autenticar na API REST do Tableau, você deve usar PATs gerados no Tableau Cloud. Para obter mais informações sobre como usar PATs com o Tableau Cloud, consulte [Tokens de acesso pessoal](https://help.tableau.com/current/online/pt-br/security_personal_access_tokens.htm).

É recomendável criar PATs para tarefas e scripts automatizados criados com a API REST do Tableau Cloud Manager:

- **Melhorar a segurança**: os PATs reduzem os riscos caso as credenciais sejam comprometidas. Em vez de usar um nome de usuário e uma senha, os usuários podem reduzir o impacto do comprometimento de credenciais usando um token de acesso pessoal para tarefas automatizadas. Se um PAT for comprometido ou usado em automação que esteja falhando ou representando um risco, você poderá revogar o PAT em vez de alternar ou revogar as credenciais do usuário.
- **Gerenciar automação**: um PAT pode ser criado para cada script ou tarefa executada. Isso permite que você crie silos e analise tarefas de automação em toda a organização. Além disso, usando PATs, as redefinições de senhas ou as alterações de metadados (nome de usuário, e-mail etc.) em contas de usuário não prejudicam a automação como quando as credenciais são codificadas nos scripts.

Observações:

- Os PATs são necessários para fazer uma solicitação de login da API REST do Tableau Cloud Manager para o Tableau Cloud Manager (TCM) com autenticação multifator (MFA) habilitada com autenticação do Tableau.
- Os PATs não são usados​para acesso de cliente genérico ao TCM.
- Os PATs são revogados automaticamente quando o método de autenticação TCM é alterado.
- Na primeira vez que você fizer login na API REST do Tableau Cloud Manager, um PAT deverá ser criado usando a IU do TCM usando o procedimento descrito abaixo ou em [Autenticação](https://help.tableau.com/current/api/cloud-manager/pt-br/docs/authentication.html) na Ajuda da API REST do TCM.

## Noções básicas sobre tokens de acesso pessoal

Quando um token de acesso pessoal (PAT) é criado, ele é criptografado e armazenado no repositório. Depois que o PAT é criptografado e armazenado, o segredo do PAT é mostrado uma vez ao usuário e não fica mais acessível após ele fechar a caixa de diálogo. Portanto, os usuários são instruídos a copiar o PAT para um local seguro e tratá-lo como uma senha.

Quando o PAT é usado em tempo de execução, o Tableau Cloud Manager (TCM) compara o PAT apresentado pelo usuário ao valor com hash armazenado no repositório. Se houver uma correspondência, uma sessão autenticada será iniciada. No contexto da autorização, a sessão do TCM que é autenticada com um PAT tem o mesmo acesso e privilégios que o proprietário do PAT.

### Sobre a expiração do PAT

Os tokens de acesso pessoal (PATs) expiram se não forem usados após 15 dias consecutivos ou com base no valor de expiração do token selecionado ao criar o PAT, o que ocorrer primeiro.

Depois que os PATs expiram, eles não podem ser usados para autenticação e removidos da página Minhas configurações de conta do administrador da nuvem.

## Tarefas para gerenciar tokens de acesso pessoal do administrador da nuvem

### Criar um PAT

Este procedimento exige que você copie um secreto em um arquivo. O segredo é a cadeia de caracteres incluída nos scripts de automação e que será usada para autenticação no Tableau Cloud Manager (TCM). Trate o segredo como uma senha: proteja o segredo e não o compartilhe com outros.

Para criar um PAT, siga estas etapas:

1. Faça logon no Tableau Cloud Manager como um administrador de nuvem.
2. Na parte superior da página, clique na imagem do perfil ou nas iniciais e selecione Minhas configurações de conta.
3. Em Tokens de acesso pessoal, clique em Criar token.
4. Insira um nome descritivo para seu token no campo Nome do token.
5. Selecione a data de expiração do token e clique em Criar token.
6. Na caixa de diálogo Token de acesso pessoal, clique em Copiar segredo.
    
    ![](/tableau/current/pt-br/online/pt-br/Img/pats_secret.png)
7. Cole o segredo em um arquivo e armazene o arquivo em um local seguro.
8. Quando concluir, clique em Concluído.

**Observação:** um usuário pode ter até 104 PATs.

### Revogar um PAT

Os administradores de nuvem podem revogar seu PAT na página Minhas configurações de conta usando as seguintes etapas:

1. Faça logon no Tableau Cloud Manager como um administrador de nuvem.
2. Na parte superior da página, clique na imagem do perfil ou nas iniciais e selecione Minhas configurações de conta.
3. Na seção Tokens de acesso pessoal, identifique o PAT que deseja revogar e clique em Revogar toquem.
4. Na caixa de diálogo Excluir, clique em Excluir.