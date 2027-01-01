---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: ca870b6974ad9e5099dcabeb7521c6e8fe887368c4a17050c683bd10a8f7d323
title: Create Store Assortments in Bulk
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/lsc_order_management_store_check_store_assortments_bulk.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.lsc_order_management_store_check_store_assortments_bulk.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 34446053ba25022e06495cdf3ef522430a3402b76e7d2e97530372c3315e8d20
description: Using account segmentation, group accounts (stores) that share the same assortments, and assign assortments to multiple stores at once, instead of assigning them manually one by one.
products:
  - Life Sciences
release: "264"
---
# Create Store Assortments in Bulk

Using account segmentation, group accounts (stores) that share the same assortments, and assign assortments to multiple stores at once, instead of assigning them manually one by one.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong> and <strong>Unlimited</strong> Editions with Life Sciences Cloud, Life Sciences Cloud for Customer Engagement Add-on license, and the Life Sciences Customer Engagement managed package.</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d34551e66">User Permissions
              Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d34551e66 ">To create store assortments in bulk:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d34551e66 ">Life Sciences Commercial Admin</td>

          </tr>
        </tbody>
      </table>

When you create a Life Sciences Account Group Assignment record for each account in an actionable list, you also need to create the store assortment record, which combines the account and the assortment.

1. Create actionable lists of type **Retail Store List** based on the account filtering and grouping conditions. See [Set Up Actionable List Definitions](https://help.salesforce.com/s/articleView?id=sf.actionable_segmentation_setup.htm&type=5&language=en_US).
    
    The actionable list filters the business accounts that represents retail stores.
2. Create Life Sciences Account Group Assignment records to link a specific actionable list with assortment records.
    
    This record links a group of accounts to a group of products.
3. To create store assortments for the stores associated with one actionable list, run the segmentation flow.
    1. From the App Launcher, select **Admin Console**.
    2. Select **Store Check**.
    3. Click **Segmentation Jobs**.
    4. Click **Run Now**.
    5. Select the actionable list for which you want to create store assortments.
    6. Click **Run Now**.
4. To create store assortments for multiple actionable lists, schedule a segmentation flow. See [Create Store Assortments by Scheduling Segmentation Flow](https://help.salesforce.com/s/articleView?id=ind.lsc_order_management_store_check_store_assortments_flows.htm&release=264.0.0&type=5 "Minimize the manual effort of creating store assortment records by scheduling the process using built-in flows.").

- **[Create Store Assortments by Scheduling Segmentation Flow](https://help.salesforce.com/s/articleView?id=ind.lsc_order_management_store_check_store_assortments_flows.htm&release=264.0.0&type=5)**  
    Minimize the manual effort of creating store assortment records by scheduling the process using built-in flows.