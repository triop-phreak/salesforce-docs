---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: c81d8e74115311c38fa417d3cac08a2b210d647823d180ab78924ba062d27d12
title: Create Suppliers and Supplier Products
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/mfg_warranties_suppliers_create_suppliers.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.mfg_warranties_suppliers_create_suppliers.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 9e757d64f382abae4fc75c8a726b51f7bcfacfcaea5e94682bd277d57c2737bb
description: Create supplier records to capture important details about the suppliers that you procure product parts and components from. Create supplier products to relate the suppliers with the parts that they’re supplying.
products:
  - Manufacturing
release: "264"
---
# Create Suppliers and Supplier Products

Create supplier records to capture important details about the suppliers that you procure product parts and components from. Create supplier products to relate the suppliers with the parts that they’re supplying.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d40145e63">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d40145e63 ">To create supplier records:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d40145e63 ">Create and Edit access on Supplier</td>

          </tr>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d40145e63 ">To create supplier product records:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d40145e63 ">Create and Edit access on Supplier Product</td>

          </tr>
        </tbody>
      </table>

1. Create a supplier record.
    1. From the App Launcher, find and select **Supplier**.
    2. Click **New**.
    3. Enter a name for the supplier.
    4. Search for and select the account of the supplier.
    5. Enter a description.
    6. Save your changes.
2. Create a supplier product.
    
    1. From the App Launcher, find and select **Supplier Products**.
    2. Click **New**.
    3. Enter a name for the supplier product.
    4. Search for and select the supplier that you procure the product from.
    5. Search for and select the product that you procure from the supplier.
    6. Save your changes.
    
    ![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-manufacturing-264-0-0-production-enus/ad85a6ab-9a3d-4896-a5a7-95e41aa58ef2/images/icon_note.png)
    
    Note You can also add a supplier product to the supplier using the Related List tab on the Supplier record.