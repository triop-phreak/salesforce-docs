---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 81b4c4241bea80c18ea158c46f2af32183a8a7b8e12d79b516661f560ab44ccb
title: Introdução ao Tableau Cloud+
collection: tableau
version: current
locale: pt-br
portal_url: https://docs.salesforce.com/tableau/current/pt-br/online/to_tab_cloud_plus_get-started.md
canonical_url: https://help.tableau.com/current/online/pt-br/to_tab_cloud_plus_get-started.htm
source_site: help.tableau.com
content_type: documentation
content_hash: f9b2602267ff44e67f342d2a7609093bce74706e0aea8d8719c7ee23570f5f36
description: Get started with Tableau Cloud+ edition features.
products:
  - Tableau Cloud
---
[Pular para o conteúdo principal](#main-content)

# Introdução à edição Tableau Cloud+

A edição Tableau Cloud+ está disponível para o Tableau Cloud. É feita sob medida para a adoção completa de análises de autoatendimento baseadas em IA. Abrange recursos premium adaptados para implantações maiores ou mais complexas, como funcionalidade premium de IA com o Tableau Agent, limite de 50 sites, Release Preview e Premier Success para Tableau Cloud.

A edição Tableau Cloud+ inclui alguns recursos que exigem configuração, e este tópico descreve o que você precisa fazer para cada um deles. Alguns são exclusivos do Tableau Cloud+, enquanto outros são compartilhados com outras edições do Tableau Cloud. Alguns exigem configuração no Salesforce.

Os passos iniciais dependem do tipo de cliente que você é:

- Novos clientes do Tableau
    
    Como novo cliente do Tableau Cloud, você deve se familiarizar com o Tableau Cloud antes de explorar os recursos exclusivos da edição Tableau Cloud+. Consulte [Introdução](https://help.tableau.com/current/online/pt-br/to_get_started.htm) e [Sobre a edição Tableau Cloud+](https://help.tableau.com/current/online/pt-br/to_tab_cloud_plus_features.htm) para começar, siga as etapas de configuração abaixo.
- Clientes existentes do Tableau Cloud
    
    Para clientes existentes do Tableau Cloud que atualizarem para o Tableau Cloud+, há pouco a fazer em relação à “migração”. Seus sites existentes permanecem (não há necessidade de “migrá-los”), mas os recursos exclusivos do Tableau Cloud+ requerem alguma configuração.

## Configurar o Tableau Cloud e o Salesforce para recursos do Tableau Cloud+

Esses recursos do Tableau Cloud+ exigem configuração antes que você possa usá-los:

- **Tableau Pulse**: [Configurar seu site para o Tableau Pulse](https://help.tableau.com/current/online/pt-br/pulse_set_up.htm) (**Observação:** certifique-se de habilitar os resumos das principais métricas do Tableau Pulse, descritos no mesmo tópico, aqui: [IA no Tableau para Tableau Pulse](https://help.tableau.com/current/online/pt-br/pulse_set_up.htm#tableau-ai).)
- **Tableau Agent** em Prep, Catalog e Criação de Web: [Ative a IA no seu site do Tableau Cloud](https://help.tableau.com/current/online/pt-br/setup_tabAI_site_setting.htm) para habilitar o Tableau Agent.
    
    Isso requer configuração em cada site do Tableau Cloud _e_ em uma organização do Salesforce que tenha a IA generativa do Einstein configurada. Também requer uma instância do Data 360.
    
    - Uma instância Data 360 é fornecida aos clientes do Tableau Cloud+ que não têm uma.
    - Para os que não têm uma edição no nível Enterprise ou uma organização Salesforce superior, uma será fornecida como parte da licença do Tableau Cloud+.
- **Data 360:** Para configurar o Data 360, defina um usuário administrador e ative o Data 360 em: [Etapa 2: configurar um usuário do arquiteto do Data Cloud](https://help.tableau.com/current/online/pt-br/setup_tabAI_site_setting.htm#setup_dc_permissions).

Os seguintes recursos não são exclusivos do Tableau Cloud+, mas fornecem funcionalidades adicionais importantes na sua instância do Tableau Cloud:

- **Gestão de Dados**: [Sobre Data Management](https://help.tableau.com/current/online/pt-br/dm_overview.htm) (vem com um bloco de recursos. Para obter mais informações, consulte [Blocos de recursos](https://help.tableau.com/current/online/pt-br/to_resource_blocks.htm)).
- **Advanced Management**: [Sobre o Tableau Advanced Management no Tableau Cloud](https://help.tableau.com/current/online/pt-br/itm_intro.htm)
- **Gerenciador de nuvem do Tableau**: gerencie vários sites do Tableau Cloud usando o TCM. Clientes do Tableau Cloud+ tem até 50 sites. Para obter mais detalhes sobre TCM, consulte [Usar o Tableau Cloud Manager](https://help.tableau.com/current/online/pt-br/cloud_manager_intro.htm).
- [Sucesso Premier](https://www.salesforce.com/services/success-plans/overview/premier-success-plans/): obtenha o máximo valor do Tableau com orientação especializada e suporte rápido.
- [e-Learning (aprendizagem eletrônica)](https://www.tableau.com/pt-br/learn/training/elearning): aprenda o Tableau no seu próprio ritmo usando cursos on-line individualizados.