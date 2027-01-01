---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 72695162ea2f2d94f9b3757c405f51da461077069ae30672e2a30b28ec7ab6c9
title: Considerations for Collections and Recovery Assistance for Employees
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/agent_ref_collections_considerations.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.agent_ref_collections_considerations.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 989c105c5bcb7cf64d9feeab56c8cc68f5791aab3fa7b36dce10d2eb0d5a0361
description: Keep these considerations in mind when using the Collections and Recovery Assistance template to create a collections agent.
products:
  - Industry Solutions
  - Cross Cloud
release: "264"
---
# Considerations for Collections and Recovery Assistance for Employees

Keep these considerations in mind when using the Collections and Recovery Assistance template to create a collections agent.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <a href="https://help.salesforce.com/s/articleView?id=ind.agent_ref_collections_editions_permissions.htm&amp;release=264.0.0&amp;type=5" title="Review the supported products, editions, and permissions for Collections and Recovery Assistance both for employees and customers. Then learn how your product handles permissions and how to assign them.">View product and edition availability.</a></td></tr></tbody></table>

## Language and Locale Support

Agentforce Collections and Recovery Assistance template supports English in these locales.

  
| Language | Locale | Code |
| --- | --- | --- |
| English | English (United States) | `en_US` |
| English | English (United Kingdom) | en\_GB |

## Large Language Model Support

Agentforce Collections and Recovery Assistance template supports this Large Language Model.

| Model |
| --- |
| OpenAI GPT-4o |

## Einstein Trust Layer Service Support

Agentforce Collections and Recovery Assistance template supports the Trust Layer services supported by [Agentforce Employee Agent](https://help.salesforce.com/s/articleView?id=ai.agent_employee_agent_considerations.htm&language=en_US).

## Usage Types Billed by Collections and Recovery Assistance

Collections and Recovery Assistance extends the Agentforce Employee Agent template. Agentforce Employee agents use generative AI in prompt executions and use Data 360 to ingest, store, and process data. Use of Agentforce Employee agents impacts the consumption of billing credits in these usage types.

Agentforce Employee agent usage is either metered or unmetered, depending on the permissions assigned to the interacting user. For more detailed information on how usage is billed, see [Considerations for Agentforce Employee Agent](https://help.salesforce.com/s/articleView?id=ai.agent_employee_agent_considerations.htm&language=en_US&type=5).

Before deployment, work with your Salesforce account team to confirm license availability and plan credit usage.

![Tip](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-collections-264-0-0-production-enus/c873fa26-14f1-4013-9662-5777288f330f/images/icon_tip.png)

Tip This feature has access to Digital Wallet, a free account management tool that offers near real-time consumption data for enabled products across your active contracts. Access Digital Wallet and start tracking your org's usage. To learn more, see [About Digital Wallet](https://help.salesforce.com/s/articleView?id=xcloud.wallet_about.htm&language=en_US).

## Collections and Recovery Assistance Limitations

After an agent action is run, the resulting status message is shown twice.

## Other Limitations

- The agent can't process a request accurately if the request contains combined utterances from multiple subagents. For example, the request "Show the balance and recent transactions" may not be processed as intended.
- The QueryRecords action can't run complex aggregation queries, such as "Get all financial accounts for Julia Green."
- The agent input confirmation screen shows the input values entered by a user without their corresponding labels.
- The agent actions currently support only the Dollar currency.
- The Identify Record By Name agent action provides the most accurate results when used from a specific account record page, as this gives the agent the necessary context to find the correct record.