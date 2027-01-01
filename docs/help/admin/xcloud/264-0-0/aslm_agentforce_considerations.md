---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 54b934e5adca1664597cb212036a46f8cee8bf81c5d95743f8e1090f3fccd10d
title: Considerations and Limitations for Agentforce in Asset Service Lifecycle Management
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/xcloud/264-0-0/aslm_agentforce_considerations.md
canonical_url: https://help.salesforce.com/s/articleView?id=xcloud.aslm_agentforce_considerations.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 48139912c651333f609d506980f679dfb180bf37724ccf424692cb3a9cef1bfc
description: To use Asset Service Lifecycle Management, consider supported functionality, usage, limitations and allowances, limits, and other issues.
products:
  - Industry Solutions
  - Cross Cloud
release: "264"
---
# Considerations and Limitations for Agentforce in Asset Service Lifecycle Management

To use Asset Service Lifecycle Management, consider supported functionality, usage, limitations and allowances, limits, and other issues.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Automotive Cloud, Communications Cloud, Energy and Utilities Cloud, Manufacturing Cloud, Service Cloud, and Media Cloud. <a href="https://help.salesforce.com/s/articleView?id=xcloud.aslm_editions.htm&amp;language=en_US&amp;type=5" target="_blank">View edition availability</a>.</td></tr></tbody></table>

## Language and Locale Support

Agentforce for Manufacturing supports English in this locale.

 
| LOCALE | CODE |
| --- | --- |
| English (United States) | en\_US |

## Agent Type

The agent templates for Asset Service Management and Inventory Management are based on the Agentforce Employee Agent type.

## Billing Considerations for Agentforce

Usage of Agentforce features can impact credit consumption against these credit types.

- [Flex Credits](https://help.salesforce.com/s/articleView?id=ai.usage_flex_credits.htm&language=en_US&type=5)
- [Einstein Requests](https://help.salesforce.com/s/articleView?id=ai.generative_ai_usage_einstein_requests.htm&type=5&language=en_US)
- [Data Services Credits](https://help.salesforce.com/s/articleView?id=data.c360_a_data_usage_types.htm&type=5&language=en_US)

Agentforce Employee agents use generative AI in prompt executions and use Data Cloud to ingest, store, and process data. Use of Agentforce Employee agents impacts the consumption of billing credits in these usage types. Before deployment, work with your Salesforce account team to confirm license availability and plan credit usage.

## More Considerations

See the Large Language Model Support, Einstein Trust Layer Service Support, and Other Considerations sections in the [Considerations for Agentforce Employee Agent](https://help.salesforce.com/s/articleView?id=ai.agent_employee_agent_considerations.htm&type=5&language=en_US) topic.