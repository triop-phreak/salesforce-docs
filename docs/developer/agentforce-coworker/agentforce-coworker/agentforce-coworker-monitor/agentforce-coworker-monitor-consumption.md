---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: bee88a12bf30a58f9012a047c5da03f4590f99bc1b5986589ccd7b6e97bd37d8
title: Monitor Agentforce Coworker Credit Consumption in Digital Wallet
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/agentforce-coworker/agentforce-coworker/agentforce-coworker-monitor/agentforce-coworker-monitor-consumption.md
canonical_url: https://developer.salesforce.com/docs/data/agentforce-coworker/guide/agentforce-coworker-monitor-consumption.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 0224737bc7b667d8dc8fdd399a1b6ec8038d4431952aaa36a8b9a2a9bb6b976f
products:
  - Agentforce
---
# Monitor Agentforce Coworker Credit Consumption in Digital Wallet

Track and report on Agentforce Coworker Flex Credit consumption with Digital Wallet.

| **REQUIRED EDITIONS AND PERMISSIONS**  |                                                                                                                   |
| -------------------------------------- | ----------------------------------------------------------------------------------------------------------------- |
| Available in:                          | Enterprise, Unlimited, and Agentforce 1 Editions                                                                  |
| To view consumption in Digital Wallet: | See the [Digital Wallet permissions table](https://help.salesforce.com/s/articleView?id=xcloud.wallet_about.htm). |

## Create a Consumption Report with Digital Wallet

1. [Create a Consumption by Feature report](https://help.salesforce.com/s/articleView?id=xcloud.wallet_report_usage_by_feature_create.htm&type=5), in Digital Wallet.
2. Add a filter to the report so that **Feature Developer Name** equals `AgentforceCoworker`.

To see an Agentforce Coworker report in action, see [Digital Wallet Report by Feature Examples](https://help.salesforce.com/s/articleView?id=xcloud.wallet_report_usage_by_feature_examples.htm&type=5).

## View Consumption Insights in Digital Wallet

1. On the [Digital Wallet Consumption Cards homepage](https://help.salesforce.com/s/articleView?id=xcloud.wallet_access.htm&type=5), click **View Consumption Insights by Tags**.
2. In the data chart, find `AgentforceCoworker`.

## Considerations for Monitoring Agentforce Coworker Consumption

- **Pricing model:** What appears in Digital Wallet depends on the user’s license. See [Billing Considerations for Agentforce Coworker](https://developer.salesforce.com/docs/data/agentforce-coworker/guide/agentforce-coworker-billing-considerations.html).
- **Seat-based access:** Seat-based users don’t consume Flex Credits when Agentforce Coworker queries CRM, Slack, federated sources, or Data 360. Digital Wallet doesn’t track those queries. A Data 360 query triggered by a delegated agent can still consume credits.
- **Tag filtering:** Filtering by the `AgentforceCoworker` tag shows only Agentforce prompt consumption. Data 360 usage that Agentforce Coworker triggers appears under its own usage type, such as Data 360 queries.
