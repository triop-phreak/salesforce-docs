---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 2c1f62330ff822b28f17534b923a4ed121e7fa79f7f56b7e6ff947ae9026a03f
title: Set Up Promotion Groups and Evaluation Methods
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/comms_set_up_promotion_groups_and_evaluation_methods.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.comms_set_up_promotion_groups_and_evaluation_methods.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 96d26c1cbb4f8c0b52960ed1e03dd089a27b1d66f8d6a36042f104b1ab69a1bf
description: Create promotions, organize them into custom child groups, and set the evaluation method for each group to control which promotions can be applied together.
products:
  - Communications Cloud
release: "264"
---
# Set Up Promotion Groups and Evaluation Methods

Create promotions, organize them into custom child groups, and set the evaluation method for each group to control which promotions can be applied together.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col style="width:100%"></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions with Communications Cloud Advanced</td></tr></tbody></table>

1. Create a promotion and associate it with the rule library.
    
    Salesforce adds the promotion to the Line, Cross-line, or Order subgroup, based on how its discount applies.
2. Create a custom child group under a subgroup.
    
    Enter a name, a description, and an evaluation method.
3. Set the evaluation method for each child group.
    
    Select First Eligible Promotion or Stacked.
4. To set the priority, move a promotion between child groups within the same subgroup, or reorder the child groups.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-communications-264-0-0-production-enus/cc80bc82-1f6e-460e-8bf0-8545c9dc660e/images/icon_note.png)

Note When a subgroup contains child groups, its evaluation method is set to Stacked, so Salesforce combines the winning result from each child group.

#### See Also

- [Manage Advanced Stackability for Promotions](https://help.salesforce.com/s/articleView?id=ind.comms_manage_advanced_stackability_for_promotions.htm&language=en_US)