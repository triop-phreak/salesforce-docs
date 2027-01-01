---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 01c7951c9349b88c7d59eabbb3c8a3a1dc9fbd83ecea4f44a7c4667e6719b048
title: Add a Decision to a Personalization Point
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/mktg/264-0-0/persnl_personalization_point_decision_add.md
canonical_url: https://help.salesforce.com/s/articleView?id=mktg.persnl_personalization_point_decision_add.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 2014de00a15a9be662f55dc05f8e73e91facd8f9e4866891855cd118330716cc
description: A decision consists of targeting rules. The personalization point uses the decision to determine whether the individual who is engaging with your website or app is eligible to receive personalization content.
products:
  - Marketing
  - Salesforce Personalization
  - Marketing Cloud Next
release: "264"
---
# Add a Decision to a Personalization Point

A decision consists of targeting rules. The personalization point uses the decision to determine whether the individual who is engaging with your website or app is eligible to receive personalization content.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d34243e40">User Permissions
              Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d34243e40 ">To add personalization decisions to <span>personalization points</span>:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d34243e40 ">
              <p>Create and Edit <span>Personalization Points</span></p>
              <p style="margin-bottom:0;">Create and Edit Personalization Decisions</p>
            </td>

          </tr>
        </tbody>
      </table>

You can add multiple decisions to a personalization point. The order in which you create each decision initially determines its priority. The first decision created has the highest priority, followed by the next decision created, and so on. However, you can modify a decision’s priority at any time.

1. From the App Launcher, search for and select **Personalization Points**.
2. Open the personalization point where you want to add a decision.
    
    ![Personalization Points page with the Details tab selected.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-mktg-personalization-264-0-0-production-enus/a0333848-4ac6-4276-8ef1-c982634d78e0/personalization/images/persnl_points_add_decisions.png)
3. On the Personalization Decisions tile, click **New**.
4. Name the decision and add an optional description.
    
    The decision API name is auto-generated.
5. Select the state of the decision.
    
    Live decisions are evaluated; draft decisions aren’t.
6. Click **Next**.
7. Enter display text for any of the personalization attributes that you added to the related personalization content schema.
    
    When you configure a decision for a profile data personalization point, use only merge fields for personalization attribute values. Free-form text values aren’t supported.
    
    To include profile data in the text, [add merge fields](https://help.salesforce.com/s/articleView?id=mktg.persnl_point_decision_add_merge_fields.htm&release=264.0.0&type=5 "To include profile data in personalization decision text, use merge fields."). For example, you can include your user's first name within an infobar text to greet them personally.
8. Click **Next**.
9. Select when you want the personalized content to appear for visitors. By default, no targeting rules are applied to a decision.
    
     
    | Option | Description |
    | --- | --- |
    | Always (No Rules) | No targeting rules are applied, and all visitors are eligible to receive the personalized content. |
    | All Rules Are Met | If all rules are met for a visitor, they’re eligible to receive the personalized content. |
    | Any Rule Is Met | If any one of the rules is met for a visitor, they’re eligible to receive the personalized content. |
    
    You can create or modify targeting rules for the decision at any time.
10. If you accept the **Always (No Rules)** option, save your work.
11. If you select the **All Rules Are Met** or **Any Rule Is Met** option, follow the instructions in [Create a Targeting Rule](https://help.salesforce.com/s/articleView?id=mktg.persnl_personalization_point_targeting_rules_create.htm&release=264.0.0&type=5 "A targeting rule determines who's eligible for a personalization decision and which personalized content to return.").

#### See Also

- [Configure a Personalization Point](https://help.salesforce.com/s/articleView?id=mktg.mc_persnl_personalization_point_configure.htm&release=264.0.0&type=5 "When you configure a personalization point, you define the data space that the personalization point uses for data and the profile data graph to use for making decisions. You also select a personalization type to define the kind of personalization to provide and a schema to ensure that decision responses appear in a consistent format.")
- [Create a Targeting Rule](https://help.salesforce.com/s/articleView?id=mktg.persnl_personalization_point_targeting_rules_create.htm&release=264.0.0&type=5 "A targeting rule determines who's eligible for a personalization decision and which personalized content to return.")
- [Modify a Decision](https://help.salesforce.com/s/articleView?id=mktg.persnl_personalization_point_decision_modify.htm&release=264.0.0&type=5 "You can change decision properties or priority for a personalization point.")
- [Add a Merge Field](https://help.salesforce.com/s/articleView?id=mktg.persnl_point_decision_add_merge_fields.htm&release=264.0.0&type=5 "To include profile data in personalization decision text, use merge fields.")