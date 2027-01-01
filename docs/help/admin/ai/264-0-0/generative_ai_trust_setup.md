---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 7880f8b35ef44485f7bff82d8f15ea111bbf6e3e125b2627ce85dc7fc97bd033
title: Set up Einstein Trust Layer
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ai/264-0-0/generative_ai_trust_setup.md
canonical_url: https://help.salesforce.com/s/articleView?id=ai.generative_ai_trust_setup.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 9a7fe4a5bc4e0b359264ebe639136f2c19c4aa8c01f9b986c41a221d45a90194
description: Configure the Einstein Trust Layer to align with your organizational privacy and security policies and requirements.
products:
  - Agentforce
  - Cross Cloud
release: "264"
---
# Set up Einstein Trust Layer

Configure the Einstein Trust Layer to align with your organizational privacy and security policies and requirements.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Performance</strong>, and <strong>Unlimited</strong> Editions with an Einstein for Sales, Einstein for Platform, Einstein for Service, Einstein 1 Service, or Einstein GPT Service add-on. To purchase add-ons, contact your Salesforce account executive.</td></tr></tbody></table>

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ai-generative_ai-264-0-0-production-enus/55f3e6ac-eaa9-4fc4-b3f4-a581851a1aa7/images/icon_note.png)

Note Before you can set up the Einstein Trust Layer, you must enable Einstein Generative AI and configure Data Cloud in your org. Data Cloud is required to ensure that the Einstein Trust Layer functions correctly and protects your data. For more support, contact your Salesforce Account Executive (AE).

These settings are applied to your Salesforce org.

1. From Setup, in the Quick Find box, enter Einstein, and then select **Einstein Trust Layer**. Trust Layer setup page includes two tabs, one for LLM data masking and one for content safety and security.
2. Data Masking: Data Masking is enabled by default. On the Data Masking tab, enable data masking if it’s turned off to allow the Einstein Trust Layer to detect and mask sensitive data.To understand the different options available for data masking, review the content at the top of the page. Individual entities or categories can be turned off or turned on. It can take up to a few minutes for the changes to take effect.
    
    Data masking for LLMs is disabled for agents. See [Data Masking and Agents](https://help.salesforce.com/s/articleView?id=ai.agent_trust_data_masking.htm&release=264.0.0&type=5 "In Einstein Trust Layer, pattern-based and field-based data masking for large language models (LLMs) is disabled for agents."). For embedded generative AI features, such as [Einstein Service Replies](https://help.salesforce.com/s/articleView?id=service.reply_recs_generative_ai_service_replies.htm&type=5&language=en_US), [Einstein Work Summaries](https://help.salesforce.com/s/articleView?id=service.cc_generative_ai_work_summaries.htm&type=5&language=en_US) data masking is available, and you can configure it in Einstein Trust Layer setup.

#### See Also

- [Set Up Einstein Generative AI](https://help.salesforce.com/s/articleView?id=ai.generative_ai_enable.htm&release=264.0.0&type=5 "Set up Einstein generative AI to get access to powerful generative AI features.")