---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: c9f1f04c19293edcaf47ddf1e3cfc58c843a1b1937d904f997bbea5c3dc21f02
title: Create a Custom Objective for Offers
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/mktg/264-0-0/persnl_recommender_create_custom_obj_for_offers.md
canonical_url: https://help.salesforce.com/s/articleView?id=mktg.persnl_recommender_create_custom_obj_for_offers.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 955d6b6d98f242f21ecbe49c630d5db7a4aef68201a28fff049d3afbe7c72be9
description: Using indirect engagement signals, create custom objectives for offers in objective-based recommenders. This objective trains the machine learning model to deliver relevant, personalized offers that drive your business goals. To do this, the model links promotional offers to downstream conversions, such as product purchases.
products:
  - Marketing
  - Salesforce Personalization
  - Marketing Cloud Next
release: "264"
---
# Create a Custom Objective for Offers

Using indirect engagement signals, create custom objectives for offers in objective-based recommenders. This objective trains the machine learning model to deliver relevant, personalized offers that drive your business goals. To do this, the model links promotional offers to downstream conversions, such as product purchases.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:left;vertical-align:top;" id="d28044e40">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d28044e40 ">To configure recommenders:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d28044e40 ">Change and Edit Recommenders</td>

          </tr>
        </tbody>
      </table>

Custom objectives with indirect signals differ from standard objectives. Make sure you meet these requirements.

- When you configure the engagement signal metric for the objective, provide the offer as the item identifier.
- Configure the Profile Data Graph to include both the indirect item (for example, offer) and direct item (for example, product or form).
- Configure the conversion event ingested into Data 360 from SDK or a data stream to track the specific offer applied during the conversion. If an offer has a many-to-one (N:1) relationship with a promotion, identify the promotion in the conversion event instead of the offer.

1. Complete steps 1 through 4 in [Create a Custom Objective](https://help.salesforce.com/s/articleView?id=mktg.persnl_recommender_create_custom_objective.htm&release=264.0.0&type=5 "Using specific engagement signals, you can create custom business objectives to use with objective-based recommenders. You can reuse this objective to enhance the customer journey and deliver real-time, personalized recommendations, simplifying setup and boosting customer engagement. You can also use custom objectives to support recommendations for accounts. Common scenarios include upsell and cross-sell product recommendations for an account. Use these recommendations to guide your sales and service teams, or buyers visiting an account's partner extranet site.").
2. Select an engagement signal metric that identifies the promotion or offer as the item identifier.
    
    This item identifier must match the identifier that you plan to include with your conversion event. For example, see Example: Product Order with Offer.
3. Click **Next**
4. Select additional engagement signals to train the machine learning model.
    
    For these additional signals, use the direct conversion item, such as the purchased product, as the item identifier.
5. Click **Next**.
6. (Optional) Add filters.
    
    You can add filters to a recommender at any time. See [Add Recommendation Filters](https://help.salesforce.com/s/articleView?id=mktg.persnl_recommender_filters_configure.htm&release=264.0.0&type=5 "Use filters during guided setup or when you edit a recommender to control exactly which items appear in your recommendations.").
7. Save the recommender.