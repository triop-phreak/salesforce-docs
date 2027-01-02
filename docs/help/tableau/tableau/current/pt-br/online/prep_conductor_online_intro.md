---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 4dda970fe0e55055f4f8ae02731d8c623becabf55fb282065490164aaab5a70b
title: Tableau Prep Conductor
collection: tableau
version: current
locale: pt-br
portal_url: https://docs.salesforce.com/tableau/current/pt-br/online/prep_conductor_online_intro.md
canonical_url: https://help.tableau.com/current/online/pt-br/prep_conductor_online_intro.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 9a0dbb48136d700e51d9e54a9486d5c69cd1068a160c896d7ec44d4e56b48bd2
description: Overview of Tableau Prep Conductor scheduling and tracking on Tableau Cloud.
products:
  - Tableau Cloud
---
[Pular para o conteúdo principal](#main-content)

# Tableau Prep Conductor

O Tableau Prep Conductor permite que você aproveite a funcionalidade de agendamento e rastreamento disponível no Tableau Cloud para executar seus fluxos automaticamente para atualizar a saída do fluxo. O Tableau Prep Conductor faz parte do Data Management e precisa ser ativado para agendar seus fluxos para execução.

**Observação**: o Data Management só é necessário se você planeja executar fluxos em uma agenda ou configurar notificações por e-mail. Você não precisa da licença do Data Management para publicar fluxos e executá-los manualmente na web. Como Creator, você também pode criar e editar fluxos diretamente em seu servidor. Para obter mais informações sobre os fluxos de criação na Web, consulte [Tableau Prep na Web](https://help.tableau.com/current/online/pt-br/prep_web_auth.htm).

Os fluxos criados no Tableau Prep Builder devem ser publicados no Tableau Cloud antes que eles possam ser programados para serem executados. A publicação de fluxos é semelhante à publicação de fontes de dados e pastas de trabalho. Você pode colocar arquivos em pacotes com o fluxo ou especificar uma conexão direta com as fontes de dados para atualizar a entrada do fluxo à medida que os dados são alterados. Se seu fluxo se conectar a bancos de dados, especifique o tipo de autenticação e defina credenciais para acessar os dados.

Você também pode publicar um fluxo para compartilhá-lo com outras pessoas ou continuar editando-o na Web. Por exemplo, publique um fluxo incompleto para o Tableau Cloud e abra o fluxo na Web no modo Editar para continuar trabalhando nele. Você também pode criar um fluxo apenas com etapas de entrada (que estão configuradas corretamente) e compartilhá-lo com colegas de trabalho, que podem fazer o download do fluxo para seus computadores e criar e publicar os próprios fluxos.

Para que os fluxos sejam executados, eles devem incluir etapas de saída e não ter erros ou recursos incompatíveis. Para obter mais informações sobre como publicar um fluxo, consulte [Publicar um fluxo para o Tableau Server ou Tableau Cloud](https://help.tableau.com/current/prep/pt-br/prep_conductor_publish_flow.htm). Para obter mais informações sobre incompatibilidade, consulte [Compatibilidade de versão com Tableau Prep](https://help.tableau.com/current/prep/pt-br/prep_conductor_compatibility.htm) .

A tabela a seguir mostra os recursos de gerenciamento de fluxo que estão disponíveis com e sem o Data Management e Tableau Prep Conductor habilitado.

<table style="width: 100%;" class="simple-table"><colgroup><col><col></colgroup><tbody><tr><th><span class="mc-variable Variables.DM_sku variable">Data Management</span> com Tableau Prep Conductor habilitado</th><th>Sem <span class="mc-variable Variables.DM_sku variable">Data Management</span></th></tr><tr><td><ul><li><p>Visualize e monitore os detalhes sobre seu fluxo, incluindo atividades recentes nas páginas de <span class="uicontrol">Conteúdo.</span></p></li><li>Edite seu fluxo (começando na versão 2020.4).</li><li><p>Visualize os resultados das execuções do fluxo e quaisquer erros na guia <span class="uicontrol">Histórico de execuções</span>.</p></li><li><p>Use <span class="uicontrol">Exibições administrativas</span> para monitorar a atividade do servidor e do site, incluindo uma nova visualização que rastreia o histórico de desempenho do fluxo.</p></li><li><p>Execute fluxos usando a API REST</p></li><li><p>Visualize alertas detalhados para execuções de fluxo com falha.</p></li><li><p>Configure alertas de notificação por e-mail para enviar e-mails aos proprietários de fluxo notificando-os quando o fluxo falhou ao executar e por quê.</p><p>Para obter mais informações sobre como configurar alertas, consulte <a href="https://help.tableau.com/current/online/pt-br/prep_conductor_monitor_flow.htm">Monitorar a integridade e o desempenho do fluxo</a>.</p></li></ul></td><td><ul><li><p>Visualize os detalhes sobre seu fluxo, incluindo atividades recentes nas páginas de <span class="uicontrol">Conteúdo.</span></p></li><li><p>Edite seu fluxo (começando na versão 2020.4).</p></li><li><p>Visualize e edite suas conexões na guia <span class="uicontrol">Conexões</span>.</p></li></ul></td></tr></tbody></table>

## Habilitação do Tableau Prep Conductor no Tableau Cloud

Após comprar e licenciar o Data Management, é necessário ativar o Prep Conductor no Tableau Server. Para obter mais informações, consulte [](https://help.tableau.com/current/online/pt-br/prep_conductor_configure_online)[Habilitar o Tableau Prep Conductor no seu site do Tableau Cloud](https://help.tableau.com/current/online/pt-br/prep_conductor_configure_online.htm) e [Licença Data Management](https://help.tableau.com/current/online/pt-br/dm_license.htm)

## Outros artigos nesta seção