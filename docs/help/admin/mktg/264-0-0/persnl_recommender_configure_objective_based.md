---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 9cbb33860064ac4eeb85d67b2ebe361e00ba90e08a30db0c0d16a16f975cc90b
title: Configure an Objective-Based Recommender
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/mktg/264-0-0/persnl_recommender_configure_objective_based.md
canonical_url: https://help.salesforce.com/s/articleView?id=mktg.persnl_recommender_configure_objective_based.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 56a34d11aef01f7f752f07fe6b14e1fb5f6a96e75e7f920c94520d12e6986881
description: Using a deep learning model, an objective-based recommender generates personalized, targeted recommendations for individuals to advance a specific business-related goal. Select a predefined objective or create a custom objective. Predefined objectives require the related Data 360 entities in your profile and item data graphs.
products:
  - Marketing
  - Salesforce Personalization
  - Marketing Cloud Next
release: "264"
---
# Configure an Objective-Based Recommender

Using a deep learning model, an objective-based recommender generates personalized, targeted recommendations for individuals to advance a specific business-related goal. Select a predefined objective or create a custom objective. Predefined objectives require the related Data 360 entities in your profile and item data graphs.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience in Professional, Enterprise, Unlimited, and Developer editions with a Salesforce Personalization license.</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d21899e54">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d21899e54 ">To configure recommenders:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d21899e54 ">Personalization Admin and Personalization User permission sets</td>

          </tr>
        </tbody>
      </table>

1. From the App Launcher, search for and select **Personalization Recommenders**.
2. Select **New Recommender**.
3. In the **Create a Recommender** window, select **Go to Guided Setup**.
4. On the **Data** step, select a data space.
    
    The data space determines which data graphs are available.
5. Select a profile data graph.
    
    The profile data graph determines which profiles are eligible to receive personalized content and which profile-related attributes the personalization decision process can use. The menu lists only the profile data graphs in the selected data space.
    
    ![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-mktg-personalization-264-0-0-production-enus/a0333848-4ac6-4276-8ef1-c982634d78e0/images/icon_note.png)
    
    Note For a custom objective, include the engagement signal DMOs and fields in the profile data graph so that they’re available during objective creation. Include user ID, timestamp ID, and unique ID in the primary DMO. Include any DMOs and fields used in filters.
6. Select an item data graph.
    
    The item data graph returns item or catalog content based on its root data model object. The recommender uses the content to create personalized recommendations. The menu lists item data graphs in the selected data space.
    
    ![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-mktg-personalization-264-0-0-production-enus/a0333848-4ac6-4276-8ef1-c982634d78e0/images/icon_note.png)
    
    Note For a custom objective, include the DMO and field that the engagement signal uses to identify an item in the item data graph. This makes the engagement signal available during objective creation.
7. (Optional) Turn on **Fallback Recommender**, and select a recommender.
    
    The fallback recommender provides additional recommendations when the primary recommender doesn't return enough items.
8. Select **Continue**.
9. On the **Recommender Type** step, select **Objective-Based Recommendations**.
    
    For predefined objectives to function correctly, first configure the profile and item data graphs with Data 360 entities.
10. (Optional) To configure content variant selection, expand **Advanced Options**, and under **Optimize Content Variant Selection (Optional)**, select the **Content Variant DMO** that contains the content variants.
    
    Offer Treatment Selection supports predefined and custom objectives. It’s available only when the selected item data graph uses the Offer DMO as its root object. The list shows DMOs directly related to the Offer DMO. DMOs configured for localization don’t appear.
11. Set an objective:
    - To use an existing or predefined objective, select **Existing Objective** and select an objective from the list. The list filters objectives based on the selected profile data graph and DMO relationships to the item data graph. <table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
              <thead class="slds-text-title_caps ">
                <tr><th class="slds-cell-wrap" scope="col" id="d21899e219">Objective</th>
                <th class="slds-cell-wrap" scope="col" id="d21899e222">Description</th>
              </tr></thead>
              <tbody><tr class="">
                <td class="slds-cell-wrap" data-label="Objective" headers="d21899e219">Maximize Revenue</td>
                <td class="slds-cell-wrap" data-label="Description" headers="d21899e222">This objective returns recommendations intended to increase checkout
                  frequency, increase cart value at checkout, or both. Make sure that the data graphs
                  are configured correctly. See <a href="https://help.salesforce.com/s/articleView?id=mktg.persnl_setup_profile_dg_for_max_rev.htm&amp;release=264.0.0&amp;type=5" title="To use the maximize revenue recommender with a profile data graph for a retail environment, you add certain objects and fields to the profile data graph.">Configure
                    Profile Data Graph for the Maximize Revenue Recommender</a> and <a href="https://help.salesforce.com/s/articleView?id=mktg.persnl_setup_item_dg_for_max_rev.htm&amp;release=264.0.0&amp;type=5" title="When configuring an item data graph for use with the Maximize Revenue recommender, make sure to include these related objects and fields. The Maximize Revenue recommender uses the Product Sales calculated insight. Configure the insight before creating the item data graph.">Configure
                    Item Data Graph for the Maximize Revenue Recommender</a>.</td>
              </tr>
              <tr class="">
                <td class="slds-cell-wrap" data-label="Objective" headers="d21899e219">Maximize Revenue with Promotions</td>
                <td class="slds-cell-wrap" data-label="Description" headers="d21899e222">This objective returns promotion recommendations to influence product
                  purchases through increased checkout frequency, increased cart value at checkout,
                  or both. By analyzing purchase history and order details across your website, app,
                  and point of sale system, Salesforce Personalization identifies the promotions that
                  actually trigger purchases. It then suggests the promotions that are most likely to
                  increase total revenue based on each customer's unique shopping habits. To
                  effectively use this predefined objective, make sure that the event streams, data
                  model, and data graphs are configured as outlined in these topics: <a href="https://help.salesforce.com/s/articleView?id=mktg.persnl_setup_profile_dg_for_max_rev_with_prom.htm&amp;release=264.0.0&amp;type=5" title="To use the Maximize Revenue with Promotions recommender, make sure that you include these related objects and fields to capture product and promotion engagement data.">Configure Profile Data Graph for the Maximize Revenue with
                    Promotion Recommender</a>, <a href="https://help.salesforce.com/s/articleView?id=mktg.persnl_setup_item_dg_for_max_rev_with_prom.htm&amp;release=264.0.0&amp;type=5" title="When configuring an item data graph for use with the Maximize Revenue with Promotions recommender, make sure that you include these related objects and fields.">Configure Item Data Graph for the Maximize Revenue with Promotion
                    Recommender</a>, and <a href="https://help.salesforce.com/s/articleView?id=mktg.persnl_setup_event_streams_and_data_models_for_max_rev_with_prom.htm&amp;release=264.0.0&amp;type=5" title="Set up the required event streams and data models to enable the Maximize Revenue with Promotion recommender to surface high-impact offers based on real-time engagement and purchase patterns.">Configure Event Streams and Data Models for Maximize Revenue with
                    Promotions Recommenders</a>.</td>
              </tr>
              <tr class="">
                <td class="slds-cell-wrap" data-label="Objective" headers="d21899e219">Maximize Clicks</td>
                <td class="slds-cell-wrap" data-label="Description" headers="d21899e222">This objective returns articles that are organized to maximize clicks based
                  on current and historical article interaction from machine learning. Make sure that
                  the data graphs are configured correctly. See <a href="https://help.salesforce.com/s/articleView?id=mktg.persnl_setup_profile_dg_for_max_clicks.htm&amp;release=264.0.0&amp;type=5" title="To use the maximize clicks recommender, make sure to configure these relationships and add these objects and fields to the profile data graph.">Configure Profile Data Graph for the Maximize Clicks Recommender</a> and
                  <a href="https://help.salesforce.com/s/articleView?id=mktg.persnl_setup_item_dg_for_max_clicks.htm&amp;release=264.0.0&amp;type=5" title="When configuring an item data graph for use with the Maximize Clicks recommender, make sure to include these related objects and fields.">Configure Item Data Graph for the Maximize Clicks Recommender</a>.
                </td>
              </tr>
              <tr class="">
                <td class="slds-cell-wrap" data-label="Objective" headers="d21899e219">Maximize Email Clicks</td>
                <td class="slds-cell-wrap" data-label="Description" headers="d21899e222">This recommender returns email content organized to maximize email clicks
                  based on current and historical email engagement from machine learning. Configure
                  the profile and item data graphs before you use this objective.<ul>
                    <li><a href="https://help.salesforce.com/s/articleView?id=mktg.persnl_setup_profile_dg_for_max_email_clicks.htm&amp;release=264.0.0&amp;type=5" title="To use the Maximize Email Clicks recommender, add email engagement and personalization data to a standard or real-time profile data graph with Unified Individual as the primary data model object.">Configure Profile Data Graph for the Maximize Email Clicks Recommender</a></li>

                    <li><a href="https://help.salesforce.com/s/articleView?id=mktg.persnl_setup_item_dg_for_email_content_recommenders.htm&amp;release=264.0.0&amp;type=5" title="To use the Maximize Email Clicks or Maximize Revenue with Email Content recommender, create an item data graph with Electronic Media as the primary data model object.">Configure Item Data Graph for Email Content Recommenders</a></li>

                  </ul>
                </td>
              </tr>
              <tr class="">
                <td class="slds-cell-wrap" data-label="Objective" headers="d21899e219">Maximize Revenue with Email Content</td>
                <td class="slds-cell-wrap" data-label="Description" headers="d21899e222">This recommender returns email content organized to maximize revenue based
                  on current and historical email engagement and purchase behavior from machine
                  learning. Configure the profile and item data graphs before you use this objective.
                  <ul>
                    <li><a href="https://help.salesforce.com/s/articleView?id=mktg.persnl_setup_profile_dg_for_max_rev_with_email_content.htm&amp;release=264.0.0&amp;type=5" title="To use the Maximize Revenue with Email Content recommender, make sure that you include these related objects and fields to capture product purchase, email engagement, and personalization data.">Configure Profile Data Graph for the Maximize Revenue with Email Content Recommender</a></li>

                    <li><a href="https://help.salesforce.com/s/articleView?id=mktg.persnl_setup_item_dg_for_email_content_recommenders.htm&amp;release=264.0.0&amp;type=5" title="To use the Maximize Email Clicks or Maximize Revenue with Email Content recommender, create an item data graph with Electronic Media as the primary data model object.">Configure Item Data Graph for Email Content Recommenders</a></li>

                  </ul>
                </td>
              </tr>
            </tbody></table>
    - To create a custom objective, select **New Objective** and use the instructions in [Create a Custom Objective](https://help.salesforce.com/s/articleView?id=mktg.persnl_recommender_create_custom_objective.htm&release=264.0.0&type=5 "Using specific engagement signals, you can create custom business objectives to use with objective-based recommenders. You can reuse this objective to enhance the customer journey and deliver real-time, personalized recommendations, simplifying setup and boosting customer engagement. You can also use custom objectives to support recommendations for accounts. Common scenarios include upsell and cross-sell product recommendations for an account. Use these recommendations to guide your sales and service teams, or buyers visiting an account's partner extranet site.").
12. Select **Continue**.
13. (Optional) On the **Filters** step, add filters to include or exclude items.
    
    See [Add Recommendation Filters](https://help.salesforce.com/s/articleView?id=mktg.persnl_recommender_filters_configure.htm&release=264.0.0&type=5 "Use filters during guided setup or when you edit a recommender to control exactly which items appear in your recommendations.").
14. On the **Review** step, enter a recommender name and an optional description, then review your configuration.
    
    The Recommender API Name is autogenerated.
15. Select **Continue**.
16. On the **Simulate** step, select **Save**.
    
    The simulator shows content variant information for each recommended item.

Salesforce Personalization creates the recommender. You can select the recommender for any personalization point decision.

- **[Create a Custom Objective](https://help.salesforce.com/s/articleView?id=mktg.persnl_recommender_create_custom_objective.htm&release=264.0.0&type=5)**  
    Using specific engagement signals, you can create custom business objectives to use with objective-based recommenders. You can reuse this objective to enhance the customer journey and deliver real-time, personalized recommendations, simplifying setup and boosting customer engagement. You can also use custom objectives to support recommendations for accounts. Common scenarios include upsell and cross-sell product recommendations for an account. Use these recommendations to guide your sales and service teams, or buyers visiting an account's partner extranet site.
- **[Custom Objective for Offers](https://help.salesforce.com/s/articleView?id=mktg.persnl_recommender_custom_obj_for_offers.htm&release=264.0.0&type=5)**  
    Custom objectives use deep learning models to predict the offers that are most likely to drive your business outcomes, even when customers don't directly interact with the offer itself.

#### See Also

- [Engagement Signals and Metrics](https://help.salesforce.com/s/articleView?id=mktg.persnl_engagement_signals_and_metrics.htm&release=264.0.0&type=5 "Create engagement signals and metrics to track interactions across channels as individuals engage with your brand. You can then use these engagement signals when creating objective-based recommenders to deliver personalized recommendations with Salesforce Personalization in Marketing Cloud Next.")
- [Engagement Signals](https://help.salesforce.com/s/articleView?id=mktg.persnl_engagement_signals.htm&language=en_US)
- [Using Data Graphs With Personalization](https://help.salesforce.com/s/articleView?id=mktg.persnl_setup_data_graphs_using.htm&release=264.0.0&type=5 "Salesforce Personalization requires the Data 360 profile data graph and item data graph. The profile data graph provides real-time data to determine personalization eligibility. The item data graph provides data to the Personalization recommenders that are used to generate recommendations.")
- [Configure Data 360 Insights for Personalization](https://help.salesforce.com/s/articleView?id=mktg.persnl_setup_insights.htm&release=264.0.0&type=5 "You can configure Data 360 insights to define and calculate multidimensional metrics for use by Salesforce Personalization. Using insights, you can define specialized metrics to provide more in-depth views into customer activity, better understand site or app interaction, or gauge customer satisfaction.")
- [Personalization Points in Salesforce Personalization](https://help.salesforce.com/s/articleView?id=mktg.persnl_personalization_point.htm&release=264.0.0&type=5 "Use Salesforce Personalization in Marketing Cloud Next to create a personalization point. This object delivers personalized content by tying together a data space, profile data graph, personalization type, and response template. After you define these entities, you can add decisions and targeting rules to the personalization point.")
- [Add Recommendation Filters](https://help.salesforce.com/s/articleView?id=mktg.persnl_recommender_filters_configure.htm&release=264.0.0&type=5 "Use filters during guided setup or when you edit a recommender to control exactly which items appear in your recommendations.")
- [Create a Custom Objective](https://help.salesforce.com/s/articleView?id=mktg.persnl_recommender_create_custom_objective.htm&release=264.0.0&type=5 "Using specific engagement signals, you can create custom business objectives to use with objective-based recommenders. You can reuse this objective to enhance the customer journey and deliver real-time, personalized recommendations, simplifying setup and boosting customer engagement. You can also use custom objectives to support recommendations for accounts. Common scenarios include upsell and cross-sell product recommendations for an account. Use these recommendations to guide your sales and service teams, or buyers visiting an account's partner extranet site.")