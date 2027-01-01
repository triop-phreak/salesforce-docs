---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 38adb6356979686b25d8f4f08ac002b559f886b158b95d86babe15aaf71cee0d
title: Show Personalization Recommendations by Using Repeaters
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/mktg/264-0-0/mktg_content_personalization_repeater_recommendation.md
canonical_url: https://help.salesforce.com/s/articleView?id=mktg.mktg_content_personalization_repeater_recommendation.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 41d69b16a40da46a24798872712f3bba601f6706e5ea37f7b16759de4f4a4600
description: To show a series of recommendations to customers, such as suggested products or services, connect a repeater to a Salesforce Personalization recommender or use a personalization point of type Recommendations. To show attributes from related objects, such as offer treatments, use a personalization point data provider.
products:
  - Marketing
release: "264"
---
# Show Personalization Recommendations by Using Repeaters

To show a series of recommendations to customers, such as suggested products or services, connect a repeater to a Salesforce Personalization recommender or use a personalization point of type Recommendations. To show attributes from related objects, such as offer treatments, use a personalization point data provider.

### Required Editions

[View supported editions](https://help.salesforce.com/s/articleView?id=mktg.mktg_editions.htm&release=264.0.0&type=5 "Marketing Cloud Next is available in Growth and Advanced editions, and requires Salesforce Enterprise or Unlimited editions. Some features are limited by edition or purchased add-on. All functionality is available in Lightning Experience only.").

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d63941e49">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d63941e49 ">To create or edit content:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d63941e49 ">
              <p>Marketing Cloud Manager permission set </p>
              <p>AND</p>
              <p style="margin-bottom:0;">any CMS workspace contributor
                role</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d63941e49 ">To publish or unpublish content:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d63941e49 ">
              <p>Marketing Cloud Manager permission set </p>
              <p>AND</p>
              <p style="margin-bottom:0;">a CMS workspace contributor role
                of content admin or content manager</p>
            </td>

          </tr>
        </tbody>
      </table>

For basic information about working with repeater components, see [Add a Repeater to a Marketing Email](https://help.salesforce.com/s/articleView?id=mktg.mktg_content_personalization_repeater.htm&release=264.0.0&type=5 "Show a series of items such as new or best-selling products, recent order updates, upcoming events or promotions, and more with a repeater component. Connect the repeater to a data source, such as an event, default data graph attribute, Personalization recommender, or personalization point. Customize the repeater layout, and add merge fields to the nested components to show data from the repeater source.")

1. In the [Data Sources tab](https://help.salesforce.com/s/articleView?id=mktg.mktg_content_personalization_data_sources.htm&release=264.0.0&type=5 "To embed personalized data in your marketing content, add a data source. A data source represents an object or element from your org that contains fields and data. After you select a data source, its fields and attributes are available to use in merge fields, expressions, repeater components, and dynamic content."), add the Personalization recommender or personalization point that you want to use in the repeater.
    
    Only trained recommenders that are based on the same data graph as the email are shown. For a personalization point, select **Recommendations**, and then select the personalization point. Only personalization points that use the same data space and profile data graph as the email are shown.
2. Drag a Repeater to the canvas.
3. On the Settings tab in the component property panel, adjust the properties in the Data Layout section. Select a Repeater Layout, then adjust the number of items and items per row.
    
    If you ‌change the repeater layout when it contains content or data, the content, data, and any style settings within the repeater get removed.
4. For the Repeater Source, select the Personalization recommender or personalization point.
5. Add a recommendation merge field to a component nested in the repeater. For example, add the name of a recommended product.
    1. Select a heading component in the repeater and click **{ }**.
    2. In the Add Merge Field menu, expand **Recommendations**, and then select **Product Name**.
        
        For a personalization point, expand **Personalization Point**, expand the personalization point that you want to use, and then select an attribute. To use an attribute from a related object, such as an offer treatment, expand the related object, and then select the attribute.
    3. Configure the rest of the merge field details, and then click **Done**.
6. Continue adding merge fields to components in the repeater, and customize each component’s settings and style as desired.
7. Save your changes as you work.

![Example](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-mktg-mktg_all-264-0-0-production-enus/dcafbb0f-f3cb-4957-8896-3608feeef908/images/icon_example.png)

Example

You want to recommend offers to each recipient and show the email-specific text and image for each offer. In Salesforce Personalization, your admin created a Recommendations personalization point whose content schema includes attributes from the Offer Treatment object. In your email, add the personalization point as a data source, add a repeater, and select the personalization point as the repeater source. In the repeater, add merge fields for the offer name, and for the offer treatment’s body text and image URL.

#### See Also

- [Manage Data Sources for Personalizing Content](https://help.salesforce.com/s/articleView?id=mktg.mktg_content_personalization_data_sources.htm&release=264.0.0&type=5 "To embed personalized data in your marketing content, add a data source. A data source represents an object or element from your org that contains fields and data. After you select a data source, its fields and attributes are available to use in merge fields, expressions, repeater components, and dynamic content.")