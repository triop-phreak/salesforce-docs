---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: c0cbfd695045d8f330c6190e11ba440d747c420954b7bcb07725acaa9355d64d
title: Configure Products and Product Types
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/lsc_product_management_configure_products_product_types.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.lsc_product_management_configure_products_product_types.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 64d50135415a081826e23d1d3255e9f0c5da05a209ee9fd496980bd1495da2bd
description: Help users to use the Product Hierarchy and the Product Territory Alignment settings by defining products and product types.
products:
  - Life Sciences
release: "264"
---
# Configure Products and Product Types

Help users to use the Product Hierarchy and the Product Territory Alignment settings by defining products and product types.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong> and <strong>Unlimited</strong> Editions with Life Sciences Cloud, Life Sciences Cloud for Customer Engagement Add-on license, and the Life Sciences Customer Engagement managed package.</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col>
          <col>
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d215007e66">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d215007e66 ">To create products and product types:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d215007e66 ">Life Sciences Commercial Admin permission set</td>

          </tr>
        </tbody>
      </table>

As a prerequisite, set the distribution quantity for Sample Management. Add the Default Distribution Quantity field to the Life Science Marketable Product's page layout, and make sure that field-level security is enabled for your user.

1. From the App Launcher, find and select **Product**, and then click **New**.
2. Select a record type.
    
    For example, select **Order Item**.
3. Click **Next**.
4. Enter a name for the product, and select the product currency.
5. Select **Active**.
6. Save your changes.
7. From the App Launcher, find and select **Life Science Marketable Product**, and then click **New**.
8. Enter a name, and select a type for the product you’re creating.
9. Select **Active**.
10. If the product is of type Product, select a Product2 record in the Product field.
11. If the product is a child product, select the parent record.
    
    The Parent Product field indicates the hierarchy of the record.
12. Save your changes.