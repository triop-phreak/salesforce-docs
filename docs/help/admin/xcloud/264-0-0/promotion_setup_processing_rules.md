---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: f614f9abfa6d9e80e624f7b664eef217b5de7e501eee85a7484016fa3dd4d5f9
title: Rules to Process Transaction Journals
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/xcloud/264-0-0/promotion_setup_processing_rules.md
canonical_url: https://help.salesforce.com/s/articleView?id=xcloud.promotion_setup_processing_rules.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 3cf48f2d83dfe0b7d2b48b9c958f4a553c684945633fa1d3950d9ecee86b5d5f
description: Loyalty program process rules process transaction journals when they fulfill a set of predefined criteria.
products:
  - Loyalty Management
release: "264"
---
# Rules to Process Transaction Journals

Loyalty program process rules process transaction journals when they fulfill a set of predefined criteria.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>,&nbsp;<strong>Performance</strong>, <strong>Unlimited</strong>, and&nbsp;<strong>Developer</strong>&nbsp;Editions with Loyalty Management</td></tr></tbody></table>

## Rules Associated with Promotions

- The transaction journal's activity date must match or be between the start and end dates of the promotion.
- The transaction journal's journal type must match the transaction journal type of the promotion.
- The transaction journal's associated product or product category must match either the product or product category of the promotion.
- The member associated with the transaction journal must be enrolled into the promotion if the promotion requires enrollment.
- The member associated with the transaction journal must be part of the campaign that's associated with the promotion.

![Tip](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-loyalty_management-264-0-0-production-enus/ec3073df-59b1-4293-a48d-b2ac25ce9914/images/icon_tip.png)

Tip Rules associated with promotions can’t verify the campaign that Corporate type members belong to when the member isn’t associated with a contact. If you have a promotion that’s only applicable for corporate members, use a condition in the promotion rule to check whether the member is of the type Corporate.

## Allow Rules to Process Transaction Journals When the Member Is Part of the Data Cloud Segment Associated with the Promotion

Enable a [setting](https://help.salesforce.com/s/articleView?id=xcloud.promotion_setup_rule_cdp_setting.htm&type=5&language=en_US) that allows rules to only process transaction journals that belong to members who are part of the Data Cloud segment that's associated with the rule's promotion.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-loyalty_management-264-0-0-production-enus/ec3073df-59b1-4293-a48d-b2ac25ce9914/images/icon_note.png)

Note After you associate a promotion with a segment, sometimes loyalty program process rules aren’t able to filter members based on their segments when applying promotions. It takes around one hour for loyalty program process rules to update after segments are associated with promotions. A rule can only process transactions if its associated segment’s last publish status is Success. You can’t process transactions when the last publish status of a segment associated with a rule’s promotion isn’t Success. A rule is also not able to process transactions when the segment associated with the rule’s promotion is being refreshed.

#### See Also

- [_Salesforce Help_: Let Loyalty Program Process Rules Process Transactions Based on Data Cloud Segment](https://help.salesforce.com/s/articleView?id=xcloud.promotion_setup_rule_cdp_setting.htm&release=264.0.0&type=5 "Rules related to promotions in loyalty program processes can filter member transactions based on whether the member belongs to the promotion’s Data Cloud segment. The Promotion Eligibility component on Loyalty Program Member, Contact, and Account records can categorize promotions based on whether the member belongs to the promotion’s Data Cloud segment. You can segment based on the loyalty program members or contacts in your org in Data Cloud. Admins can decide how loyalty program process rules and the Promotion Eligibility component verify a member’s Data Cloud segment before processing transactions and categorizing promotions.")