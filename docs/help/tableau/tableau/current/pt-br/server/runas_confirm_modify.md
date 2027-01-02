---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: a308c1ee5d3d4ff21703220adacbd5fc68e246e605ce123146bcf8eefc1ade26
title: Verificar permissões do Registro
collection: tableau
version: current
locale: pt-br
portal_url: https://docs.salesforce.com/tableau/current/pt-br/server/runas_confirm_modify.md
canonical_url: https://help.tableau.com/current/server/pt-br/runas_confirm_modify.htm
source_site: help.tableau.com
content_type: documentation
content_hash: bd35e37224636840c8c7441d14e07957c89044378c5511b93a9fb3688b376974
description: Verify and set registry permissions for the Run As service account.
---
[Pular para o conteúdo principal](#main-content)

# Verificar permissões do Registro

A conta na qual o serviço Tableau Server é executado precisa de permissões para modificar o Registro no computador local.

Em um cluster de vários nós, as permissões de registro são concedidas apenas no nó tsm de um cluster.

Quando você atualiza a conta de serviço Run As, o TSM configurará as permissões de registro no computador do Tableau para a conta especificada. É improvável que você precise aplicar essas permissões manualmente.

Verifique se a conta de serviço Run As tem permissões para as seguintes ramificações do registro `HKEY_LOCAL_MACHINE\Software\Tableau`. Se a conta especificada como a conta de serviço Run As for um membro do grupo administrativo local ou um membro do grupo de segurança de Administradores de domínio, a conta não será exibida na página Permissões.

## Permissões

O TSM concederá permissão de Leitura e as seguintes permissões Especiais para essas ramificações:

- Valor da consulta
- Definir valor
- Criar subchave
- Enumerar subchaves
- Notificar
- Gravar DAC
- Proprietário de gravação
- Controle de leitura

Para visualizar ou editar permissões em diretórios do Registro:

1. Abra o Editor de Registro inserindo `regedit` no Executar do Windows e clicando em **OK**.
2. No Editor de Registro, vá até o diretório cujas permissões deseja exibir ou editar. Clique com o botão direito do mouse no diretório e clique em **Permissões...**.
3. Em Permissões, na guia Segurança, selecione a conta de serviço Run As e clique em **Avançado**.  
    Se estiver adicionando a conta de serviço Run As, clique em **Adicionar** e siga o processo do Windows para adicionar uma conta de usuário na guia Segurança. Depois de adicionar a conta, selecione a conta de serviço Run As e clique em **Avançado**.
4. Em Configurações avançadas de segurança, na guia Permissões, selecione a conta de serviço Run As e clique em **Editar**.
5. Em Entrada de permissão, em permissões Básicas, verifique se **Ler** e **Permissões especiais** estão selecionadas. Verifique se **Aplicar essas permissões apenas a objetos e/ou contêineres neste contêiner** está desmarcado.
6. Para visualizar ou editar as permissões Especiais, clique em **Mostrar permissões avançadas**.
7. Em permissões Avançadas, verifique se as permissões enumeradas no início deste tópico estão selecionadas. Verifique se **Aplicar essas permissões apenas a objetos e/ou contêineres neste contêiner** está desmarcado.
8. Se tiver definido novas permissões, clique em **OK** em todas as janelas para terminar. Se tiver exibido as permissões e não tiver editado nada, clique em **Cancelar** para fechar todas as janelas.