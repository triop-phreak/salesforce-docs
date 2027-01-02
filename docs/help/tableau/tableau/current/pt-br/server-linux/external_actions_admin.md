---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: ce949eefe16e88c0c63c673808ec92c1fee46ee9d82232618838d22056c6de45
title: Configurar integração de fluxo de trabalho de ações externas
collection: tableau
version: current
locale: pt-br
portal_url: https://docs.salesforce.com/tableau/current/pt-br/server-linux/external_actions_admin.md
canonical_url: https://help.tableau.com/current/server-linux/pt-br/external_actions_admin.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 2513d037f99a7723e6b161518ac0b8cea916a92aec6165adc584d9104cf8cba9
description: Configure external action workflow integrations and site-level settings on Tableau Server.
products:
  - Tableau Server
---
[Pular para o conteúdo principal](#main-content)

# Configurar Ações externas integração de fluxo

**Observação:** as ações externas no Tableau dependem em funcionalidade fornecida pelo Salesforce Flow.O recurso envia seus dados selecionados para o Salesforce Flow, que é executado em uma infraestrutura separada do Salesforce.O uso do Salesforce Flow e de outros produtos e serviços da Salesforce está sujeito ao seu contrato com a Salesforce.

Para obter mais informações sobre como usar o Ações externas, consulte [Integrar Ações externas](https://help.tableau.com/current/pro/desktop/pt-br/external_actions.htm).

## Requisitos de edições, funções de site e permissões

Para configurar e usar fluxos de trabalho do Ações externas, você e qualquer pessoa que usará fluxos de trabalho devem ter determinadas funções e permissões de site em edições do Salesforce e Tableau que aceitem Ações externas.

<table style="width: 100%;border-left-style: none;border-right-style: none;border-top-style: none;border-bottom-style: none;margin-left: 0;margin-right: auto;" class="table--plain"><colgroup><col><col><col></colgroup><thead><tr><th>Produto</th><th>Edições</th><th>Funções e permissões de sites</th></tr></thead><tbody><tr><td>Tableau</td><td><a href="https://www.tableau.com/pt-br/products/cloud-bi" target="_blank">Tableau Cloud</a>, <a href="https://www.tableau.com/pt-br/products/desktop" target="_blank"><span class="mc-variable Variables.TabsProductDesktop variable">Tableau Desktop</span></a> ou <a href="https://www.tableau.com/pt-br/products/server" target="_blank">Tableau Server</a> versões 2022.3 ou posteriores</td><td><p><b>Para criar ou editar um fluxo de trabalho:</b> Função de site <a href="https://help.tableau.com/current/blueprint/pt-br/bp_license_types.htm#tableau-creator" target="_blank">Creator</a> ou <a href="https://help.tableau.com/current/blueprint/pt-br/bp_license_types.htm#tableau-explorer" target="_blank">Explorer</a> (pode publicar) e permissões para editar e salvar pastas de trabalho (<a href="https://help.tableau.com/current/server-linux/pt-br/web_author_who.htm" target="_blank">Linux</a> | <a href="https://help.tableau.com/current/server/pt-br/web_author_who.htm" target="_blank">Windows</a>)</p><p><b>Para enviar dados</b>: baixe o recurso de permissão de dados resumidos <img src="https://help.tableau.com/current/server-linux/pt-br/Img/perms_downloadsumdata_icon.png" alt=""></p><p><b>Para usar um fluxo de trabalho:</b> qualquer função de site</p></td></tr><tr><td>Salesforce</td><td>Edição Essentials, Professional, Enterprise, Performance, Unlimited ou Developer (consulte <a href="https://help.salesforce.com/s/articleView?id=sf.overview_edition.htm&amp;type=5" target="_blank">Edições do Salesforce</a>)</td><td><p><b>Para criar ou editar um fluxo:</b><a href="https://help.salesforce.com/s/articleView?id=sf.retail_task_admin_permission_flow.htm&amp;type=5" target="_blank">Gerenciar permissões de fluxo</a></p><p><b>Para usar um fluxo:</b><a href="https://help.salesforce.com/s/articleView?id=sf.retail_task_admin_permission_flow.htm&amp;type=5" target="_blank">Permissão Executar fluxos</a> ou <a href="https://help.salesforce.com/s/articleView?id=sf.user_fields.htm&amp;type=5" target="_blank">configuração de Usuário de fluxo na página de detalhes do usuário</a> ou <i>substituir o comportamento padrão e restringir o acesso a perfis habilitados ou configuração de conjuntos de permissões</i> no nó de fluxo (consulte <a href="https://help.salesforce.com/s/articleView?id=sf.flow_distribute_security.htm&amp;type=5" target="_blank">Como funciona a segurança de fluxo?</a>)</p></td></tr></tbody></table>

## Requisitos de implantação para Ações externas

Para usar a extensão de fluxo de trabalho Ações externas, o administrador do Salesforce deve [criar um aplicativo conectado](https://help.salesforce.com/s/articleView?id=sf.connected_app_create.htm) no Salesforce para Tableau Server.

Além disso, o domínio do site do Tableau Server ou do Tableau Cloud onde a extensão será implantada deve ser adicionado à [lista de permissões do Salesforce Cross-Origin Resource Sharing (CORS)](https://help.salesforce.com/s/articleView?id=sf.extend_code_cors.htm) .

## Habilitar ou desabilitar Ações externas

No Tableau 2022.3 e posteriores, o recurso do Ações externas do Tableau é ativado por padrão.Para desativar o recurso, você pode usar a interface de linha de comando (CLI) do Tableau Services Manager (TSM) ou configure as configurações de nível de site.

### Usar a CLI do TSM

[Use a CLI do TSM](https://help.tableau.com/current/server/pt-br/tsm.htm) para definir o valor para a chave de configuração `vizqlserver.workflow_objects_enabled` para `tsm configuration set -k vizqlserver.workflow_objects_enabled -v false`.

Depois de alterar o valor da chave de configuração, certifique-se de aplicar a alteração usando o comando `tsm pending-changes apply`.Se as alterações pendentes exigirem uma reinicialização do servidor, o comando `pending-changes apply` exibirá um prompt para que você saiba que ocorrerá uma reinicialização.Esse prompt será exibido mesmo que o servidor esteja parado, porém, nesse caso, não há reinicialização.Cancele o prompt com a opção `--ignore-prompt`, mas ela não altera o comportamento de reinicialização.Se as alterações não exigirem uma reinicialização, elas serão aplicadas sem um prompt.Para obter mais informações, consulte [tsm pending-changes apply](https://help.tableau.com/current/server/pt-br/cli_pending-changes.htm#pending-changes-apply).

### Modificar configurações no nível do site

Para obter mais informações sobre como personalizar as configurações de nível de site no Tableau Server, consulte [Referência de configurações de site](https://help.tableau.com/current/server/pt-br/sites_add.htm).