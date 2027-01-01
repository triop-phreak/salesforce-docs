---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: e41e298e85b96e38050aa2185ebb2220faddbacd89fb78ead9ffcd402c8249d1
title: Add Group Classes and Associate them with Large Group Plans
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/insurance_associate_large_group_plans_with_a_group_class.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.insurance_associate_large_group_plans_with_a_group_class.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 5814ccc70224ee7d4ce7b72135bc84bf260ec0520abd5d95717c2ff181a1e43b
description: Group classes describe a group of plan subscribers who all receive similar or the same benefits. You can add them to plans on large group quotes. Users can associate plans in a quote with a Group Class from within the large group quoting UI.
products:
  - Insurance
release: "264"
---
# Add Group Classes and Associate them with Large Group Plans

Group classes describe a group of plan subscribers who all receive similar or the same benefits. You can add them to plans on large group quotes. Users can associate plans in a quote with a Group Class from within the large group quoting UI.

On the Large Group Quote Lightning web component, users can select the eligible group classes for each quote line item. Only the primary members (and their families) whose group class falls in the selected eligible group classes are rated.

The Group Class object identifies a group of members that all receive similar benefits when different classes of members receive different benefits. Example classes include Executives, Union, and Office workers.

To view details about the Group Class object, review the Fields & Relationships shown for Group Class in Object Manager.

![Tip](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-insurance-264-0-0-production-enus/7b52d3e4-d96f-4dce-814d-f6685ffac77d/images/icon_tip.png)

Tip Edit the Group Class search layout and move the Account field below the Name field. This makes it easier to differentiate the associated group classes for an account when you add new members. See ​[Edit Your Search Layout](https://help.salesforce.com/s/articleview?id=ai.search_edit_layouts.htm&type=5)​.​

1. Select a plan on the Large Group Quote LWC.
2. Click **Assign**.
    
    ![The assign button for group classes.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-insurance-264-0-0-production-enus/7b52d3e4-d96f-4dce-814d-f6685ffac77d/insurance/images/a/assign_group_class.png)
3. A dialog box appears. Select a group class and then click **Save**. The group class appears as a group associated with the plan.