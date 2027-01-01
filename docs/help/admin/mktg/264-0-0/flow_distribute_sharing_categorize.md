---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 7e4322bc72a71143030370bc08f967ed2d66476cf4104d6fbbdd3976678081c6
title: Share Standalone Marketing Flows
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/mktg/264-0-0/flow_distribute_sharing_categorize.md
canonical_url: https://help.salesforce.com/s/articleView?id=mktg.flow_distribute_sharing_categorize.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 877358758af8b9d65e6f7347484f4a34e73fd2758dc45c85e321aab921a2e5ec
description: Marketing flows that are related to a campaign inherit the campaign’s sharing settings. If a flow isn’t related to a campaign or the campaign is deleted, the flow is private by default. You can share standalone flows categorically with sharing rules, or share an individual flow manually.
products:
  - Marketing
release: "264"
---
# Share Standalone Marketing Flows

Marketing flows that are related to a campaign inherit the campaign’s sharing settings. If a flow isn’t related to a campaign or the campaign is deleted, the flow is private by default. You can share standalone flows categorically with sharing rules, or share an individual flow manually.

In this topic:

- [Dynamic Sharing](https://help.salesforce.com/s/articleView?id=mktg.flow_distribute_sharing_categorize.htm&release=264.0.0&type=5 "Organize flows into categories and subcategories. After an admin creates criteria-based sharing rules that control access to campaign flows, users can add categories and subcategories to apply the rules.")
- [Manual Sharing](https://help.salesforce.com/s/articleView?id=mktg.flow_distribute_sharing_categorize.htm&release=264.0.0&type=5)

#### See Also

- [_Salesforce Help_: What Is a Group?](https://help.salesforce.com/s/articleView?id=platform.user_groups.htm&language=en_US)
- [_Salesforce Help_: Create and Edit Groups](https://help.salesforce.com/s/articleView?id=platform.creating_and_editing_groups.htm&language=en_US)
- [_Salesforce Help_: Sharing Settings](https://help.salesforce.com/s/articleView?id=platform.managing_the_sharing_model.htm&language=en_US)
- [_Salesforce Help_: Create Criteria-Based Sharing Rules](https://help.salesforce.com/s/articleView?id=platform.security_sharing_rules_criteria.htm&language=en_US)
- [_Salesforce Help_: Control Manual Sharing for User Records](https://help.salesforce.com/s/articleView?id=platform.security_sharing_owd_user_manual.htm&language=en_US)
- [_Salesforce Help_: Manual Sharing Considerations](https://help.salesforce.com/s/articleView?id=platform.manual_sharing_considerations_lex.htm&language=en_US)
- [_Salesforce Help_: Grant Access to Records with Manual Sharing in Lightning Experience](https://help.salesforce.com/s/articleView?id=platform.granting_access_to_records_lex.htm&language=en_US)

## Dynamically Share Flows

Organize flows into categories and subcategories. After an admin creates criteria-based sharing rules that control access to campaign flows, users can add categories and subcategories to apply the rules.

What you enter for category and subcategory must match exactly what’s defined in the sharing rule, especially if the sharing rule uses the Equals operator. Alternatively, if the sharing rule operator is Contains, then your flow category only has to include what’s entered for the category in Sharing Settings.

1. Select the flow that you want to share with sharing rules.
    - From the Marketing app, open the Flows tab, and then select a flow.
    - From the App Launcher, find and select Flows, and then select a flow.
2. On the Details tab, add a category, subcategory, or both.
    
    ![Flow record showing Category and Sharing fields.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-mktg-mktg_all-264-0-0-production-enus/dcafbb0f-f3cb-4957-8896-3608feeef908/mktg_all/images/flow_distribute_sharing_categorize.png)
3. Save your work.

![Example](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-mktg-mktg_all-264-0-0-production-enus/dcafbb0f-f3cb-4957-8896-3608feeef908/images/icon_example.png)

Example

An admin categorizes flows by team, such as marketing, sales, and operations, and include subcategories related to how that team functions. The marketing team plans to use subcategories like Email, SMS, and Forms.

You're working with a group of email marketers and a group of SMS marketers. Each group needs different access to categories of flows, so you configure these sharing rules.

For email flows:

- Category | equals | Marketing
- Subcategory | equals | Email
- Access Level is **Read/Write** for Group 1 users.
- Access Level is **Read Only** for Group 2 users.

For SMS flows:

- Category | equals | Marketing
- Subcategory | equals | SMS
- Access Level is **Read Only** for Group 1 users.
- Access Level is **Read/Write** for Group 2 users.

Now, when marketers apply categories on a flow’s detail page, the appropriate access is granted.

## Manually Share Campaign Flows

1. Select the flow that you want to share.
    - From the Marketing app, open the Flows tab, and then select a flow.
    - From the App Launcher, find and select Flows, and then select a flow.
2. On the flow record, click **Sharing**.
3. In the Search field, select who you want to share with.
4. Search for and select the user, public group, role, or role and internal subordinates.
5. Save your work.