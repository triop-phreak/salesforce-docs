---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 6899fd3b7148424f0a992f55eca3186d13d8244da1ddb067f15a7085140c195f
title: Create a Targeting Rule
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/mktg/264-0-0/persnl_personalization_point_targeting_rules_create.md
canonical_url: https://help.salesforce.com/s/articleView?id=mktg.persnl_personalization_point_targeting_rules_create.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: a2ec8274020dae7bd1fab14aea4ede01b44ba2ab9b1041aa1a3aaf6fa6979eb7
description: A targeting rule determines who's eligible for a personalization decision and which personalized content to return.
products:
  - Marketing
  - Salesforce Personalization
  - Marketing Cloud Next
release: "264"
---
# Create a Targeting Rule

A targeting rule determines who's eligible for a personalization decision and which personalized content to return.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d13273e37">User Permissions
              Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d13273e37 ">To create a targeting rule:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d13273e37 ">
              <p>Create and Edit <span>Personalization Points</span> or Campaigns</p>
              <p style="margin-bottom:0;">Create and Edit Personalization Decisions</p>
            </td>

          </tr>
        </tbody>
      </table>

When creating a targeting rule, keep these considerations in mind.

- You can use direct attributes, related attributes, segments, calculated insights, Einstein Studio models, or various contextual resource options when creating a targeting rule.
- Before you can use segments, calculated insights, or Einstein Studio model predictions in a targeting rule, first create them and apply or map them to the data graph that you’re using. A rule has access to all attributes, segments, calculated insights, and models that are accessible from the data graph.
- To define more complex rules, you can add up to 50 targeting conditions to a personalization decision.

To create a targeting rule for a personalization decision:

1. From the App Launcher, search for and select Personalization Points.
2. Open the personalization point that you want to create a target rule for.
    
    ![Personalization Points page with the Details tab selected.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-mktg-personalization-264-0-0-production-enus/a0333848-4ac6-4276-8ef1-c982634d78e0/personalization/images/persnl_points_create_decision_details.png)
3. Click the **Related** tab.
4. On the Related Tab, for the decision that you want to add a targeting rule to, click ![Image showing the action menu icon](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-mktg-personalization-264-0-0-production-enus/a0333848-4ac6-4276-8ef1-c982634d78e0/personalization/images/persnl_down_arrow.png) and select **Edit**.
    
    ![The selected Personalization Decision page with the Edit option highlighted.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-mktg-personalization-264-0-0-production-enus/a0333848-4ac6-4276-8ef1-c982634d78e0/personalization/images/persnl_points_targeting_rule_edit.png)
5. Click **Next**.
6. If you are adding a targeting rule to a personalization point that uses a static banner with a call to action, click **Next** to skip configuring the Personalization attributes.
7. In the Targeting Rules window, select when you want the targeting rule to take affect.
    
     
    | Option | Description |
    | --- | --- |
    | Always (No Conditions) | No conditions are imposed. All visitors are eligible to receive the personalized content. |
    | All Conditions Are Met | If all conditions are met for a visitor, they’re eligible to receive the personalized content. |
    | Any Condition Is Met | If any one of the conditions is met for a visitor, they’re eligible to receive the personalized content. |
8. Click **Add Condition**. You can add up to 50 conditions to a personalization decision.
9. Select the resource that you want the condition to use.
    
    Clicking a resource opens a menu extension showing additional options that you can select.
    
     
    | Resource Option | Description |
    | --- | --- |
    | Direct Attributes | Use direct attributes on the root object of the data graph. |
    | Related Attributes | Use related attributes on the root object of the data graph. |
    | Segments | Use available segment memberships defined at the root of the data graph. |
    | Calculated Insights | Use available calculated insights defined at the root of the data graph. |
    | Predictive Models | Use the available Einstein Studio models that are mapped to a real-time data graph in Einstein Studio. |
    | Scheduling | Use date range or day and time selections to define when personalized content is available and displayed following a personalization request. |
    | Source | Specify a URL to use in the decision request. For example, create a targeting rule to return decisions only when an individual visits a specific web page or when a URL ends with a specific path. |
    | UTM Parameters | Target Urchin Tracking Module (UTM) parameters in a URL. For example, create a targeting rule to return decisions only when an individual accesses a web page that contains a specific UTM value. |
    | Visit Context | Specify a page type, such as a home, product, or category page with a decision request. For example, create a targeting rule that returns decisions when an individual accesses certain web pages. |
    | User Agent | Configure targeting rules based on an individual's device type, browser, or operating system. |
    | Location | Configure targeting rules based on an individual's IP-derived location. Supported rules include country, state, and latitude and longitude coordinates. For supported country and state values, see [Standard Countries and Territories for Address Picklists](https://help.salesforce.com/s/articleView?id=xcloud.admin_state_country_picklists_standard_countries.htm&type=5&language=en_US). |
10. Configure the operator, relevant values, or both to define the targeting rule condition.
11. Save your work.

#### See Also

- [Configure a Personalization Point](https://help.salesforce.com/s/articleView?id=mktg.mc_persnl_personalization_point_configure.htm&release=264.0.0&type=5 "When you configure a personalization point, you define the data space that the personalization point uses for data and the profile data graph to use for making decisions. You also select a personalization type to define the kind of personalization to provide and a schema to ensure that decision responses appear in a consistent format.")
- [Create a Personalization Campaign](https://help.salesforce.com/s/articleView?id=mktg.persnl_campaign_create.htm&release=264.0.0&type=5 "Configure a personalization campaign using a guided configuration process that steps you through creating, mapping, and deploying a personalized experience.")
- [Modify a Decision](https://help.salesforce.com/s/articleView?id=mktg.persnl_personalization_point_decision_modify.htm&release=264.0.0&type=5 "You can change decision properties or priority for a personalization point.")
- [Add a Merge Field](https://help.salesforce.com/s/articleView?id=mktg.persnl_point_decision_add_merge_fields.htm&release=264.0.0&type=5 "To include profile data in personalization decision text, use merge fields.")