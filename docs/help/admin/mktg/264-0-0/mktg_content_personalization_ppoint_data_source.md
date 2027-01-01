---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 1ab3343d43911025d2da59b3e2d6dc4327729627eeacae90810e0d23078cb9c3
title: Use Personalization Point Data in Merge Fields
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/mktg/264-0-0/mktg_content_personalization_ppoint_data_source.md
canonical_url: https://help.salesforce.com/s/articleView?id=mktg.mktg_content_personalization_ppoint_data_source.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: d84ba913463e8ff197f1dd6d442dd40e6b0694395d9539ee31bb455a83d00e3a
description: Show content that Salesforce Personalization selects for each recipient by adding a personalization point as a data source. Then use its attributes in merge fields.
products:
  - Marketing
release: "264"
---
# Use Personalization Point Data in Merge Fields

Show content that Salesforce Personalization selects for each recipient by adding a personalization point as a data source. Then use its attributes in merge fields.

### Required Editions

[View supported editions](https://help.salesforce.com/s/articleView?id=mktg.mktg_editions.htm&release=264.0.0&type=5 "Marketing Cloud Next is available in Growth and Advanced editions, and requires Salesforce Enterprise or Unlimited editions. Some features are limited by edition or purchased add-on. All functionality is available in Lightning Experience only.").

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d59567e47">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d59567e47 ">To create or edit content:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d59567e47 ">
              <p>Marketing Cloud Manager permission set </p>
              <p>AND</p>
              <p style="margin-bottom:0;">any CMS workspace contributor
                role</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d59567e47 ">To publish or unpublish content:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d59567e47 ">
              <p>Marketing Cloud Manager permission set </p>
              <p>AND</p>
              <p style="margin-bottom:0;">a CMS workspace contributor role
                of content admin or content manager</p>
            </td>

          </tr>
        </tbody>
      </table>

Before you begin, make sure that a personalization point of type Dynamic Content or Recommendations is configured in Salesforce Personalization. The personalization point must use the same data space and profile data graph as your content. To show a list of recommended items, see [Show Personalization Recommendations by Using Repeaters](https://help.salesforce.com/s/articleView?id=mktg.mktg_content_personalization_repeater_recommendation.htm&release=264.0.0&type=5 "To show a series of recommendations to customers, such as suggested products or services, connect a repeater to a Salesforce Personalization recommender or use a personalization point of type Recommendations. To show attributes from related objects, such as offer treatments, use a personalization point data provider.").

1. Open an email for editing.
2. In the Data Sources tab, add a data source, and then select **Personalization Point**.
3. Select **Dynamic Content** or **Recommendations**, and then select a personalization point.
4. Select the component that you want to personalize, and then click **{ }**.
    
    For an image component, select **Merge Field** as the image source, and then click **Add Merge Field**.
5. In the Add Merge Field menu, expand **Personalization Point**, expand the personalization point you want to use, and then select an attribute.
    
    For a Dynamic Content personalization point, the menu shows the personalization attributes defined on its content schema. For a Recommendations personalization point, the menu shows all the attributes defined on its content schema. To use an attribute from a related object, expand the related object. Outside a repeater, the merge field shows the first recommended item.
6. Configure the rest of the merge field details, and then click **Done**.
7. Save your changes.

At send time, the personalization point returns the content for each recipient based on its decisions and targeting rules in Salesforce Personalization.

#### See Also

- [Manage Data Sources for Personalizing Content](https://help.salesforce.com/s/articleView?id=mktg.mktg_content_personalization_data_sources.htm&release=264.0.0&type=5 "To embed personalized data in your marketing content, add a data source. A data source represents an object or element from your org that contains fields and data. After you select a data source, its fields and attributes are available to use in merge fields, expressions, repeater components, and dynamic content.")
- [Personalization Points in Salesforce Personalization](https://help.salesforce.com/s/articleView?id=mktg.persnl_personalization_point.htm&language=en_US)
- [Personalize Content with Merge Fields in Marketing Cloud Next](https://help.salesforce.com/s/articleView?id=mktg.mktg_content_personalization_merge_fields.htm&release=264.0.0&type=5 "Use merge fields to personalize your marketing content with customer data. For example, personalize an email with your customer's name or customize a landing page with products you know they're interested in.")