---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 89d200ecd8391b41834a757fdc94183aa4533837c922ba1de47d647e07b1f0b5
title: "Etapa 4: ativar recurso de IA do Tableau Next"
collection: tableau
version: current
locale: pt-br
portal_url: https://docs.salesforce.com/tableau/current/pt-br/tableau-next/tableau_next_setup_guide_enable_tua_ai.md
canonical_url: https://help.tableau.com/current/tableau-next/pt-br/tableau_next_setup_guide_enable_tua_ai.htm
source_site: help.tableau.com
content_type: documentation
content_hash: 09e38e45e532c9089637cf20bcbb0fa3dbb0b9b549e383e166f38054f0137b9b
description: "Step 4 of Tableau Next setup: enable Tableau Next AI features and Agentforce for Analytics."
products:
  - Tableau Next
---
[Pular para o conteúdo principal](#main-content)

# Etapa 4: ativar recurso de IA do Tableau Next

> [!WARNING]
> 
> A partir de 14 de outubro de 2025, o Data Cloud foi renomeado como Data 360. Durante essa transição, você pode ver referências a Data Cloud em nosso aplicativo e documentação. Embora o nome seja novo, a funcionalidade e o conteúdo permanecem inalterados.

**Quem faz essa etapa?** Tableau Next Admin, administrador do Slack

**Sobre esta etapa:** embora opcionais, esses recursos são parte integrante do Tableau Next.

## Configurar o Agentforce for Analytics

**Por quê:** o Agentforce for Analytics inclui vários recursos úteis. O Data Pro ajuda você a criar e refinar campos calculados no Tableau Next. O Semantic Model Curation ajuda você a obter sugestões de relacionamento e criar relacionamentos na Semântica do Tableau. Concierge: o Analytics Q&A permite que você faça perguntas para explorar seus dados no painel do Agentforce (em uma página de detalhes de métricas ou em uma exibição de painel). Para obter uma visão geral mais detalhada do Agentforce para análise e configuração, consulte [Agentforce for Analytics](https://help.salesforce.com/s/articleView?id=analytics.tua_ai.htm) na ajuda do Tableau Next.

Esta etapa tem quatro partes.

Como fazer

### Ativar o Agentforce para Analytics

1. Em Configuração, na caixa Busca rápida, digite `Tableau Next` e selecione Tableau Next Recursos.
2. Ative o Agentforce for Analytics.
3. Ative os recursos do agente:
    
    1. Concierge: Analytics Q&A: inclui o subagente Data Analysis
    2. Data Pro - Criação de modelo semântico: inclui o subagente Data Pro - Preparação e modelagem
    3. Inspetor: Alertas proativos: inclui o subagente Data Alert Management

### Criar um agente com o modelo de análise e visualização

O Tableau Next Admin precisa criar esse agente apenas uma vez.

1. Adicione o conjunto de permissões ao usuário Tableau Next Admin.
    
    1. Em Configuração, na caixa Busca rápida, digite e selecione Usuários.
    2. Selecione um usuário e clique em Atribuições do conjunto de permissões.
    3. Clique em Editar atribuições.
    4. Selecione um conjunto de permissões do Tableau Next para esse usuário. Para obter informações sobre conjuntos de permissões do Tableau Next, consulte [Atribuir conjuntos de permissões do Data 360 e do Tableau Next aos usuários](https://help.tableau.com/current/tableau-next/pt-br/tableau_next_setup_guide_configure_data_cloud.htm#Assign).
    5. Selecione o conjunto de permissões do Arquiteto do Data Cloud e clique em Adicionar.
    6. Selecione o conjunto de permissões do Administrador do Tableau Next e clique em Adicionar.
    7. Salve seu trabalho.
2. Crie um Analytics and Visualization Agent e adicione os subagentes Data Analysis e Semantic Model Curation.
    
    1. Em Configuração, na caixa Busca rápida, digite Agent e selecione Agentforce Agents.
    2. Clique em New Agent.
    3. Selecione Create from a Template, selecione o modelo Análise e visualização e clique em Next.
    4. Revise os subagentes e as ações do agente que acompanham seu modelo.
    5. Adicionar subagentes:
        
        1. Análise de dados: inclui a ação Analisar dados
        2. Data Pro - Preparação e Modelagem: inclui as ações Criar campo calculado e Criar modelo de dados semântico
        3. Gerenciamento de alertas de dados: inclui a ação Criar alerta de dados
        
        Os subagentes que você adicionou são atribuídos ao seu agente e visíveis no painel Subagents no Agentforce Builder.
    6. Clique em Avançar.
    7. Defina as configurações do seu agente, como [mensagens do sistema](https://help.salesforce.com/s/articleView?id=ai.copilot_setup_system_messages.htm) e [configurações de idioma](https://help.salesforce.com/s/articleView?id=ai.copilot_setup_tone.htm). Essas configurações determinam como os agentes se comportam e se apresentam nas conversas.
    8. Selecione uma fonte de dados para fundamentar as respostas do seu agente com a ação Answer Questions with Knowledge e clique em Create. Consulte [Atribuir uma biblioteca de dados ao seu agente para](https://help.salesforce.com/s/articleView?id=ai.agent_setup_data_sources.htm) obter mais informações.
    9. Teste seu agente no Agentforce Builder para confirmar se ele tem o desempenho esperado e [atende aos seus padrões de segurança](https://help.salesforce.com/s/articleView?id=ai.service_agent_secure_actions.htm).
    10. Quando estiver pronto, [ative seu agente](https://help.salesforce.com/s/articleView?id=ai.copilot_setup_activate_deactivate.htm).
3. Crie um novo conjunto de permissões ou perfil para acesso do agente.
    
    Você pode criar conjuntos de permissões ou perfis para controlar quais usuários podem acessar seu novo Analytics and Visualization Agent. Se você já tiver um conjunto de permissões que funcionará para o Analytics and Visualization Agent, não será necessário criar um novo.
    
    Para criar um novo conjunto de permissões:
    
    1. Em Configuração, na caixa Busca rápida, digite e selecione Conjuntos de permissões.
    2. Clique em Novo.
    3. Insira as informações do conjunto de permissões.
    4. Adicione as permissões e configurações necessárias ao conjunto de permissões. Para obter mais informações, consulte [Criar conjuntos de permissões](https://help.salesforce.com/s/articleView?id=platform.perm_sets_create.htm) e [Configurar permissões e acesso em conjuntos de permissões](https://help.salesforce.com/s/articleView?id=platform.perm_sets_permissions_access.htm) na Ajuda do Salesforce.
4. Dê acesso ao agente.
    
    1. Em Configuração, na caixa Busca rápida, digite `Agents` e, em seguida, selecione Agentforce Agents.
    2. Na página Agentforce Agents Setup, clique no nome do seu agente para abrir a página de detalhes.
    3. Na página de detalhes do agente, selecione a guia Agent Access.
    4. A guia Agent Access aparece apenas para Agentforce Employee Agents.
    5. Em Permission Sets with Agent Access, clique em Add.
    6. Procure o conjunto de permissões que você criou na etapa anterior.
    7. Clique em Adicionar.

O agente é atribuído aos conjuntos de permissões selecionados. Agora você pode visualizar o acesso atualizado na guia Agent Access.

Para obter mais informações, consulte [Gerenciar o acesso ao Employee Agent](https://help.salesforce.com/s/articleView?id=ai.agent_manage_aea_access.htm). Para obter a lista completa de recursos de agentes, incluindo recursos opcionais de camada semântica, consulte a seção Ativar Agentforce for Analytics em [Configurar o Agentforce for Analytics](https://help.salesforce.com/s/articleView?id=analytics.tua_admin_enable_agentforce_templates.htm).

Com essas etapas concluídas, os usuários podem selecionar o agente e escolher o novo agente do Agentforce no Tableau Next.

![O menu suspenso Einstein Copilot é aberto e o menu Select Agent tem Analytics and Visualization destacado.](/tableau/current/pt-br/tableau-next/pt-br/Img/tabnext_select_agent.png)

Saiba mais: [Configurar o Agentforce for Analytics](https://help.salesforce.com/s/articleView?id=analytics.tua_admin_enable_agentforce_templates.htm)

## Habilitar a IA semântica

Por quê: necessário para modelagem assistida por IA na Semântica do Tableau, que inclui Criar uma ação de campo calculado com o Agentforce.

Como fazer

1. No Tableau Next, clique em Administração e, em seguida, clique em Configurações.
2. Na página Geral, habilite uma das seguintes opções:
    
    - IA semântica integrada: isso acelera e simplifica a criação e manutenção de modelos semânticos.
    - Otimização de IA de modelo semântico (Beta): permite verificações automatizadas em modelos de dados semânticos para detectar oportunidades de otimização. Essa ferramenta apresenta problemas com resoluções guiadas para melhorar a qualidade e a confiabilidade do modelo para agentes e análises baseados em IA.
    - Gerador de descrição semântica (Beta): ele elabora descrições para suas entidades de modelo semântico com IA. Descrições precisas aumentam a precisão da resposta do agente. Certifique-se de revisar e editar as sugestões antes de salvar.
    - Calibragem de Q&A (Beta): você pode acessar essa ferramenta no Tableau Next para testar perguntas no Concierge e, em seguida, verificar e dimensionar os resultados.

## Concluído!

Parabéns! Você configurou o Tableau Next com recursos eficientes e descritivos para análise no fluxo de seu trabalho.

_Continue com a_ [Etapa 5: configurar e gerenciar resumos de informações de métricas e Slack](https://help.tableau.com/current/tableau-next/pt-br/tableau_next_setup_guide_slack_insights.htm)

## Recursos

- [Configurar o Agentforce for Analytics](https://help.salesforce.com/s/articleView?id=analytics.tua_admin_enable_agentforce_templates.htm)
- [Criar um agente de um modelo Agentforce Employee Agent](https://help.salesforce.com/s/articleView?id=ai.agent_employee_agent_setup.htm)
- [Crie um campo calculado com o Einstein](https://help.salesforce.com/s/articleView?id=analytics.tua_data_sdm_calc_fields_create_ai.htm)
- [Sugestões de relacionamentos](https://help.salesforce.com/s/articleView?id=analytics.tua_data_sdm_suggest_rel.htm)
- Concierge: Analytics Q&A em [Limitações](https://help.salesforce.com/s/articleView?id=analytics.tua_metric_analytics_qa_limitations.htm) e [Práticas recomendadas](https://help.salesforce.com/s/articleView?id=analytics.tua_metric_analytics_qa_bp.htm) do Tableau Next
- [Gerenciar o acesso ao Employee Agent](https://help.salesforce.com/s/articleView?id=ai.agent_manage_aea_access.htm)