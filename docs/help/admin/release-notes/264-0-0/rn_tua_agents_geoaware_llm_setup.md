---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 63222984a6ff443931eb10e70938cbf07eda51492cf8627fed99f66f09f997b0
title: Tableau Agent Respects Settings for In-Region Model Routing and Model Providers in Einstein Setup
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/release-notes/264-0-0/rn_tua_agents_geoaware_llm_setup.md
canonical_url: https://help.salesforce.com/s/articleView?id=release-notes.rn_tua_agents_geoaware_llm_setup.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 87286e103ed110af59d24337f5a61405e6aa3abdab5a1dd0162af1c24a14127d
description: To meet regulatory and compliance requirements, Salesforce and Tableau Next administrators can limit routing for LLM model providers to the customer region. They also can control which LLM model providers are enabled in Einstein Setup.
products:
  - Cross Cloud
release: "264"
---
# Tableau Agent Respects Settings for In-Region Model Routing and Model Providers in Einstein Setup

To meet regulatory and compliance requirements, Salesforce and Tableau Next administrators can limit routing for LLM model providers to the customer region. They also can control which LLM model providers are enabled in Einstein Setup.

Tableau Agent for conversational analytics in Tableau Next respects the Enable In-Region Model Requests Only and the Configure Model Providers settings in Einstein Setup.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-release-notes-salesforce_release_notes-264-0-0-production-enus/955932c5-3443-48ff-aa3e-90e2abd18fac/images/icon_note.png)

Note This release note refers to Tableau Agent based on the Analytics and Visualization V2 template, which uses the Data Analysis subagent.

When **Enable In-Region Model Requests Only** is turned on, the agent processes requests in the designated region only and won't fallback to other regions. For more information, see [Geo-Aware LLM Request Routing on the Einstein Generative AI Platform](https://help.salesforce.com/s/articleView?id=ai.generative_ai_platform_geo_aware_routing.htm&type=5&language=en_US).

The **Configure Model Providers** settings in Einstein Setup controls which Large Language Model (LLM) providers are allowed (or not allowed) for an org. For more information, see [Manage Model Provider Access](https://help.salesforce.com/s/articleView?id=ai.generative_ai_model_provider.htm&type=5&language=en_US).

**Where:** This change applies to Tableau Next in Enterprise, Performance, and Unlimited editions, and Agentforce and Einstein Generative AI.

**Who:** Admins and users with required permissions for Einstein Setup.

**How:**

- In Einstein Setup, turn on **Enable In-Region Model Requests Only**. This setting ensures that Tableau Agent for conversational analytics uses only approved regional model providers for queries. For more information, see [Geo-Aware LLM Request Routing on the Einstein Generative AI Platform](https://help.salesforce.com/s/articleView?id=ai.generative_ai_platform_geo_aware_routing.htm&type=5&language=en_US).
    
    ![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-release-notes-salesforce_release_notes-264-0-0-production-enus/955932c5-3443-48ff-aa3e-90e2abd18fac/images/icon_note.png)
    
    Note The Enable In-Region Model Requests Only setting can affect which models are available to the agent. If this setting is turned on and the LLM Model Selection Response Model type in Tableau Next Agent Settings needs to use a model that isn't available, the agent may not be able to respond to questions. To allow the agent to access an out-of-region model, a Salesforce admin must turn off Enable In-Region Model Requests Only in Einstein Setup.
- In Einstein Setup, under **Configure Model Providers**, select the LLM providers that you want to allow or not allow for your org. For more information, see [Manage Model Provider Access](https://help.salesforce.com/s/articleView?id=ai.generative_ai_model_provider.htm&type=5&language=en_US).
    
    ![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-release-notes-salesforce_release_notes-264-0-0-production-enus/955932c5-3443-48ff-aa3e-90e2abd18fac/images/icon_note.png)
    
    Note If the **LLM Model Selection Response Model** type in Tableau Next Agent Settings needs to use a model that isn't enabled in Einstein Setup > Configure Model Providers, the agent may not be able to answer questions. To allow the agent to access the model, a Salesforce admin must turn on all Open AI and Anthropic models under Configure Model Providers in Einstein Setup.