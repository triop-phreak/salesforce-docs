---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: f53fd9ef3d21a0fa712a4095cb05af7c1f0bee5e633d32a559c1aee7eb917695
title: Quick Chat and Flex Credits
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/service/264-0-0/quick_chat_and_flex_credits.md
canonical_url: https://help.salesforce.com/s/articleView?id=service.quick_chat_and_flex_credits.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: a14071efa81cd194bfcb0f31e1bbd93477478d168487bf24710c5914533e5dc8
description: Learn how Quick Chat uses the Agentforce Action Framework and Flex Credits for real-time support.
products:
  - Service Cloud
release: "264"
---
# Quick Chat and Flex Credits

Learn how Quick Chat uses the Agentforce Action Framework and Flex Credits for real-time support.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col style="width:100%"></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Salesforce Classic and Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <a href="https://help.salesforce.com/s/articleView?id=experience.exp_cloud_basics_glossary.htm&amp;type=5&amp;language=en_US" target="_blank">Aura</a> and <a href="https://help.salesforce.com/s/articleView?id=experience.exp_cloud_basics_glossary.htm&amp;type=5&amp;language=en_US" target="_blank">LWR</a> Experience Cloud Sites</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Enhanced Chat with the Einstein for Service, Einstein Platform, Community, Community Plus, or Agentforce for Service add-on</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Available in Enterprise, Performance, Unlimited, and Developer Editions with Foundations or Agentforce 1 Editions. Access to some standard agent actions requires <a href="https://www.salesforce.com/agentforce/pricing/" target="_blank">additional add-on licenses</a>.</td></tr></tbody></table>

Quick Chat uses the Agentforce Action Framework to provide interactive assistance. Unlike Knowledge Article Summaries and Dynamic Q&A, which scale with login counts, Quick Chat uses a pool of Flex Credits.

Quick Chat interacts with Data 360 and triggers actions to resolve customer queries. Each interaction or action started through the Agentforce Action Framework consumes credits.

## Flex Credit Provisioning

- Foundations: Salesforce provisions credits through foundations or specific product editions.
- Agentforce 1 Edition: This edition includes a set number of credits for chat capabilities.
- Additional Purchases: Purchase more Flex Credits to continue using Quick Chat if the current balance reaches zero.

Track credit consumption in the Digital Wallet. The Digital Wallet provides visibility into how Quick Chat interactions affect the credit balance.