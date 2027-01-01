---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: ae3c42b2d09977ce793e3b351e0654a7ae2e97e0fc019bde12a6346a522888a0
title: Enable Data 360 Data Q&A Agent
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/data/264-0-0/c360_a_enable_data_qna_agent.md
canonical_url: https://help.salesforce.com/s/articleView?id=data.c360_a_enable_data_qna_agent.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 6bb5138b7c9584754145bad2c022567bf2cc297cae3e01a7f7b6e1200e991dd3
description: Turn on the Data 360 Data Q&A Agent, Data Q&A Indexing and Semantic Enrichments features to start asking natural language questions about your data.
products:
  - Data 360
release: "264"
---
# Enable Data 360 Data Q&A Agent

Turn on the Data 360 Data Q&A Agent, Data Q&A Indexing and Semantic Enrichments features to start asking natural language questions about your data.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col style="width:100%"></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong class="uicontrol">All Editions</strong> supported by Data 360. See <a href="https://help.salesforce.com/s/articleView?id=data.c360_a_dc_editions.htm&amp;release=264.0.0&amp;type=5" title="Data 360 is available in several supported Salesforce editions. Some Data 360 features also require additional licenses.">Data 360 edition availability</a>. <a href="https://help.salesforce.com/s/articleView?id=ai.agent_setup_explore_types.htm&amp;language=en_US" target="_blank">Required add-on licenses vary by agent type.</a></td></tr></tbody></table>

Before you enable the Data 360 Data Q&A Agent:

- Turn on Einstein in the Generative AI Einstein Setup.
- Enable Agentforce in Agent Studio.
- Understand that enabling this feature in production environments affects all users with appropriate permissions. Consider testing in a sandbox environment first if your org has Data 360 sandbox capabilities.

The Data 360 Data Q&A Agent has two required features that work together:

- **Data 360 Data Q&A Agent:** Automatically provisions an agent in the Legacy Agentforce Builder that answers natural language questions about your Data 360 data.
- **Data Q&A Indexing and Semantic Enrichments:** Indexes your data's schema, relationships, sample values, and descriptions when metadata changes are detected every 2 hours. This index helps the agent understand your data structure.

![Important](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-data-data_cloud-264-0-0-production-enus/9eeed500-1241-4bf2-9284-6242f4e82e6c/images/icon_important.png)

Important Both features consume Flex Credits when invoked. Monitor your credit consumption in Setup under Flex Credits Usage. Credit consumption varies based on query complexity, data volume, and indexing frequency.

## Enable the Feature

You must have the Manage Data 360 Features permission to enable this feature.

1. From Setup, in the Quick Find box, enter Feature Manager, and select **Feature Manager**.
2. Find **Data Q&A Indexing and Semantic Enrichments** and click **Enable**.
3. Find **Data 360 Data Q&A Agent** and click **Enable**.

Verify that both **Data 360 Data Q&A Agent** and **Data Q&A Indexing and Semantic Enrichments** appear as enabled in the feature list. Initial indexing begins automatically after enablement. Subsequent re-indexing occurs every 2 hours only if the schema has changed since the last indexing.

## Next Steps

- Open the Data 360 Data Q&A Agent chat panel to start asking questions.
- Add semantic enrichments to help the agent better understand your data. See [Guide Data Q&A with Semantic Enrichments](https://help.salesforce.com/s/articleView?id=data.c360_a_semantic_enrichments_overview.htm&release=264.0.0&type=5 "Add semantic statements to help the Data 360 Data Q&A Agent better understand your data's business context, domain-specific terminology, and relationships.").
- Review agent configuration in Legacy Agentforce Builder to customize behavior.

#### See Also

- [_Agentforce Workshop_: Exercise 1: Get Started with Agentforce](https://developer.salesforce.com/workshops/agentforce-workshop/employee-agents/1-get-started)