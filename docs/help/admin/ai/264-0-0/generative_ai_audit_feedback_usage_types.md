---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: ecca2b285e4797f0636603d175603ecd09ce7bb7b7b98631a1303275d3d98891
title: Billing Considerations for Audit and Feedback
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ai/264-0-0/generative_ai_audit_feedback_usage_types.md
canonical_url: https://help.salesforce.com/s/articleView?id=ai.generative_ai_audit_feedback_usage_types.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: c5ef0d2e5a1cfbf5f8533c439d31b79d672f82948fb9ff9b20424ef7c6112f65
description: Generative AI Audit and Feedback consumes Data 360 credits for storage used over the allocated amount.
products:
  - Agentforce
  - Cross Cloud
release: "264"
---
# Billing Considerations for Audit and Feedback

Generative AI Audit and Feedback consumes Data 360 credits for storage used over the allocated amount.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Performance</strong>, and <strong>Unlimited</strong> Editions with an Einstein for Sales, Einstein for Platform, Einstein for Service, Einstein 1 Service, or Einstein GPT Service add-on. To purchase add-ons, contact your Salesforce account executive.</td></tr></tbody></table>

![Tip](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ai-generative_ai-264-0-0-production-enus/55f3e6ac-eaa9-4fc4-b3f4-a581851a1aa7/images/icon_tip.png)

Tip

This feature has access to Digital Wallet, a free account management tool that offers near real-time consumption data for enabled products across your active contracts. Access Digital Wallet and start tracking your org's usage. To learn more, see [About Digital Wallet](https://help.salesforce.com/s/articleView?id=xcloud.wallet_about.htm&language=en_US&type=5).

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ai-generative_ai-264-0-0-production-enus/55f3e6ac-eaa9-4fc4-b3f4-a581851a1aa7/images/icon_note.png)

Note Audit and Feedback no longer consumes Flex or Data 360 Data Services credits. Storage consumed by Agentforce Observability entities are associated with the Data 360 Storage Beyond Allocation usage type and are included in Data Storage Allocation in Digital Wallet.

  
| Digital Wallet Card | Usage Type | Description |
| --- | --- | --- |
| Data Storage | Storage Beyond Allocation | Usage is calculated based on the amount of storage used above the amount allocated. |

For more information about Data 360 usage billing, refer to your contract or contact your account executive.

#### See Also

- [Data 360Billable Usage Types](https://help.salesforce.com/s/articleView?id=data.c360_a_data_usage_types.htm&type=5&language=en_US)