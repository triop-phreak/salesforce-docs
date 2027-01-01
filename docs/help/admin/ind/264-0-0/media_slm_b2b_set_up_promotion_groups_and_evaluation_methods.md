---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 6ddc7cf8c27e9288c49e251f0d97ad3cadc0ec3d469bd0e92e03978d9d21bd9c
title: Set Up Promotion Groups and Evaluation Methods
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/media_slm_b2b_set_up_promotion_groups_and_evaluation_methods.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.media_slm_b2b_set_up_promotion_groups_and_evaluation_methods.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 5c02f50be1a38647c3f4a6e14b38d9fefeb81918cecc2e53c0f5c320c9ca9628
description: Create promotions, organize them into custom child groups, and set the evaluation method for each group to control which promotions can be applied together.
products:
  - Media
release: "264"
---
# Set Up Promotion Groups and Evaluation Methods

Create promotions, organize them into custom child groups, and set the evaluation method for each group to control which promotions can be applied together.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col style="width:100%"></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions with Media Cloud Advanced</td></tr></tbody></table>

1. Create a promotion and associate it with the rule library.
    
    Salesforce adds the promotion to the Line, Cross-line, or Order subgroup, based on how its discount applies.
2. Create a custom child group under a subgroup.
    
    Enter a name, a description, and an evaluation method.
3. Set the evaluation method for each child group.
    
    Select First Eligible Promotion or Stacked.
4. To set the priority, move a promotion between child groups within the same subgroup, or reorder the child groups.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-media_entertainment-264-0-0-production-enus/60191ae9-71d4-425c-88e4-3d57bee8f54c/images/icon_note.png)

Note When a subgroup contains child groups, its evaluation method is set to Stacked, so Salesforce combines the winning result from each child group.