---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: f9e8d3dc4a7af05836cdd7cea997b623d0298fe2c8e8893656a357563d2a7de6
title: Create Product Specifications in Revenue Cloud
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/insurance_admin_set_up_create_product_specifications.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.insurance_admin_set_up_create_product_specifications.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 7007e9fffb670703f4e3b4d780e9b25b75afa1aabad5dc90aeb9e460b773b417
description: With Product Catalog Management, you can define a specification type for the products that are unique to your industry. A product specification type is associated with a product specification record type.
products:
  - Insurance
release: "264"
---
# Create Product Specifications in Revenue Cloud

With Product Catalog Management, you can define a specification type for the products that are unique to your industry. A product specification type is associated with a product specification record type.

## Create Record Types

Create Insured Party, Insured Item, Coverage, and Product record types on the Product2 object.

1. From Setup, in the Quick Find box, find and select **Object Manager**.
2. In Object Manager, select **Product**.
3. In the side panel, select **Record Types**.
4. Create a new product record type.
    1. Click **New**.
    2. In Existing Record Type, select **Master**.
    3. In Record Type Label, enter the name of the record type. For example, Insured Party and Insured Item.
        
        ![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-insurance-264-0-0-production-enus/7b52d3e4-d96f-4dce-814d-f6685ffac77d/images/icon_note.png)
        
        Note
        
        If you have both Digital Insurance and Insurance (Managed Package) installed on your org, don't use Product as the Record Type Label.
    4. Set the record type as active to make it available to all profiles, and click **Next**.
    5. Assign Product Layout to all profiles, and then save your changes.

## Create Product Specification Type

Create InsuredParty, InsuredItem, Product, and Coverage product specification types.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions of Revenue Cloud</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
            <colgroup>
              <col style="width:50%">
              <col style="width:50%">
            </colgroup>
            <thead class="slds-text-title_caps ">
              <tr class="">
                <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d43179e206">User Permissions Needed</th>
              </tr>
            </thead>
            <tbody>
              <tr class="">
                <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d43179e206 ">To create product specification type:</td>

                <td class="slds-cell-wrap" style="vertical-align:top;" headers="d43179e206 ">Manage Product Catalog</td>

              </tr>
            </tbody>
          </table>

![Important](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-insurance-264-0-0-production-enus/7b52d3e4-d96f-4dce-814d-f6685ffac77d/images/icon_important.png)

Important Only Salesforce Admins can set up specification types.

1. From Setup, in the Quick Find box, find and select **Product Specification Type**.
2. Create a new product specification type.
    1. Click **New Product Specification Type**.
    2. In Name, enter the name of the product specification type. For example, InsuredParty and InsuredItem.
    3. Save your changes.

## Create Product Specification Record Type

Create InsuredParty, InsuredItem, Product, and Coverage product specification record types.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions of Revenue Cloud</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
            <colgroup>
              <col style="width:50%">
              <col style="width:50%">
            </colgroup>
            <thead class="slds-text-title_caps ">
              <tr class="">
                <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d43179e339">User Permissions Needed</th>
              </tr>
            </thead>
            <tbody>
              <tr class="">
                <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d43179e339 ">To create product specification record type:</td>

                <td class="slds-cell-wrap" style="vertical-align:top;" headers="d43179e339 ">Manage Product Catalog</td>

              </tr>
            </tbody>
          </table>

1. From Setup, in the Quick Find box, find and select **Product Specification Record Type**.
2. Create a new product specification record type.
    1. Click **New Product Specification Record Type**.
    2. In Label, enter the name of the product specification record type. For example, InsuredParty and InsuredItem.
    3. Select the corresponding record type and product specification type.
    4. Set IsCommercial Flag to True.
    5. Save your changes.