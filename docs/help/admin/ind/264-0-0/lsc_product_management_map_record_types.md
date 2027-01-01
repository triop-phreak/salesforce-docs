---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 81466bf44ad31184d04f80ccf2ab92222cddd0175b4f60c509df702b550737c1
title: Map Product Record Types to Product Specification Types
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/lsc_product_management_map_record_types.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.lsc_product_management_map_record_types.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: b79361c236773595b7273aa852a78a94c7f7cde1484e545edc9593808b597630
description: Create product specification record types to align each product record type with the related product specification type, and in turn with the related workflow in Life Sciences. Life Sciences includes the Sample Product, Promotional Item, and Order Item product specification record types.
products:
  - Life Sciences
release: "264"
---
# Map Product Record Types to Product Specification Types

Create product specification record types to align each product record type with the related product specification type, and in turn with the related workflow in Life Sciences. Life Sciences includes the Sample Product, Promotional Item, and Order Item product specification record types.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong> and <strong>Unlimited</strong> Editions with Life Sciences Cloud, Life Sciences Cloud for Customer Engagement Add-on license, and the Life Sciences Customer Engagement managed package.</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col>
          <col>
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d204070e66">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d204070e66 ">To configure settings in the admin console:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d204070e66 ">Life Sciences Commercial Admin permission set</td>

          </tr>
        </tbody>
      </table>

You can classify products based on their utility. For example, some products are used for promotional purposes or even distributed as samples. To organize product types into categories, map each product record type to a product specification type by using product specification record types.

1. From the App Launcher, find and select **Admin Console**.
2. Select **Product**, and then select **Product Configuration**.
3. Click **New Product Specification Record Type**.
4. Add a product specification record type.
    1. Enter a label.
        
        For example, add Sample Product.
        
        The API name is automatically populated.
    2. Select a product record type.
    3. Select the product specification type that you want to map the product specification record type to.
    4. Confirm that the product specification type is for the Life Sciences Commercial feature area.
    5. Save your changes.

#### See Also

- [Create Product Specification Type and Product Specification Record Type](https://help.salesforce.com/s/articleView?id=ind.product_catalog_create_product_specification_type_and_product_specification_record_type.htm&language=en_US)