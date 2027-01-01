---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 6e6516bc9953446af1c4aaa99f4d85d1ef22b0c11f7aaaef16c9a0aff962528b
title: Create a Custom Objective
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/mktg/264-0-0/persnl_recommender_create_custom_objective.md
canonical_url: https://help.salesforce.com/s/articleView?id=mktg.persnl_recommender_create_custom_objective.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 34709496f621c542a1b9b4783116b5a32954bda658cbb76829fa65d16a6bfcdc
description: Using specific engagement signals, you can create custom business objectives to use with objective-based recommenders. You can reuse this objective to enhance the customer journey and deliver real-time, personalized recommendations, simplifying setup and boosting customer engagement. You can also use custom objectives to support recommendations for accounts. Common scenarios include upsell and cross-sell product recommendations for an account. Use these recommendations to guide your sales and service teams, or buyers visiting an account's partner extranet site.
products:
  - Marketing
  - Salesforce Personalization
  - Marketing Cloud Next
release: "264"
---
# Create a Custom Objective

Using specific engagement signals, you can create custom business objectives to use with objective-based recommenders. You can reuse this objective to enhance the customer journey and deliver real-time, personalized recommendations, simplifying setup and boosting customer engagement. You can also use custom objectives to support recommendations for accounts. Common scenarios include upsell and cross-sell product recommendations for an account. Use these recommendations to guide your sales and service teams, or buyers visiting an account's partner extranet site.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d26370e40">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d26370e40 ">To configure recommenders:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d26370e40 ">Personalization Admin and User permission sets</td>

          </tr>
        </tbody>
      </table>

1. In [Configure an Objective-Based Recommender](https://help.salesforce.com/s/articleView?id=mktg.persnl_recommender_configure_objective_based.htm&release=264.0.0&type=5 "Using a deep learning model, an objective-based recommender generates personalized, targeted recommendations for individuals to advance a specific business-related goal. Select a predefined objective or create a custom objective. Predefined objectives require the related Data 360 entities in your profile and item data graphs."), complete the **Data** step.
2. On the **Recommender Type** step, select **Objective-Based Recommendations**.
    
    If you use Offer Treatment Selection, expand **Advanced Options** and select a **Content Variant DMO** before you select **New Objective**.
3. To create a custom objective, select **New Objective**.
4. Name the objective and add an optional description.
    
    The API name is auto-generated.
5. Select a recommender purpose.
    
    | purpose | description |
    | --- | --- |
    | Maximize | This recommender is designed to maximize a specific business goal. When selected, it provides recommendations aimed at enhancing positive business outcomes, such as increasing orders or signups. |
    | Minimize | This recommender is designed to minimize a specific negative business outcome. When selected, it provides recommendations aimed at reducing issues like cart abandonments. |
6. Select an engagement signal metric, and click **Next**.
    
    If you’re using an indirect engagement signal to build a custom objective, see [Create a Custom Objective for Offers](https://help.salesforce.com/s/articleView?id=mktg.persnl_recommender_create_custom_obj_for_offers.htm&release=264.0.0&type=5 "Using indirect engagement signals, create custom objectives for offers in objective-based recommenders. This objective trains the machine learning model to deliver relevant, personalized offers that drive your business goals. To do this, the model links promotional offers to downstream conversions, such as product purchases.")
    
    ![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-mktg-personalization-264-0-0-production-enus/a0333848-4ac6-4276-8ef1-c982634d78e0/images/icon_note.png)
    
    Note The available metrics are count-based and rely on an underlying engagement signal. To use an engagement signal in a recommender, make sure that the engagement signal attributes are available to map in the selected profile data graph, and the item identifier is available to map in the item data graph.
7. Select any other engagement signals that you want to use to train the machine language learning model.
    
    ![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-mktg-personalization-264-0-0-production-enus/a0333848-4ac6-4276-8ef1-c982634d78e0/images/icon_note.png)
    
    Note Only the engagement signals compatible with the selected profile and item data graphs are available for selection. For example, when recommending products, signals like Product Browsing, Add to Cart, or Purchases may be available as these signals can enhance model performance and improve recommendations.
8. Click **Next**.

After you create the objective, complete the **Filters**, **Review**, and **Simulate** steps in [Configure an Objective-Based Recommender](https://help.salesforce.com/s/articleView?id=mktg.persnl_recommender_configure_objective_based.htm&release=264.0.0&type=5 "Using a deep learning model, an objective-based recommender generates personalized, targeted recommendations for individuals to advance a specific business-related goal. Select a predefined objective or create a custom objective. Predefined objectives require the related Data 360 entities in your profile and item data graphs.").

#### See Also

- [Engagement Signals and Metrics](https://help.salesforce.com/s/articleView?id=mktg.persnl_engagement_signals_and_metrics.htm&release=264.0.0&type=5 "Create engagement signals and metrics to track interactions across channels as individuals engage with your brand. You can then use these engagement signals when creating objective-based recommenders to deliver personalized recommendations with Salesforce Personalization in Marketing Cloud Next.")
- [Engagement Signals](https://help.salesforce.com/s/articleView?id=mktg.persnl_engagement_signals.htm&language=en_US)