---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 99ea1bc1371229ce378bd042b21fda9ca8f3f55475759794c31c84fef8004241
title: Filter Prospects with Conditional Completion Actions
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/mktg/264-0-0/pardot_completion_actions_conditional.md
canonical_url: https://help.salesforce.com/s/articleView?id=mktg.pardot_completion_actions_conditional.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: c6e97d8b1ae06d38e60787ccf0e81a33833f83f0683e273a1844106021cb2423
description: For more control over which prospects you take action on, add conditional completion actions to your marketing assets. While standard actions execute on all prospects who interact with an asset, conditional actions execute only on prospects who also meet criteria that you define. You can combine both types of actions on one asset to target your prospects more effectively.
products:
  - Marketing
  - Marketing Cloud Account Engagement
release: "264"
---
# Filter Prospects with Conditional Completion Actions

For more control over which prospects you take action on, add conditional completion actions to your marketing assets. While standard actions execute on all prospects who interact with an asset, conditional actions execute only on prospects who also meet criteria that you define. You can combine both types of actions on one asset to target your prospects more effectively.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <span>All Account Engagement Editions</span></td></tr></tbody></table>

## How Conditional Actions Work

Conditional actions offer an added layer of control by letting you choose prospect criteria as a condition for the action. Filter based on system data such as email opens or prospect fields such as City or Territory. Conditional actions execute on prospects who meet the trigger criteria and also meet the prospect criteria you define.

To add conditional actions, you first add a conditional group. For each conditional group, you define prospect criteria and add conditional actions. Conditional actions only execute if prospects meet the trigger criteria and the prospect criteria for that group. You can have up to six conditional groups per asset trigger.

## Use Cases

Use a single conditional action to target specific prospects, or combine multiple standard and conditional actions for more robust targeting.

![Example](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-mktg-pardot-264-0-0-production-enus/864e67ce-192a-4d97-89ab-8d51fa12721d/images/icon_example.png)

Example You have a signup form for a new industry conference you’re hosting. You want to set the lead source for new prospects who sign up without changing the lead source for existing prospects.

Add a conditional group and specify criteria to limit actions in that group to prospects with an empty source field. Then, use the **Change prospect default field value** action to update the source field to the value you want, such as Conference 2022.

![Screenshot showing the example.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-mktg-pardot-264-0-0-production-enus/864e67ce-192a-4d97-89ab-8d51fa12721d/pardot/images/pardot_cca_default_field.png)

![Example](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-mktg-pardot-264-0-0-production-enus/864e67ce-192a-4d97-89ab-8d51fa12721d/images/icon_example.png)

Example When prospects submit your signup form, you want to send a welcome email. But, you also want to add prospects to the appropriate sales queue and email list based on whether they live in California or Washington.

- To send your welcome email to anyone who completes the form, add a standard **Send autoresponder email** completion action.
- Add a conditional group and specify criteria for prospects who live in California. Use the **Assign to queue** action to add them to the California sales queue. In the same group, use the **Add to list** action to add them to your California leads mailing list.
- Add another conditional group and specify criteria for prospects who live in Washington. Use the **Assign to queue** action to add them to the Washington sales queue. In the same group, use the **Add to list** action to add them to your Washington leads mailing list.

![Screenshot showing example.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-mktg-pardot-264-0-0-production-enus/864e67ce-192a-4d97-89ab-8d51fa12721d/pardot/images/pardot_cca_one.png)

- **[Conditional Group Prospect Criteria](https://help.salesforce.com/s/articleView?id=mktg.pardot_completion_actions_conditional_criteria.htm&release=264.0.0&type=5)**  
    To add conditional completion actions to assets, create a conditional group based on prospect criteria. The criteria are available in the first dropdown when you add a conditional group.