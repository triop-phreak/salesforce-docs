---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 031b1c23040ae590aec954946d3663196e9ff035bc7d67123dcfcc4c0e12aae1
title: Modify a Decision
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/mktg/264-0-0/persnl_personalization_point_decision_modify.md
canonical_url: https://help.salesforce.com/s/articleView?id=mktg.persnl_personalization_point_decision_modify.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: b45f0642122cb44426e0238c46ce91f8325efd1df594646e793ee27eb2be7077
description: You can change decision properties or priority for a personalization point.
products:
  - Marketing
  - Salesforce Personalization
  - Marketing Cloud Next
release: "264"
---
# Modify a Decision

You can change decision properties or priority for a personalization point.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d34778e37">User Permissions
              Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d34778e37 ">To modify decisions:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d34778e37 ">
              <p>Create and Edit <span>Personalization Points</span></p>
              <p style="margin-bottom:0;">Create and Edit Personalization Decisions</p>
            </td>

          </tr>
        </tbody>
      </table>

![Warning](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-mktg-personalization-264-0-0-production-enus/a0333848-4ac6-4276-8ef1-c982634d78e0/images/icon_warning.png)

Warning Modifying decisions in personalization points that list their source as **Personalization Campaign** can impact what personalized content appears to customers in all mapped channels for that campaign.

1. From the App Launcher, search for and select Personalization Points.
2. Open a personalization point record, and click the **Related** tab.
3. To modify decision properties:
    1. Click the action menu for a decision and select **Edit**.
    2. Make any desired changes to the decision.
        
        See [Add a Decision to a Personalization Point](https://help.salesforce.com/s/articleView?id=mktg.persnl_personalization_point_decision_add.htm&release=264.0.0&type=5 "A decision consists of targeting rules. The personalization point uses the decision to determine whether the individual who is engaging with your website or app is eligible to receive personalization content.") for details.
    3. Save your work.
4. To change priority, select a priority option in the action menu for the decision that you want to change.
    
    Increase priority moves a decision up one row in the list. Decrease priority moves a decision down one row.
    
    ![Personalization point action menu with options to increase or decrease priority displayed.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-mktg-personalization-264-0-0-production-enus/a0333848-4ac6-4276-8ef1-c982634d78e0/personalization/images/persnl_points_modify_decision_priority.png)
5. To filter decisions for this personalization point:
    1. Make sure that you are viewing all of the decisions for the personalization point by clicking **View All** at the bottom of the personalization decisions table.
        
        If you don’t see **View All** at the bottom of the table, you are already viewing all of the decisions.
    2. Click the quick filters icon to open the filter options.
        
        ![Filter options for the personalization decisions displayed.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-mktg-personalization-264-0-0-production-enus/a0333848-4ac6-4276-8ef1-c982634d78e0/personalization/images/persnl_points_decision_filter.png)
    3. Make any filter changes and click **Apply**.

#### See Also

- [Configure a Personalization Point](https://help.salesforce.com/s/articleView?id=mktg.mc_persnl_personalization_point_configure.htm&release=264.0.0&type=5 "When you configure a personalization point, you define the data space that the personalization point uses for data and the profile data graph to use for making decisions. You also select a personalization type to define the kind of personalization to provide and a schema to ensure that decision responses appear in a consistent format.")
- [Create a Targeting Rule](https://help.salesforce.com/s/articleView?id=mktg.persnl_personalization_point_targeting_rules_create.htm&release=264.0.0&type=5 "A targeting rule determines who's eligible for a personalization decision and which personalized content to return.")
- [Add a Decision to a Personalization Point](https://help.salesforce.com/s/articleView?id=mktg.persnl_personalization_point_decision_add.htm&release=264.0.0&type=5 "A decision consists of targeting rules. The personalization point uses the decision to determine whether the individual who is engaging with your website or app is eligible to receive personalization content.")