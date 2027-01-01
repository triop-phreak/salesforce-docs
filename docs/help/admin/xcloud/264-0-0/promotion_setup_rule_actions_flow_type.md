---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: b7cc15b100d4f02ad60c45b3b21129351eb21088d8b5536db2b8e5fcb6c060c2
title: Loyalty Management Flow Type
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/xcloud/264-0-0/promotion_setup_rule_actions_flow_type.md
canonical_url: https://help.salesforce.com/s/articleView?id=xcloud.promotion_setup_rule_actions_flow_type.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 9af146d438447a52002eb94fcdeeb3fadc6b328c00db5b0157e9cab14b15e38c
description: To create flows that the Run a Flow action triggers, use the Loyalty Management Flow type in the Flow Builder. You can use a restricted number of elements in flows of the type Loyalty Management Flow.
products:
  - Loyalty Management
release: "264"
---
# Loyalty Management Flow Type

To create flows that the Run a Flow action triggers, use the Loyalty Management Flow type in the Flow Builder. You can use a restricted number of elements in flows of the type Loyalty Management Flow.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>,&nbsp;<strong>Performance</strong>, <strong>Unlimited</strong>, and&nbsp;<strong>Developer</strong>&nbsp;Editions with Loyalty Management</td></tr></tbody></table>

To define business processes that are triggered for processing a transaction journal, create flows of the type Loyalty Management Flow. After a user who has the Manage Flows permission creates the flow, you can select the flow in the Run a Flow action of a loyalty program process rule.

You can use these elements in flows of the type Loyalty Management Flow:

- Action
- Assignment
- Decision
- Collection Sort
- Collection Filter

![Example](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-loyalty_management-264-0-0-production-enus/ec3073df-59b1-4293-a48d-b2ac25ce9914/images/icon_example.png)

Example A flow emails members about the number of points that are credited to their points balance for a transaction and the updated points balance. The flow is selected in the Run a Flow action of a rule that credits points to members for new or incoming transaction journals.

#### See Also

- [_Salesforce Help_: Flow Types](https://help.salesforce.com/s/articleView?id=platform.flow_concepts_type.htm&type=5&language=en_US)