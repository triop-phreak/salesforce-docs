---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: e57b9a8a99216b4402c68e5605aec2fb9000e55f474893a90da8460c0a299953
title: Set Up Enterprise Knowledge
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/service/264-0-0/knowledge_ek_setup.md
canonical_url: https://help.salesforce.com/s/articleView?id=service.knowledge_ek_setup.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 1f11dcdaa58769f211c06ba6cef2b3bf316d64dc8a4013d34a593251a113bf50
description: Set up Enterprise Knowledge by using the guided setup on the Enhanced Knowledge Settings page in Setup.
products:
  - Service Cloud
release: "264"
---
# Set Up Enterprise Knowledge

Set up Enterprise Knowledge by using the guided setup on the Enhanced Knowledge Settings page in Setup.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in Lightning Experience. <a href="https://help.salesforce.com/s/articleView?id=service.service_editions_reference.htm&amp;language=en_US" target="_blank">View supported editions</a>.</td></tr></tbody></table>

From Setup, in the Quick Find box, enter Enhanced Knowledge Settings, and then select **Enhanced Knowledge Settings**. The Set Up Enterprise Knowledge section guides you through all the steps required to set up Enterprise Knowledge.

## Step 1: Configure Agentforce Coworker

To enable AI agents to search across your unified internal and external data and summarize information through natural language queries, click **Configure Coworker**. For instructions, see [Turn On Agentforce Coworker](https://help.salesforce.com/s/articleView?id=service.knowledge_ek_aes_setup.htm&type=5&language=en_US).

## Step 2: Enable Enterprise Knowledge

Turn on Enterprise Knowledge.

## Step 3: Set Up Data 360 Connectors and Data Streams

Set up Data 360 Connectors, data streams, harmonization layouts, Data Lake Objects (DLOs), and Unstructured Data Lake Objects (UDLOs). For instructions, see [Content and Knowledge Harmonization](https://help.salesforce.com/s/articleView?id=data.c360_a_harmonize_content_for_consistent_viewing.htm&type=5&language=en_US).

To secure and manage your data and content, you can use Data Governance in Data 360. Learn more in [Data Governance in Data Cloud](https://help.salesforce.com/s/articleView?id=data.c360_a_data_gov_capabilities.htm&type=5&language=en_US).

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-service-support-264-0-0-production-enus/31718fcb-ed98-4ffd-9162-762632f9a202/images/icon_note.png)

Note If you use companion orgs, set up your Data 360 connectors, data streams, and harmonization layouts in your home org.

## Step 4: Set Up Search Index and Query Configuration

To make your content searchable and to show the most relevant information in the search results, configure the search index and query configuration. See [Configure Search Settings to Optimize Your Search Results](https://help.salesforce.com/s/articleView?id=service.knowledge_ek_search_settings.htm&release=264.0.0&type=5 "To improve search results, make your Harmonized Data Model Objects (HDMOs) and Harmonized Unstructured Data Model Objects (HUDMOs) searchable. Then, customize the search query settings to define which fields and content from your data sources are relevant to your knowledge base and search results.").

## Step 5: Add Enterprise Knowledge Component and Related Lists to Lightning Record Pages

Go to the Lightning App Builder to add the Enterprise Knowledge Component and the Enterprise Knowledge Articles Related List to your Lightning Record page. See [Add the Enterprise Knowledge Component to Your Lightning Record Page](https://help.salesforce.com/s/articleView?id=service.knowledge_ek_component.htm&release=264.0.0&type=5 "The Enterprise Knowledge component offers a streamlined search, sourcing information from both Salesforce Knowledge and external harmonized content in Data 360.").

Add Related lists to your Lightning Record page layout. See [Add Related Lists to Your Lightning Record Page](https://help.salesforce.com/s/articleView?id=service.knowledge_ek_add_related_list.htm&release=264.0.0&type=5 "You can add the Enterprise Knowledge Articles related list to show external harmonized content from Data 360 attached to records and the Standard Knowledge Articles related list (formerly Articles related list) to show native Salesforce knowledge articles attached to records.").

## Step 6: Show Agentforce Answers in Enterprise Knowledge Component

To show AI-generated answers from your knowledge articles inside the Enterprise Knowledge component, turn on **Show Agentforce Answers in Enterprise Knowledge Component**. Service reps see suggested answers and the source articles in the component, which helps them resolve cases faster. See [Turn On Agentforce Answers for Enterprise Knowledge](https://help.salesforce.com/s/articleView?id=service.knowledge_ek_agentforce_answers_setup.htm&release=264.0.0&type=5 "Help your service reps resolve cases faster with AI-generated answers surfaced from your Enterprise Knowledge articles, directly inside the Enterprise Knowledge component.").

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-service-support-264-0-0-production-enus/31718fcb-ed98-4ffd-9162-762632f9a202/images/icon_note.png)

Note Agentforce Answers is a paid feature. To understand how charges are applied to your account, see [Agentforce Conversations](https://help.salesforce.com/s/articleView?id=ai.generative_ai_usage_conversations.htm&language=en_US&type=5) and [Flex Credits](https://help.salesforce.com/s/articleView?id=ai.usage_flex_credits.htm&language=en_US&type=5).

- **[Turn On Agentforce Coworker](https://help.salesforce.com/s/articleView?id=service.knowledge_ek_aes_setup.htm&release=264.0.0&type=5)**  
    Turning on Agentforce Coworker is largely done automatically for you. The steps can take a little while to process. If you missed any pre-enablement steps, there's a warning on the Setup page with instructions for completing the steps, and you can't activate Agentforce Coworker until you complete them.
- **[Configure Search Settings to Optimize Your Search Results](https://help.salesforce.com/s/articleView?id=service.knowledge_ek_search_settings.htm&release=264.0.0&type=5)**  
    To improve search results, make your Harmonized Data Model Objects (HDMOs) and Harmonized Unstructured Data Model Objects (HUDMOs) searchable. Then, customize the search query settings to define which fields and content from your data sources are relevant to your knowledge base and search results.
- **[Add the Enterprise Knowledge Component to Your Lightning Record Page](https://help.salesforce.com/s/articleView?id=service.knowledge_ek_component.htm&release=264.0.0&type=5)**  
    The Enterprise Knowledge component offers a streamlined search, sourcing information from both Salesforce Knowledge and external harmonized content in Data 360.
- **[Add Related Lists to Your Lightning Record Page](https://help.salesforce.com/s/articleView?id=service.knowledge_ek_add_related_list.htm&release=264.0.0&type=5)**  
    You can add the Enterprise Knowledge Articles related list to show external harmonized content from Data 360 attached to records and the Standard Knowledge Articles related list (formerly Articles related list) to show native Salesforce knowledge articles attached to records.
- **[Turn On Agentforce Answers for Enterprise Knowledge](https://help.salesforce.com/s/articleView?id=service.knowledge_ek_agentforce_answers_setup.htm&release=264.0.0&type=5)**  
    Help your service reps resolve cases faster with AI-generated answers surfaced from your Enterprise Knowledge articles, directly inside the Enterprise Knowledge component.

#### See Also

- [_Salesforce Help_: Use the Enterprise Knowledge Component](https://help.salesforce.com/s/articleView?id=service.knowledge_use_ek_component.htm&type=5&language=en_US)