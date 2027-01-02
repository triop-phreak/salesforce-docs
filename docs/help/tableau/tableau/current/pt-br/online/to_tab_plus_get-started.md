---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: d79130caf8e261c703293bae3500a8cd09863845c56852aec0655881bd548ba6
title: Introdução ao Tableau+ Bundle
collection: tableau
version: current
locale: pt-br
portal_url: https://docs.salesforce.com/tableau/current/pt-br/online/to_tab_plus_get-started.md
canonical_url: https://help.tableau.com/current/online/pt-br/to_tab_plus_get-started.htm
source_site: help.tableau.com
content_type: documentation
content_hash: e533230151116b10b2d2fbe4d062f43ad0d3e00bfacb288dca82ad450b2947c7
description: Get started with Tableau+ Bundle features.
products:
  - Tableau Cloud
---
[Pular para o conteúdo principal](#main-content)

# Introdução ao Tableau+ Bundle

O Tableau+ Bundle é um pacote abrangente feito sob medida para a adoção integral de análises via agentes de autoatendimento no Tableau Cloud e Tableau Next. Abrange recursos premium adaptados para implementações maiores ou mais complexas, como Release Preview e um limite de 50 sites, funcionalidade premium de IA como o Tableau Agent e o Premier Success para Tableau Cloud. Com o Tableau+ Bundle, os clientes também têm acesso à primeira plataforma de análise via agentes do mundo, o Tableau Next

O Tableau+ Bundle inclui alguns recursos que exigem configuração, e este tópico descreve o que você precisa fazer para cada um deles. Alguns são exclusivos do Tableau+ Bundle, enquanto outros são compartilhados com edições do Tableau Cloud. Alguns exigem configuração no Salesforce.

Os passos iniciais dependem do tipo de cliente que você é:

- Novos clientes do Tableau
    
    Como novo cliente do Tableau Cloud, você deve se familiarizar com o Tableau Cloud antes de explorar os recursos exclusivos do Tableau+ Bundle. Consulte [Introdução](https://help.tableau.com/current/online/pt-br/to_get_started.htm) e [Sobre o Tableau+ Bundle](https://help.tableau.com/current/online/pt-br/to_tab_plus_features.htm) para começar, siga as etapas de configuração abaixo.
- Clientes existentes do Tableau Cloud
    
    Para clientes existentes do Tableau Cloud que atualizarem para o Tableau+ Bundle, há pouco a fazer em relação à “migração”. Seus sites existentes permanecem (não há necessidade de “migrá-los”), mas os recursos exclusivos do Tableau+ Bundle requerem alguma configuração.

## Configurar o Tableau Cloud e o Salesforce para recursos do Tableau+ Bundle

Esses recursos do Tableau+ Bundle exigem configuração antes que você possa usá-los:

- **Tableau Pulse**: [Configurar seu site para o Tableau Pulse](https://help.tableau.com/current/online/pt-br/pulse_set_up.htm) (**Observação:** certifique-se de habilitar os resumos das principais métricas do Tableau Pulse, descritos no mesmo tópico, aqui: [IA no Tableau para Tableau Pulse](https://help.tableau.com/current/online/pt-br/pulse_set_up.htm#tableau-ai).)
- **Tableau Agent** em Prep, Catalog e Criação de Web: [Ative a IA no seu site do Tableau Cloud](https://help.tableau.com/current/online/pt-br/setup_tabAI_site_setting.htm) para habilitar o Tableau Agent.
    
    Isso requer configuração em cada site do Tableau Cloud _e_ em uma organização do Salesforce que tenha a IA generativa do Einstein configurada. Também requer uma instância do Data 360.
    
    - Uma instância Data 360 é fornecida aos clientes do Tableau+ Bundle que não têm uma.
    - Para os que não têm uma edição no nível Enterprise ou uma organização Salesforce superior, uma será fornecida como parte do Tableau+ Bundle.
- **Data 360** Para configurar o Data 360, defina um usuário administrador e ative o Data 360 em: [Etapa 2: configurar um usuário do arquiteto do Data Cloud](https://help.tableau.com/current/online/pt-br/setup_tabAI_site_setting.htm#setup_dc_permissions).

Os seguintes recursos não são exclusivos do Tableau+ Bundle, mas fornecem funcionalidades adicionais importantes na sua instância do Tableau Cloud:

- **Gestão de Dados**: [Sobre Data Management](https://help.tableau.com/current/online/pt-br/dm_overview.htm) (vem com um bloco de recursos. Para obter mais informações, consulte [Blocos de recursos](https://help.tableau.com/current/online/pt-br/to_resource_blocks.htm)).
- **Advanced Management**: [Sobre o Tableau Advanced Management no Tableau Cloud](https://help.tableau.com/current/online/pt-br/itm_intro.htm)
- **Tableau Cloud Manager (TCM)**: gerencie vários sites do Tableau Cloud usando o TCM. Clientes do Tableau+ Bundle tem até 50 sites. Para obter mais detalhes sobre TCM, consulte [Usar o Tableau Cloud Manager](https://help.tableau.com/current/online/pt-br/cloud_manager_intro.htm).
- [Sucesso Premier](https://www.salesforce.com/services/success-plans/overview/premier-success-plans/): obtenha o máximo valor do Tableau com orientação especializada e suporte rápido.
- [e-Learning (aprendizagem eletrônica)](https://www.tableau.com/pt-br/learn/training/elearning): aprenda o Tableau no seu próprio ritmo usando cursos on-line individualizados.