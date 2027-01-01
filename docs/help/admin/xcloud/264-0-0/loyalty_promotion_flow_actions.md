---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: e57356f2e4346bb02f9795b69de1ef9753e9f446c355ce283ce35d470e128432
title: Flow Actions for Promotions
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/xcloud/264-0-0/loyalty_promotion_flow_actions.md
canonical_url: https://help.salesforce.com/s/articleView?id=xcloud.loyalty_promotion_flow_actions.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 13f94bd101a416fc8b7742380c7d2eee1660930a6c8e1d031075d6e0a5add321
description: Use the three Flow actions to find eligible promotions for members and track members' progress toward availing cumulative promotions.
products:
  - Loyalty Management
release: "264"
---
# Flow Actions for Promotions

Use the three Flow actions to find eligible promotions for members and track members' progress toward availing cumulative promotions.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Performance</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions with Loyalty Management - Growth or Loyalty Management - Advanced</td></tr></tbody></table>

- **[Get a List of Promotions Applicable for a Transaction](https://help.salesforce.com/s/articleView?id=xcloud.loyalty_promotion_action_transaction.htm&release=264.0.0&type=5)**  
    The Get Loyalty Promotions for Transactions action lists promotions that you can offer for a transaction. The action uses predefined filter criteria to decide eligible promotions.
- **[Get a List of Promotions Applicable for a Member](https://help.salesforce.com/s/articleView?id=xcloud.loyalty_promotion_action_cdp.htm&release=264.0.0&type=5)**  
    Use the Get Loyalty Promotions for Data Cloud action to determine the promotions applicable to a member based on the member's Data Cloud market segment. The action provides a list of promotions that are associated with the market segment a member belongs to.
- **[Update Member's Progress Toward Attaining a Cumulative Promotion](https://help.salesforce.com/s/articleView?id=xcloud.loyalty_promotion_action_cumulative.htm&release=264.0.0&type=5)**  
    Members who achieve a specific target can avail a cumulative promotion. Members can achieve the target across multiple transactions. Use the Update Progress For Cumulative Promotion Usage action to update a member’s progress toward attaining a cumulative promotion.