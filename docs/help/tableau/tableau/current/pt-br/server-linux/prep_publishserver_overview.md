---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 50dda90e1c6e8f6eedaca27f353e432934553f85d0ce10601c9095c6edf19bfc
title: Tableau Prep Conductor
collection: tableau
version: current
locale: pt-br
portal_url: https://docs.salesforce.com/tableau/current/pt-br/server-linux/prep_publishserver_overview.md
canonical_url: https://help.tableau.com/current/server-linux/pt-br/prep_publishserver_overview.htm
source_site: help.tableau.com
content_type: documentation
content_hash: c02565f9bffa1b5d01d4659385939b369974945be0f4462bda0e41e07e0ce120
description: Overview of Tableau Prep Conductor scheduling and tracking on Tableau Server.
products:
  - Tableau Prep
  - Tableau Server
  - Tableau Data Management
---
[Pular para o conteúdo principal](#main-content)

# Tableau Prep Conductor

O Tableau Prep Conductor permite que você aproveite a funcionalidade de agendamento e rastreamento disponível no Tableau Server para executar seus fluxos automaticamente para atualizar a saída do fluxo. O Tableau Prep Conductor faz parte do Data Management do Tableau apresentado no Tableau Server versão 2019.1 e deve ser ativado para agendar seus fluxos para execução.

Para obter mais informações sobre o processo do Tableau Prep Conductor no Tableau Server, consulte [Tableau Prep Conductor](https://help.tableau.com/current/server-linux/pt-br/server_process_prep_conductor.htm)

**Observação**: a partir da versão 2020.4, a licença Data Management é necessária para executar fluxos em uma agenda e ao usar a API REST para executar fluxos.  
Data Management não é mais necessário para publicar fluxos e executá-los manualmente na Web e, como Criador, criar e editar fluxos diretamente no seu servidor.  

Os fluxos criados no Tableau Prep Builder devem ser publicados no Tableau Server antes que eles possam ser programados para serem executados.

Publicar fluxos é semelhante a publicar fontes de dados e pastas de trabalho com o Tableau Desktop. Você pode colocar arquivos em pacotes com o fluxo ou especificar uma conexão direta com as fontes de dados para atualizar a entrada do fluxo à medida que os dados são alterados. Se seu fluxo se conectar a bancos de dados, especifique o tipo de autenticação e defina credenciais para acessar os dados.

Você também pode publicar um fluxo para compartilhá-lo com outras pessoas ou continuar editando-o na Web. Por exemplo, publique um fluxo incompleto para o Tableau Server e abra o fluxo na Web no modo Editar para continuar trabalhando nele. Você também pode criar um fluxo apenas com etapas de entrada (que estão configuradas corretamente) e compartilhá-lo com colegas de trabalho, que podem fazer o download do fluxo para seus computadores e criar e publicar os próprios fluxos.

Para que os fluxos sejam executados, eles devem incluir etapas de saída e não ter erros ou recursos incompatíveis. Para obter mais informações sobre como publicar um fluxo, consulte [Publicar um fluxo para o Tableau Server ou Tableau Cloud](https://help.tableau.com/current/prep/pt-br/prep_conductor_publish_flow.htm). Para obter mais informações sobre incompatibilidade, consulte [Compatibilidade de versão com Tableau Prep](https://help.tableau.com/current/prep/pt-br/prep_conductor_compatibility.htm) .

Manter o controle da integridade de seus fluxos é fácil. Se um fluxo não funcionar devido a erros, como um cálculo inválido ou uma falha de conexão, você pode corrigir o erro imediatamente em Tableau Server. Você pode editar a conexão ou editar o fluxo para corrigir o erro e, em seguida, republicá-lo para continuar de onde parou.

A tabela a seguir mostra os recursos de gerenciamento de fluxo que estão disponíveis com e sem o Data Management e Tableau Prep Conductor habilitado.

<table style="width: 100%;" class="simple-table"><colgroup><col><col></colgroup><tbody><tr><th><span class="mc-variable Variables.DM_sku variable">Data Management</span> com Tableau Prep Conductor habilitado</th><th>Sem <span class="mc-variable Variables.DM_sku variable">Data Management</span></th></tr><tr><td><ul><li><p>Visualize e monitore os detalhes sobre seu fluxo, incluindo atividades recentes nas páginas de <span class="uicontrol">Conteúdo.</span></p></li><li><p>Edite seu fluxo (começando na versão 2020.4).</p></li><li><p>Visualize os resultados das execuções do fluxo e quaisquer erros na guia <span class="uicontrol">Histórico de execuções</span>.</p></li><li><p>Use <span class="uicontrol">Exibições administrativas</span> para monitorar a atividade do servidor e do site, incluindo uma nova visualização que rastreia o histórico de desempenho do fluxo.</p></li><li><p>Execute fluxos usando a API REST.</p></li><li><p>Visualize alertas detalhados para execuções de fluxo com falha.</p></li><li><p>Configure alertas de notificação por e-mail para enviar e-mails aos proprietários de fluxo notificando-os quando o fluxo falhou ao executar e por quê.</p><p>Para obter mais informações sobre como configurar alertas, <a href="https://help.tableau.com/current/server/pt-br/prep_conductor_monitor_flow.htm">Monitorar a integridade e o desempenho do fluxo</a>.</p></li></ul></td><td><ul><li><p>Visualize os detalhes sobre seu fluxo, incluindo atividades recentes nas páginas de <span class="uicontrol">Conteúdo.</span></p></li><li><p>Edite seu fluxo (começando na versão 2020.4).</p></li><li><p>Visualize e edite suas conexões na guia <span class="uicontrol">Conexões</span>.</p></li></ul></td></tr></tbody></table>

## Habilitação do Tableau Prep Conductor no Tableau Server

Antes de começar a publicar fluxos no Tableau Server, há configurações no nível do servidor e do site que você deve definir ou verificar para preparar o Tableau Server para permitir a publicação, agendamento e monitoramento de fluxos.

Consulte os tópicos a seguir para compreender o licenciamento do Tableau Prep Conductor e saiba como habilitá-lo:

- [Habilitar e configurar o Tableau Prep Conductor no Tableau Server](https://help.tableau.com/current/server-linux/pt-br/prep_conductor_config_server_overview.htm): este tópico fornece instruções detalhadas sobre como habilitar e configurar o Tableau Prep Conductor, além de como preparar o Tableau Server para permitir a publicação, o agendamento, o gerenciamento e a preservação de fluxos.
- [Licença Data Management](https://help.tableau.com/current/server-linux/pt-br/dm_license.htm)

## Outros artigos nesta seção