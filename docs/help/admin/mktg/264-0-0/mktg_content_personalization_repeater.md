---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 42f495f1f6210fceb3dc8bd6b64f82868f34fa565162d919b62d7b442719b6da
title: Add a Repeater to a Marketing Email
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/mktg/264-0-0/mktg_content_personalization_repeater.md
canonical_url: https://help.salesforce.com/s/articleView?id=mktg.mktg_content_personalization_repeater.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 8237b0e9ecb0ad8cd2fb71c35ab3a8e6ed8a22e943c34c49eb5128823d8a514c
description: Show a series of items such as new or best-selling products, recent order updates, upcoming events or promotions, and more with a repeater component. Connect the repeater to a data source, such as an event, default data graph attribute, Personalization recommender, or personalization point. Customize the repeater layout, and add merge fields to the nested components to show data from the repeater source.
products:
  - Marketing
release: "264"
---
# Add a Repeater to a Marketing Email

Show a series of items such as new or best-selling products, recent order updates, upcoming events or promotions, and more with a repeater component. Connect the repeater to a data source, such as an event, default data graph attribute, Personalization recommender, or personalization point. Customize the repeater layout, and add merge fields to the nested components to show data from the repeater source.

### Required Editions

[View supported editions](https://help.salesforce.com/s/articleView?id=mktg.mktg_editions.htm&release=264.0.0&type=5 "Marketing Cloud Next is available in Growth and Advanced editions, and requires Salesforce Enterprise or Unlimited editions. Some features are limited by edition or purchased add-on. All functionality is available in Lightning Experience only.").

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d90605e47">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d90605e47 ">To create or edit content:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d90605e47 ">
              <p>Marketing Cloud Manager permission set </p>
              <p>AND</p>
              <p style="margin-bottom:0;">any CMS workspace contributor
                role</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d90605e47 ">To publish or unpublish content:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d90605e47 ">
              <p>Marketing Cloud Manager permission set </p>
              <p>AND</p>
              <p style="margin-bottom:0;">a CMS workspace contributor role
                of content admin or content manager</p>
            </td>

          </tr>
        </tbody>
      </table>

When you work with repeaters, keep these considerations in mind.

- If a repeater source doesn’t have data applicable to an email recipient, the repeater appears empty when that recipient opens the email in their inbox.
- There’s no limit to the number of items shown in a repeater, but too many items can increase the size of your entire email.
- If you change a repeater source after its attributes are used in merge fields, to save the content, you must delete those merge fields. Then, you can add a new repeater source and recreate the merge fields.
- To show recommendations from Salesforce Personalization in a repeater, see [Show Personalization Recommendations by Using Repeaters](https://help.salesforce.com/s/articleView?id=mktg.mktg_content_personalization_repeater_recommendation.htm&release=264.0.0&type=5 "To show a series of recommendations to customers, such as suggested products or services, connect a repeater to a Salesforce Personalization recommender or use a personalization point of type Recommendations. To show attributes from related objects, such as offer treatments, use a personalization point data provider.").

1. Create or open content for editing.
    1. From the Campaigns tab, open a campaign or create one. Then, on the campaign record, next to the email that you want to work with, click **Edit**.
    2. From the Content tab, open your preferred marketing workspace. Select **Add** | **Content** | **Email**.
    3. From a flow, open a Send Email Message element, and edit the related email.
2. In the [Data Sources tab](https://help.salesforce.com/s/articleView?id=mktg.mktg_content_personalization_data_sources.htm&release=264.0.0&type=5 "To embed personalized data in your marketing content, add a data source. A data source represents an object or element from your org that contains fields and data. After you select a data source, its fields and attributes are available to use in merge fields, expressions, repeater components, and dynamic content.") of the email property panel, make sure that the data you want to include in a repeater is listed as a data source.
3. Drag a Repeater to the canvas.
4. On the Settings tab in the component property panel, adjust the properties in the Data Layout section. Select a Repeater Layout, then adjust the number of items and items per row.
    
    If you ‌change the repeater layout when it contains content or data, the content, data, and any style settings within the repeater get removed.
5. Also in the Settings tab, select a Repeater Source.
    
    ![The Repeater Source field in the component property panel contains the Product Browse Engagement source.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-mktg-mktg_all-264-0-0-production-enus/dcafbb0f-f3cb-4957-8896-3608feeef908/mktg_all/images/mktg_content_personalization_repeater_select_source.png)
6. (Optional) To refine the items that appear in the repeater, click **Edit Expression**, and then define additional filter and sort conditions.
7. To populate the repeater with data, add a merge field to a component nested in the repeater. For example, to dynamically show an image, add a merge field to a nested image component.
    1. Select an image component in the repeater to open the image property panel.
    2. For the image source, select **Merge Field**, and then click **Add Merge Field** under the Source field.
    3. In the Add Merge Field menu, expand the item with the same name as your repeater source.
        
        It's the first item listed in the menu, and it contains attributes from the repeater source.
        
        ![The Add Merge Field menu with the Product\_Browse\_Engagement item highlighted. It's the first item in the menu.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-mktg-mktg_all-264-0-0-production-enus/dcafbb0f-f3cb-4957-8896-3608feeef908/mktg_all/images/mktg_content_personalization_repeater_add_merge_field.png)
    4. Select an image attribute, configure the rest of the merge field details, and click **Done**.
8. Continue adding merge fields to components in the repeater, and customize each component’s settings and style as desired.
9. Save your changes as you work.

![Example](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-mktg-mktg_all-264-0-0-production-enus/dcafbb0f-f3cb-4957-8896-3608feeef908/images/icon_example.png)

Example

You're a marketer, and you want to promote products to returning customers who have recently engaged with your company’s website and products. In your email, add a repeater to the canvas and configure the data layout to show a total of four cards split in two rows. Select **Product Browse Engagement** as the Repeater Source from the default data graph.

Because you’re emailing returning customers, filter and sort the data to show the products they engaged with most recently. Click **Edit Expression**, and sort the Product Browse Engagement results by descending Engagement Date Time. On the canvas, add merge fields to the components in the repeater to dynamically show images, names, and links to each product.

When each customer opens the email, they see a personalized set of the four most recent products that they were interested in.

#### See Also

- [Manage Data Sources for Personalizing Content](https://help.salesforce.com/s/articleView?id=mktg.mktg_content_personalization_data_sources.htm&release=264.0.0&type=5 "To embed personalized data in your marketing content, add a data source. A data source represents an object or element from your org that contains fields and data. After you select a data source, its fields and attributes are available to use in merge fields, expressions, repeater components, and dynamic content.")