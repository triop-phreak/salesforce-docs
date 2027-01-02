---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 5c6d5a2496c630480ce918f762ec339169db0eca8d1e14289271c4a392afd45d
title: Revogar permissões da conta de serviço Run As
collection: tableau
version: current
locale: pt-br
portal_url: https://docs.salesforce.com/tableau/current/pt-br/server/runas_change.md
canonical_url: https://help.tableau.com/current/server/pt-br/runas_change.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 0e23cc64984deba0f06ab68626e6cf1a36c7b25a9ce515d4597bdfdc143bd866
description: Revoke permissions from a previous Run As service account.
---
[Pular para o conteúdo principal](#main-content)

# Revogar permissões da conta de serviço Run As

Alterar a conta de serviço Run As no utilitário de configuração do Tableau Server não remove as permissões da conta anterior. Portanto, após alterar a conta de serviço Run As, recomendamos a revogação manual das permissões da conta anterior, como uma prática recomendada segura. Siga o procedimento abaixo para revogar as permissões da conta de serviço Run As anterior.

Se você tiver alterado sua conta de serviço Run As e sua organização usar uma solução de proxy de encaminhamento, talvez seja necessário redefinir as configurações da LAN local com a nova conta de serviço Run As. Consulte [Configurar um servidor proxy de encaminhamento](https://help.tableau.com/current/server/pt-br/proxy.htm#Configur2) para obter mais informações.

Você deve estar conectado ao computador do Tableau Server com uma conta de administrador para realizar os procedimentos a seguir.

## Remover permissões de pastas

O Tableau Server define as permissões nas pastas do Windows de acordo com o local de instalação do Tableau Server. Antes de remover as permissões de pastas, consulte [Verificar permissões de pasta](https://help.tableau.com/current/server/pt-br/runas_confirm_read_ex.htm) para identificar os recursos necessários para remover permissões. Execute o seguinte procedimento para cada um dos recursos identificados:

1. Para cada recurso (unidade, pasta, executável), clique sobre ele com o botão direito do mouse e clique em **Propriedades**.
2. Na página de propriedade do recurso, clique na guia **Segurança** e, em seguida, em **Editar** para alterar as permissões.
3. Na página Permissões, selecione a conta de serviço Run As anterior e clique em **Remover**.
4. Clique em **OK**.

## Remover as permissões de registro

Remova a conta de serviço Run As anterior dos seguintes locais de registro:

- HKEY\_CURRENT\_USER\\Software\\Tableau
- HKEY\_LOCAL\_MACHINE\\Software\\Tableau

**Aviso**: a edição incorreta do registro do Windows pode danificar o computador.

1. Abra o Editor de Registro inserindo `regedit` no Executar do Windows e clicando em **OK**.
2. Para cada diretório de registro, clique com o botão direito do mouse na pasta **Tableau** e, em seguida, clique em **Permissões**.
3. Na página **Permissões para o Tableau**, selecione a conta de serviço Run As anterior e clique em **Remover**.
4. Clique em **OK**.

## Remover políticas de segurança

Remova a conta de serviço Run As anterior das seguintes políticas de segurança:

- Política de "logon como serviço"
- Política “Fazer logon localmente”

1. Selecione **Iniciar** > **Painel de controle** > **Ferramentas administrativas** > **Política de segurança local**.
2. Na **Política de segurança local**, abra **Políticas locais**, selecione **Atribuições de direitos do usuário**.
3. Para cada política:
    1. Clique com o botão direito do mouse na política e selecione **Propriedades**.
    2. Na página de propriedade da política, selecione a conta de serviço Run As anterior e clique em **Remover**.
    3. Clique em **OK**.