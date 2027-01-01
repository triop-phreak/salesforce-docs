---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: e4cbdafdd4db519d953fd326e53f2860159693d15e44385f660973859956e553
title: Set Up Content Marketplaces
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/mktg/264-0-0/mc_dm_setup_content_marketplaces.md
canonical_url: https://help.salesforce.com/s/articleView?id=mktg.mc_dm_setup_content_marketplaces.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 8a91ebe082b1233006344cf5e923aa4f9c69402bb676c3a9ef4a50b93c27c68f
description: Content Marketplaces provide structure and guidance to help business users quickly and visually navigate the assets available for them to use. Create multiple marketplaces to showcase collections of assets grouped how your users think, such as Recommended, High ROI, and more. List views of Campaign or Quick Send message records power marketplaces, so setup and management is a breeze.
products:
  - Marketing
  - Cross Cloud
release: "264"
---
# Set Up Content Marketplaces

Content Marketplaces provide structure and guidance to help business users quickly and visually navigate the assets available for them to use. Create multiple marketplaces to showcase collections of assets grouped how your users think, such as Recommended, High ROI, and more. List views of Campaign or Quick Send message records power marketplaces, so setup and management is a breeze.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d19147e38">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d19147e38 ">To create and save Lightning pages in the Lightning App Builder:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d19147e38 ">Customize Application</td>

          </tr>
        </tbody>
      </table>

Considerations:

- Each marketplace visualizes a single list view, sorted by created date oldest to newest. Quick Send messages and campaigns are separate components, but they can be displayed together using standard lightning layouts, such as Tabs.
- Because list views power marketplaces, users can see only the records for which they have permissions to access.
- Each tile card shows the image associated with the Campaign or Quick Send (optional), Title, and Description. The image is based on fields selected by the admin user.
- Each marketplace optionally displays up to 9 card tiles at a time. Users can page through to see more.
- Marketplaces can show an image. Images are added to individual Campaigns or Quick Send messages using the MCDM Image Upload component.
- You can’t select the campaignId as the Name field when you create the marketplace.

To create a content marketplace:

1. Create a Campaign or Quick Send list view.
2. When the list view is ready, add it to a Content Marketplace.
    1. In Lightning App Builder, find the page you want to add the marketplace to, and click **Edit**. For example, modify the Home page.
    2. Drag the marketplace onto the page.
    3. To configure the marketplace, choose the list view you want from the List View Name field.
    4. Choose the fields to display in the Title and Body or use the default values, and optionally choose to display an image.
    5. Optionally define component visibility.
    6. Click **Save**. The marketplace is now available for your business users who can access those assets.

![Example](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-mktg-mc_cross-cloud_products-264-0-0-production-enus/8852ecc0-e5f9-4fee-a250-7927a854163e/images/icon_example.png)

Example Create a custom home page for your users. Drag and drop the standard Tabs component onto the page, and create the tabs you want. For example, create a tab called New that uses a list view that displays Quick Send messages created in the past month by adding a filter where Created Date equals Last 30 Days.

- **[Set Up Images for Content Marketplaces](https://help.salesforce.com/s/articleView?id=mktg.mc_dm_setup_content_marketplace_images.htm&release=264.0.0&type=5)**  
    Add images to content marketplace tiles to help business users visually identify assets. An image can be added to individual campaign or quick send message records. If no image is added, marketplaces with images enabled display a default image. To allow users to add images for content marketplaces, follow these instructions.

#### See Also

- [Relative Date Filter Reference](https://help.salesforce.com/s/articleView?id=analytics.filter_dates_relative.htm&language=en_US)