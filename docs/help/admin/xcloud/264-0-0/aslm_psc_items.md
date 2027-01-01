---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 441f5a70246c7fddc71c1e7875d2d5fb7f9bb3444e25f398dfab98f5f7bf410a
title: Manage Items in Product Service Campaigns
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/xcloud/264-0-0/aslm_psc_items.md
canonical_url: https://help.salesforce.com/s/articleView?id=xcloud.aslm_psc_items.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: d1bf2e6f6e02ef5b0c3a7cb4ad2496c47396ac38b06acb1f1e81b4d4da64b023
description: Service managers can efficiently add the assets that they must recall, repair, modify, or upgrade, to a product service campaign. Easily curate and segment lists of assets to be included in a product service campaign by creating actionable lists with the assets. You can add items to a product service campaign by creating an actionable list with the impacted assets, by associating a campaign to an existing list, or by manually creating product service campaign item records.
products:
  - Industry Solutions
  - Cross Cloud
release: "264"
---
# Manage Items in Product Service Campaigns

Service managers can efficiently add the assets that they must recall, repair, modify, or upgrade, to a product service campaign. Easily curate and segment lists of assets to be included in a product service campaign by creating actionable lists with the assets. You can add items to a product service campaign by creating an actionable list with the impacted assets, by associating a campaign to an existing list, or by manually creating product service campaign item records.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Automotive Cloud, Communications Cloud, Consumer Goods, Energy and Utilities Cloud, Manufacturing Cloud, Service Cloud, and Media Cloud. <a href="https://help.salesforce.com/s/articleView?id=xcloud.aslm_editions.htm&amp;release=264.0.0&amp;type=5" title="Review the supported products and editions for Asset Service Lifecycle Management features.">View edition availability</a>.</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d23828e70">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d23828e70 ">Create actionable lists</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d23828e70 ">
              <p>Actionable Segmentation permission set</p>
              <p>AND</p>
              <p style="margin-bottom:0;">Query for Data Pipelines permission set</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d23828e70 ">Add items of an actionable list to a product service campaign</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d23828e70 ">
              <p>Product Service Campaign permission set</p>
              <p>AND</p>
              <p>Actionable Segmentation permission set</p>
              <p>AND</p>
              <p style="margin-bottom:0;">Query for Data Pipelines permission set</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d23828e70 ">Create product service campaign item records</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d23828e70 ">Product Service Campaign permission set</td>

          </tr>
        </tbody>
      </table>

Instead of manually adding each impacted asset to a product service campaign, create actionable lists and specify sophisticated filter criteria, or use Data Cloud segments to group assets that you want to include. You can create an actionable list from two sources.

- Data Cloud Segment: Use a Data Cloud segment from a data space that you have access to. A segment contains the items that are added to actionable lists.
- Actionable List Definition: Use an actionable list definition created by your Salesforce admin to create an actionable list. The actionable list determines how the data from various objects is transformed for actionable lists.

A product service campaign item record represents each asset that’s included in a product service campaign. An actionable list member record represents each item in an actionable list.

After you create an actionable list, you can add all members in the list to a product service campaign. A product service campaign item record is created for each member in the actionable list. Each product service campaign item record is related to the corresponding actionable list member. After you add the items to the campaign, the members aren’t deleted from the list.

A product service campaign can be associated with only one actionable list, and an actionable list can be related to only one product service campaign. You can’t change the actionable list associated with a product service campaign if the campaign contains items.

## Add Items to a Product Service Campaign By Creating a New Actionable List

Service managers can create an actionable list for a product service campaign, and add impacted assets to the list. Then, they can add the items in the list to the campaign.

1. Open the product service campaign record that you want to add items to.
2. On the product service campaign record, from the action menu, click **New Actionable List**.
3. Select the source of the actionable list.
    
    | Option | Description |
    | --- | --- |
    | Data Cloud Segment | Create a list by using a Data Cloud segment. |
    | Actionable Segmentation | Create a list by using an actionable list definition. |
4. If you select Data Cloud Segment, create an actionable list by using a Data Cloud segment on the Asset object.
    
    Specify fields to show as columns in the list and configure engagement statuses. For detailed steps, see [Create an Actionable List from a Data Cloud Segment](https://help.salesforce.com/s/articleView?id=ind.list_builder_for_data_cloud_segment_create_actionable_list.htm&type=5&language=en_US) .
    
    The actionable list is created and is related to the product service campaign.
5. If you select Actionable Segmentation, create an actionable list from a list definition for the Asset object.
    
    Specify a filter criteria and select assets records to add to the list. For the detailed steps, see [Create Actionable Lists From List Definitions](https://help.salesforce.com/s/articleView?id=ind.actionable_segmentation_create_lists.htm&type=5&language=en_US) .
    
    The actionable list is created and is related to the product service campaign.
6. If necessary, select the columns to display on the actionable list, and sort the columns.
7. To add the items from the actionable list to the campaign, from the action menu, click **Add to Service Campaign**.
    
    ![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-asset_service_lifecycle_mgmt-264-0-0-production-enus/2c09da0e-53bf-40cc-ada9-b8cb768805a2/images/icon_note.png)
    
    Note All the items that aren’t already a part of the campaign are added to the campaign. You can’t add individual items from the list to the campaign.
8. To confirm the addition of items to the campaign, click **Confirm**.
    
    You receive a notification after the items in the actionable list are added to the campaign.

After you receive the notification that the items are added to the product service campaign, to go to the campaign record, click the notification. You can view the items that you added to the campaign in the Product Service Campaign Items related list in the Related tab of the product service campaign record.

After you add items in an actionable list to a product service campaign, if you add more items to your actionable list, you must add the new items to the campaign as well. Click Add to Service Campaign on the actionable list page to add the new items to the campaign.

## Add Items to a Product Service Campaign From an Existing Actionable List

Service managers can associate an existing actionable list with assets to a product service campaign. Then, they can add the items in the list to the campaign.

1. Open the product service campaign record that you want to add items to.
2. From the action menu, click **Edit**.
3. For the Actionable List field, search and select an actionable list that contains the assets that you want to add to the product service campaign.
4. Save your changes.
5. To open the associated actionable list, click the link to the actionable list in the Actionable List field.
6. To add the items from the actionable list to the product service campaign, from the action menu, click **Add to Service Campaign**.
    
    ![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-asset_service_lifecycle_mgmt-264-0-0-production-enus/2c09da0e-53bf-40cc-ada9-b8cb768805a2/images/icon_note.png)
    
    Note All the items that aren’t already a part of the campaign are added to the campaign. You can’t select individual items in the list to add them to the campaign.
7. To confirm the addition of items to the product service campaign, click **Confirm**.
    
    You receive a notification after the items in the actionable list are added to the product service campaign.

After you receive the notification that the items are added to the product service campaign, to go to the product service campaign, click the notification. You can view the items that you added to the product service campaign in the Product Service Campaign Items related list in the Related tab of the product service campaign record.

After you add items in an actionable list to a product service campaign, if you add more items to your actionable list, you must add the new items to the campaign as well. Click Add to Service Campaign on the actionable list page to add the new items to the campaign.

## Create a Product Service Campaign Item

Service managers can create a product service campaign item record for each asset in a product service campaign. If you can’t add items from actionable lists or prefer to add items that aren’t in the actionable list, you can manually create product service campaign records.

1. Open the product service campaign record that you want to create an item for.
2. On the Related tab, in the Product Service Campaign Items related list, click **New**.
3. Select a status for the item.
4. Search and select an asset.
5. Save your changes.