---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 6e6132de748edef5362f5c9f9021d404cd2609131841c49471b378246e147039
title: Create Catalogs and Categories for Vehicle and Asset Lending
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/auto_finance_lending_setup_create_catalogs.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.auto_finance_lending_setup_create_catalogs.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 3d868ff2d55f4926352b18257b388fb9866c43cfeb239ff55a37a531729fbd50
description: Create a product catalog and its related categories to categorize financial products in Automotive Cloud. For example, a banking institution can create a catalog to group all financial products. Users can further classify the suite of products with categories such as home loans, vehicle loans, and personal loans.
products:
  - Automotive
release: "264"
---
# Create Catalogs and Categories for Vehicle and Asset Lending

Create a product catalog and its related categories to categorize financial products in Automotive Cloud. For example, a banking institution can create a catalog to group all financial products. Users can further classify the suite of products with categories such as home loans, vehicle loans, and personal loans.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions.</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d18096e63">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d18096e63 ">To create product catalogs and categories:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d18096e63 ">Product Catalog Management Designer permission set</td>

          </tr>
        </tbody>
      </table>

1. From the App Launcher, select **Product Catalog Management**, and then click **Catalogs**.
2. From the catalog list view page, click **New**.
3. Enter a name and description for the product.
    
    For name, you can enter Financial Products.
4. To make the catalog valid for a specific duration, select a start date and end date.
5. For Catalog Type, select **Sales**.
6. Save your changes.
7. Go to the **Categories** tab of the Catalog record.
8. Click **Create Category**.
9. Enter a name and description.
    
    For name, you can enter Vehicle Financial Products.
10. Enter the sort order of the category in the hierarchy.
    
    The sort order determines the order in which the categories are shown to customers and agents during the application intake process.
11. Select **Show In Menu**.
12. Fill other details as necessary.
13. Save your changes.