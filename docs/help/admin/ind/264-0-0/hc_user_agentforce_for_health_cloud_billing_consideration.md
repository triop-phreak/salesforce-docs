---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: d61d62eb57c1a939f223e4b6a6a5ec235a9337bbf9f466446f7af678596c3705
title: Considerations and Limitations for Agentforce for Health Cloud
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/hc_user_agentforce_for_health_cloud_billing_consideration.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.hc_user_agentforce_for_health_cloud_billing_consideration.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 9b4e1271ab8712de42fc0be3709d8f7bfbc37a6789ff95d78f913921818c46c7
description: To use Agentforce for Health Cloud, consider supported functionality, usage, limitations and allowances, limits, and other issues.
products:
  - Health
release: "264"
---
# Considerations and Limitations for Agentforce for Health Cloud

To use Agentforce for Health Cloud, consider supported functionality, usage, limitations and allowances, limits, and other issues.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong> and <strong>Unlimited</strong> Editions with Agentforce for Health Cloud, Flex Credit Metering, Universal Credit Metering, Einstein GPT Platform, Einstein GPT Copilot, EinsteinTrusttAddOn, EinsteinGPTTrustAddOn, GenieDataPlatformStarter, Einstein GPT Prompt Builder, and Agentforce Employee Agent add-on licenses</td></tr></tbody></table>

## Feature Language and Locale Support

Agentforce for Health Cloud supports English in this locale.

 
| LOCALE | CODE |
| --- | --- |
| English (United States) | en\_US |

## Feature Large Language Model Support

Agentforce for Health Cloud supports the models supported by the Employee Agent type, as described in [Employee Agent Large Language Model Support](https://help.salesforce.com/s/articleView?language=en_US&id=ai.generative_ai_large_language_model_support.htm&type=5) .

## Einstein Trust Layer Service Support

Agentforce for Health Cloud supports the Trust Layer services supported by the Employee Agent type, as described in [Einstein Trust Layer Service Support](https://help.salesforce.com/s/articleView?id=ai.agent_employee_agent_considerations.htm&type=5&language=en_US). Ask your system administrator about which Einstein Trust Layer services are enabled in your org.

## Usage Types Billed by Agentforce for Health Cloud

The subagents and actions for Health Cloud are based on the Agentforce Employee Agent type.

Agentforce Employee agents use generative AI to prompt executions and use Data Cloud to ingest, store, and process data. Use of Agentforce Employee agents impacts the consumption of billing credits in these usage types. Before deployment, work with your Salesforce account team to confirm license availability and plan credit usage.

Agentforce Employee agent usage is either metered or unmetered, depending on the permissions assigned to the interacting user.

To see how usage is billed, see [Considerations for Agentforce Employee Agent](https://help.salesforce.com/s/articleView?id=ai.agent_employee_agent_considerations.htm&type=5&language=en_US), check your contract, or contact your account executive.

## Unmetered AI Usage for Agentforce

Agentforce employee agent usage is either metered or unmetered, depending on the permissions assigned to the interacting user. Unmetered usage applies if a user has the Unmetered User-Based AI permission. To use unmetered AI, [configure Unmetered User-Based AI permissions](https://help.salesforce.com/s/articleView?id=ai.generative_ai_usage_unmetered_considerations.htm&type=5&language=en_US).

#### See Also

- [_Salesforce Help_: Agentforce and Generative AI Usage and Billing](https://help.salesforce.com/s/articleView?id=ai.generative_ai_usage.htm&language=en_US)