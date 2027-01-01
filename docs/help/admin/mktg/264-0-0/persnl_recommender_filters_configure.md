---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 4021addc84fd5fd214e365c36d612ff74c9c041370e91afc18fb9e69766161c7
title: Add Recommendation Filters
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/mktg/264-0-0/persnl_recommender_filters_configure.md
canonical_url: https://help.salesforce.com/s/articleView?id=mktg.persnl_recommender_filters_configure.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: a196bebe0fc7a45d3e2e5479fb2c728ecf7ef2d0684b619de6fd6fb9990b77a0
description: Use filters during guided setup or when you edit a recommender to control exactly which items appear in your recommendations.
products:
  - Marketing
  - Salesforce Personalization
  - Marketing Cloud Next
release: "264"
---
# Add Recommendation Filters

Use filters during guided setup or when you edit a recommender to control exactly which items appear in your recommendations.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d20029e38">User Permissions
              Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d20029e38 ">To configure recommendation filters:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d20029e38 ">Personalization Admin and User permission sets</td>

          </tr>
        </tbody>
      </table>

1. To configure filters for a new or existing recommender:
    
    - complete the steps before **Filters** in Guided Setup. See [Configure an Objective-Based Recommender](https://help.salesforce.com/s/articleView?id=mktg.persnl_recommender_configure_objective_based.htm&release=264.0.0&type=5 "Using a deep learning model, an objective-based recommender generates personalized, targeted recommendations for individuals to advance a specific business-related goal. Select a predefined objective or create a custom objective. Predefined objectives require the related Data 360 entities in your profile and item data graphs.") or [Configure a Rule-Based Recommender](https://help.salesforce.com/s/articleView?id=mktg.persnl_recommender_configure_rule_based.htm&release=264.0.0&type=5 "Use business logic and Data 360 calculated insights to generate a personalized list of recommendations.")
    - For an existing recommender, from the App Launcher, search for and select **Recommenders**. Open the recommender, select **Edit**, and then select **Filters** in the left panel.
2. Select the **Include** or **Exclude** tab.
3. Under **Take Action When**, select **All Conditions Are Met** or **Any Condition Is Met** to specify how filter groups are evaluated.
4. In the filter group, select **All Conditions Are Met** or **Any Condition Is Met** to specify how conditions in the group are evaluated.
5. Select **Add Condition**.
6. Select a **Data Graph Resource**.
    
    Personalization uses the selected resource to determine whether an item fits the recommendation. Select a direct attribute, related attribute, or calculated insight. Use subcategories to narrow the list.
7. Select a filter type.
    
     
    | Option | Description |
    | --- | --- |
    | Decision Context | Matches attributes to the item that a visitor is viewing. For example, if you select the Color resource, Personalization includes or excludes items that match the color of the visitor's current item. |
    | Static | Filters items by using specific attributes like price, category, or date. For example, include items under $10 or exclude items published before a certain date. You can also filter by dynamic context variables in your request. To configure dynamic context variables, see [Filter Recommendations Using Dynamic Context Variables](https://help.salesforce.com/s/articleView?id=mktg.persnl_recommender_filter_using_dynamic_variable.htm&release=264.0.0&type=5 "Build recommender filters that adapt to each user's context at runtime. Specify dynamic context variables for string, number, or date fields instead of fixed values, and the recommender resolves them from the personalization request."). |
    | Profile Data Graph | Uses attributes from the profile data graph to filter items for a visitor. For example, use a static profile attribute, such as maximum affordable home, to show homes under that amount. Use a calculated insight, such as purchase history, to hide previously purchased items or show items only to returning visitors. |
8. Select an operator.
    
    Available operators depend on the filter type and field data type. For details, see [Recommendation Filter Operators](https://help.salesforce.com/s/articleView?id=mktg.persnl_recommender_filters_operators.htm&release=264.0.0&type=5 "Select the appropriate operator to compare catalog fields against static values, customer profile attributes, or session context to refine recommendation logic.")
9. Define the filter value or resource anchor:
    
    - **Static:** Enter the specific value to filter against.
    - **Decision Context:** Select an attribute to act as the context anchor.
    - **Profile Data Graph:** Select a direct attribute, related attribute, or calculated insight. Apply optional metrics for loyalty targeting or value constraints as needed. As a prerequisite, create a calculated insight for your selected profile data graph before using this option.
10. (Optional) Add more filter logic.
    
    - To add another condition to the group, select **Add Condition**.
    - To add another group of conditions, select **Add Group**, and select how the conditions in the group are evaluated.
11. Save the filter configuration:
    
    - For a new recommender in Guided Setup, select **Continue**.
    - For an existing recommender, select **Save**.
    
    Guided Setup saves the filter configuration when you save the recommender.