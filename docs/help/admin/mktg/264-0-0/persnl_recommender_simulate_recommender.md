---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 941513302443cbc75cbd9742175800d36564a1454619c17d1089eac133d6b21a
title: Simulate a Recommender
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/mktg/264-0-0/persnl_recommender_simulate_recommender.md
canonical_url: https://help.salesforce.com/s/articleView?id=mktg.persnl_recommender_simulate_recommender.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: ceb9123072bc091f9d39f9d8fe2fd57786d3bce8d35245ff40a386a88af72071
description: Preview the recommendations in Guided Setup before you save a recommender or for a trained existing recommender. Select a sample recipient to see which items the recommender returns based on your current configuration.
products:
  - Marketing
  - Salesforce Personalization
  - Marketing Cloud Next
release: "264"
---
# Simulate a Recommender

Preview the recommendations in Guided Setup before you save a recommender or for a trained existing recommender. Select a sample recipient to see which items the recommender returns based on your current configuration.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d35344e38">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d35344e38 ">To configure recommenders:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d35344e38 ">Personalization Admin and User permission sets</td>

          </tr>
        </tbody>
      </table>

1. To simulate a new or existing recommender:
    
    - complete the steps before **Simulate** in Guided Setup. See [Configure an Objective-Based Recommender](https://help.salesforce.com/s/articleView?id=mktg.persnl_recommender_configure_objective_based.htm&release=264.0.0&type=5 "Using a deep learning model, an objective-based recommender generates personalized, targeted recommendations for individuals to advance a specific business-related goal. Select a predefined objective or create a custom objective. Predefined objectives require the related Data 360 entities in your profile and item data graphs.") or [Configure a Rule-Based Recommender](https://help.salesforce.com/s/articleView?id=mktg.persnl_recommender_configure_rule_based.htm&release=264.0.0&type=5 "Use business logic and Data 360 calculated insights to generate a personalized list of recommendations.")
    - For a trained existing recommender, from the App Launcher, search for and select **Recommenders**. Open the recommender, select **Edit**, and then select **Simulate** in the left panel.
2. Search for and select an individual or account in the **Sample Recipient** field.
    
    Depending on the root DMO of the profile data graph, the ID is either the user's Individual ID or Unified Individual ID. Use [Data Explorer](https://help.salesforce.com/s/articleView?id=data.c360_a_data_explorer.htm&language=en_US&type=5) to look up an individual's Individual ID or Unified Individual ID.
3. (Optional) Search for and select an item in the **Anchor Item** field.
    
    An anchor item, such as a product, provides a starting point for recommendations. For example, selecting a large blue T-shirt can return similar blue clothing items when filters match color and category. Change the anchor item to test different recommendations.
4. Select **Simulate**.
5. Review the returned items.
    
    Expand an item to review its recommendation details. For a recommender with a content variant DMO, the details include values from the selected content variant DMO.
6. In Guided Setup, select **Save** to save your changes.

#### See Also

- [Using Data Graphs With Personalization](https://help.salesforce.com/s/articleView?id=mktg.persnl_setup_data_graphs_using.htm&release=264.0.0&type=5 "Salesforce Personalization requires the Data 360 profile data graph and item data graph. The profile data graph provides real-time data to determine personalization eligibility. The item data graph provides data to the Personalization recommenders that are used to generate recommendations.")
- [Configure Data 360 Insights for Personalization](https://help.salesforce.com/s/articleView?id=mktg.persnl_setup_insights.htm&release=264.0.0&type=5 "You can configure Data 360 insights to define and calculate multidimensional metrics for use by Salesforce Personalization. Using insights, you can define specialized metrics to provide more in-depth views into customer activity, better understand site or app interaction, or gauge customer satisfaction.")
- [Personalization Points in Salesforce Personalization](https://help.salesforce.com/s/articleView?id=mktg.persnl_personalization_point.htm&release=264.0.0&type=5 "Use Salesforce Personalization in Marketing Cloud Next to create a personalization point. This object delivers personalized content by tying together a data space, profile data graph, personalization type, and response template. After you define these entities, you can add decisions and targeting rules to the personalization point.")
- [Add Recommendation Filters](https://help.salesforce.com/s/articleView?id=mktg.persnl_recommender_filters_configure.htm&release=264.0.0&type=5 "Use filters during guided setup or when you edit a recommender to control exactly which items appear in your recommendations.")