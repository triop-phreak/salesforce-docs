---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 6ac100c068bf84846bd35ea12df7f5a7ffc9799f6206decc8e41dfee179b0e91
title: Create Actionable Lists From List Definitions
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/actionable_segmentation_create_lists.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.actionable_segmentation_create_lists.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 19c35479ce9765c40b9f135e604926a26a30f604cc6699611ef92e08d851d94f
description: Create an actionable list by using an actionable list definition. You can specify list filtering criteria when creating a list. Before creating a list, ensure that your Salesforce admin has already created and activated the actionable list definition that you plan to use.
products:
  - Industry Solutions
  - Cross Cloud
release: "264"
---
# Create Actionable Lists From List Definitions

Create an actionable list by using an actionable list definition. You can specify list filtering criteria when creating a list. Before creating a list, ensure that your Salesforce admin has already created and activated the actionable list definition that you plan to use.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Clouds that have Industry Sales Excellence and Query for Datapipelines User licenses</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d11002e60">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d11002e60 ">To create actionable lists:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d11002e60 ">
              <p>Actionable Segmentation</p>
              <p>AND</p>
              <p>Query for Datapipelines User</p>
              <p>AND</p>
              <p style="margin-bottom:0;">View Setup and Configuration permission</p>
            </td>

          </tr>
        </tbody>
      </table>

![Important](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-sales_innovations-264-0-0-production-enus/9beefcf3-6b01-402c-a71c-9fab0b8b3c97/images/icon_important.png)

Important To enable users to create an actionable list, your product license must contain the Query for Datapipelines User license and permission set. This permission retrieves records from the dataset through API calls. However, the permission has a monthly limit of 2,500 API calls.

1. From the App Launcher, find and select **Actionable Lists**, and then click **New**.
2. Enter a name and description for the list.
3. From the Actionable List Definition dropdown menu, select the list definition that you plan to use to create this list.
4. Click **Next**.
5. To customize column preferences, click **Edit Columns**.
6. You can either add filters and filter logic or apply a saved filter template to filter dataset records.
    - To apply a saved filter template, click any of the saved filter templates, and click **Apply**.
    - Add filters and filter logic, click **Apply**. To save these filters and filter logic, click **Save as Template**. Learn how to create filters, filter logic, and save them as a template in [Salesforce Help](https://help.salesforce.com/s/articleView?id=ind.actionable_segmentation_custom_filter_logic.htm&release=264.0.0&type=5 "Create a custom filter logic to filter dataset records efficiently. Custom filter logic helps you to filter a large dataset of records when creating actionable lists. Save the filters and filter logic as a template to reuse.").
7. Select the records that you want to add to your actionable list, and click **Review & Save**.
    
    ![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-sales_innovations-264-0-0-production-enus/9beefcf3-6b01-402c-a71c-9fab0b8b3c97/images/icon_note.png)
    
    Note You can manually select up to 200 records to add to an actionable list. Using the bulk select option, you can select up to 10,000 records at a time to add to an actionable list.
8. Select the default member status on the review selection page.
9. Click **Confirm & Save**.
10. To view the newly created actionable list, from the App Launcher, find and select **Actionable Lists**, and click the newly created list.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-sales_innovations-264-0-0-production-enus/9beefcf3-6b01-402c-a71c-9fab0b8b3c97/images/icon_note.png)

Note You can also use the audience segments generated in Data 360 to create actionable lists. Learn how to create actionable lists using Data 360 Segments in [Salesforce Help](https://help.salesforce.com/s/articleView?id=ind.list_builder_for_data_cloud_segment_create_actionable_list.htm&release=264.0.0&type=5 "Use the List Builder for Data Cloud Segment feature to create an actionable list from a Data Cloud segment.").

- **[Customize Column Preferences for Actionable Lists](https://help.salesforce.com/s/articleView?id=ind.actionable_segmentation_customize_columns.htm&release=264.0.0&type=5)**  
    List creators can customize the column preferences for their actionable lists according to business needs. When creating actionable lists in List Builder, list creators can choose what columns to show and their display order.
- **[Create Custom Filter Logic and Save as a Template](https://help.salesforce.com/s/articleView?id=ind.actionable_segmentation_custom_filter_logic.htm&release=264.0.0&type=5)**  
    Create a custom filter logic to filter dataset records efficiently. Custom filter logic helps you to filter a large dataset of records when creating actionable lists. Save the filters and filter logic as a template to reuse.
- **[Select Dataset Records for Actionable Lists](https://help.salesforce.com/s/articleView?id=ind.actionable_segmentation_bulk_select.htm&release=264.0.0&type=5)**  
    You can manually select up to 200 records to add to an actionable list. Using the bulk select option, you can select up to 10,000 records at a time to add to an actionable list.
- **[Sort Dataset Records in Actionable List Builder](https://help.salesforce.com/s/articleView?id=ind.actionable_segmentation_sort_dataset_records.htm&release=264.0.0&type=5)**  
    The list builder page displays the dataset records associated with the list definition, which is used to create an actionable list. Sort these dataset records for better visualization. It’s easier to filter and select record items from a sorted list.