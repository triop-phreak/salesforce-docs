---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 1d216a7af945a036d88146379958a36f0ad30edbada53ceb4b2dd7e1935b4c5c
title: Meet Service Assistant
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/service/264-0-0/sp_prod_basics.md
canonical_url: https://help.salesforce.com/s/articleView?id=service.sp_prod_basics.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 35d3875e13eb7ce05a158d0b1d4f248d01d5c15b51c07fee8e9831aba6874946
description: Service Assistant is a proactive Agentforce agent that helps service reps resolve cases, messaging sessions, and voice calls faster with record summaries and real-time, step-by-step resolution guidance.
products:
  - Service Cloud
  - Service Intelligence
release: "264"
---
# Meet Service Assistant

Service Assistant is a proactive Agentforce agent that helps service reps resolve cases, messaging sessions, and voice calls faster with record summaries and real-time, step-by-step resolution guidance.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;"><a href="https://help.salesforce.com/s/articleView?id=service.einstein_service_intro.htm&amp;language=en_US" target="_blank">View supported editions</a>.</td></tr></tbody></table>

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-service-support_intelligence-264-0-0-production-enus/df6f539c-b2f1-454f-96c8-c132a9005e49/images/icon_note.png)

Note Service Assistant currently supports the [legacy Agentforce Builder](https://help.salesforce.com/s/articleView?id=ai.agent_builder_explore.htm&language=en_US&type=5). Starting December 2, 2026, you build and manage Service Assistant agents in the new Agentforce Builder, and you can migrate your existing agents from the legacy builder. Existing agents stay available in the legacy builder until we announce the end of support. See [Service Assistant Agent Migration FAQ](https://help.salesforce.com/s/articleView?id=service.sp_faq_nga.htm&release=264.0.0&type=5 "Get answers to common questions about who needs to migrate Service Assistant agents, what the migration tool changes, and how to test and activate migrated agents. Migration is available starting December 2, 2026.").

Service Assistant is a proactive AI agent on the case, messaging session, and voice call record pages that guides service reps through issue resolution. Instead of digging through company documents and knowledge articles to figure out how to resolve a record, service reps get AI-generated record summaries and step-by-step resolution guidance, known as service plans. Service Assistant surfaces this guidance in the Service Assistant Lightning web component that shows as a panel on the record page.

Service Assistant builds the service plan from your company data, so the guidance is fully grounded in multiple sources, such as the record data, subagents and instructions, agent actions, and knowledge articles from Agentforce Data Libraries. With a dynamic plan, Service Assistant monitors the record in real time and adapts the guidance as the record changes.

Beyond the service plan, Service Assistant offers optional capabilities, such as Case Catch-Up & Insights and Service Replies, that give service reps more resolution assistance.

![Service plan example](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-service-support_intelligence-264-0-0-production-enus/df6f539c-b2f1-454f-96c8-c132a9005e49/support_intelligence/images/service_planner/sp_plans_ov.png)

Get to know Service Assistant before you set it up. The following sections describe the permissions and licenses you need, key terms to know, the features available for each object, the types of service plans, agent capabilities and record processing, and how billing works. See [Grounding Sources](https://help.salesforce.com/s/articleView?id=service.sp_comps.htm&language=en_US) for reference guidance on all the sources used to ground Service Assistant in your company data.

- **[Permissions and Licensing for Service Assistant](https://help.salesforce.com/s/articleView?id=service.sp_permissions.htm&release=264.0.0&type=5)**  
    Specific permissions are required to access and use Service Assistant.
- **[Service Assistant Billing and Consumption](https://help.salesforce.com/s/articleView?id=service.sp_billing.htm&release=264.0.0&type=5)**  
    Service Assistant is a consumption-based product that uses Flex Credits and Data 360 credits. Feature consumption and billing differ between the Agentforce for Service and Einstein for Service licenses. Consumption also varies depending on the plan type you use and the features you turn on for each plan type.
- **[Service Assistant Key Terms and Concepts](https://help.salesforce.com/s/articleView?id=service.sp_glossary.htm&release=264.0.0&type=5)**  
    Review key terms and concepts used throughout the documentation.
- **[Service Assistant Overview](https://help.salesforce.com/s/articleView?id=service.sp_ov.htm&release=264.0.0&type=5)**  
    Learn about Service Assistant, it’s capabilities, and the experiences is to help service reps resolve a case, messaging, voice records.
- **[Service Assistant Features Overview](https://help.salesforce.com/s/articleView?id=service.sp_features.htm&release=264.0.0&type=5)**  
    Review the feature overviews as a quick reference to learn what general features Service Assistant supports and the features specific to Service Assistant for Case, Messaging, and Voice.
- **[Service Assistant Capabilities](https://help.salesforce.com/s/articleView?id=service.sp_capability.htm&release=264.0.0&type=5)**  
    Extend Service Assistant with optional capabilities that give service reps more resolution assistance in the component in addition to a service plan.
- **[Service Assistant Frequently Asked Questions](https://help.salesforce.com/s/articleView?id=service.sp_faq.htm&release=264.0.0&type=5)**  
    Review frequently asked questions about Service Assistant.
- **[General Considerations for Service Assistant](https://help.salesforce.com/s/articleView?id=service.sp_considerations_general.htm&release=264.0.0&type=5)**  
    Review functionality, grounding, agent, and language considerations for Service Assistant.
- **[Operational Considerations for Service Assistant](https://help.salesforce.com/s/articleView?id=service.sp_considerations_ops.htm&release=264.0.0&type=5)**  
    Review the Adaptive Experience and the operational changes that most affect how you set up and run Service Assistant.