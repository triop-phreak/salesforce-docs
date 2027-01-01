---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 6584979c2710a4b1b62ae5ec7456f3d638210437918b36991fd887c3850e5c0b
title: Set Up Product Record Types
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/lsc_product_management_product_record_types.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.lsc_product_management_product_record_types.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 55053c4dc9b31226c07c42b88ab6bf093b1d0014c86b3c9f162219648551e8f8
description: Life Sciences organizations develop a diverse range of products that include sellable and non-sellable products. You can classify both sellable and non-sellable products into markets, brands, products, therapeutic areas, brand indications, and indications. You can also categorize sellable or physical products into order items, promotional items, and samples. To keep track of all types of sellable or physical products, classify and organize them with record types in the Product2 object.
products:
  - Life Sciences
release: "264"
---
# Set Up Product Record Types

Life Sciences organizations develop a diverse range of products that include sellable and non-sellable products. You can classify both sellable and non-sellable products into markets, brands, products, therapeutic areas, brand indications, and indications. You can also categorize sellable or physical products into order items, promotional items, and samples. To keep track of all types of sellable or physical products, classify and organize them with record types in the Product2 object.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong> and <strong>Unlimited</strong> Editions with Life Sciences Cloud, Life Sciences Cloud for Customer Engagement Add-on license, and the Life Sciences Customer Engagement managed package.</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col>
          <col>
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d27932e66">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d27932e66 ">To create a product record type:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d27932e66 ">Life Sciences Commercial Admin permission set</td>

          </tr>
        </tbody>
      </table>

You can create any kind of record type. However, to track product record types in the processes and workflows in Life Sciences, we recommend creating record types that correspond to these product specification types—order items, promotional items, and sample products.

1. From the App Launcher, find and select **Admin Console**.
2. Select **Product**, and then select **Product Configuration**.
3. Click **New Product Record Type**.
4. Add a record type.
    1. Confirm that Master is selected as the existing record type.
    2. Enter a label.
        
        For example, Sample Product.
        
        The API name is automatically populated.
    3. Add a description.
    4. Select **Active**.
    5. Select **Mark Available** for the profiles that you want to enable the record type for, and click **Next**.
    6. Assign page layouts to profiles for records with this record type.
    7. Save your changes.
5. Similarly, add product record types for promotional items and orderable products.

#### See Also

- [Create Record Types](https://help.salesforce.com/s/articleView?id=platform.creating_record_types.htm&type=5&language=en_US)