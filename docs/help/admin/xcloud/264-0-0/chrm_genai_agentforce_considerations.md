---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: ae3fdc5856d6d28ab7d97b67dfee42aeebdb508ac428ce06aba556afea720ca2
title: Considerations and Limitations for Agentforce in Channel Revenue Management
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/xcloud/264-0-0/chrm_genai_agentforce_considerations.md
canonical_url: https://help.salesforce.com/s/articleView?id=xcloud.chrm_genai_agentforce_considerations.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 3d765fdc04201605848b80f934a5e0652a020c99a3fd0ba16a1aae5ad1e88962
description: To use Agentforce for Channel Revenue Management, consider supported functionality, usage, limitations and allowances, limits, and other issues.
products:
  - Partner Cloud
  - Cross Cloud
  - Manufacturing
release: "264"
---
# Considerations and Limitations for Agentforce in Channel Revenue Management

To use Agentforce for Channel Revenue Management, consider supported functionality, usage, limitations and allowances, limits, and other issues.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col style="width:100%"></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Performance</strong>, and <strong>Unlimited</strong> Editions with the Agentforce for Manufacturing add-on license or included in Agentforce 1 Manufacturing and Agentforce 1 Automotive Editions. Requires each user to have the Agentforce for Manufacturing add-on to access the action.</td></tr></tbody></table>

## Language and Locale Support

Agentforce for Channel Revenue Management supports English in this locale.

 
| LOCALE | CODE |
| --- | --- |
| English (United States) | en\_US |

## Agent Type

The agent template for Channel Revenue Management is based on the Agentforce Employee Agent type.

## Billing Considerations for Agentforce

Usage of Agentforce features can impact credit consumption against these credit types.

- [Flex Credits](https://help.salesforce.com/s/articleView?id=ai.usage_flex_credits.htm&language=en_US&type=5)
- [Einstein Requests](https://help.salesforce.com/s/articleView?id=ai.generative_ai_usage_einstein_requests.htm&type=5&language=en_US)
- [Data Services Credits](https://help.salesforce.com/s/articleView?id=data.c360_a_data_usage_types.htm&type=5&language=en_US)

Agentforce Employee agents use generative AI in prompt executions and use Data Cloud to ingest, store, and process data. Use of Agentforce Employee agents impacts the consumption of billing credits in these usage types. Before deployment, work with your Salesforce account team to confirm license availability and plan credit usage.

## More Considerations

See the Large Language Model Support, Einstein Trust Layer Service Support, and Other Considerations sections in the [Considerations for Agentforce Employee Agent](https://help.salesforce.com/s/articleView?id=ai.agent_employee_agent_considerations.htm&type=5&language=en_US) topic.