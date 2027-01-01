---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 9e5a05f08b6cbce146b07cf0b9a5a816e337d27957df710bc6e8d299a7136e69
title: Create a Key Type (Enhanced Model)
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/cg_task_admin_create_key_types.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.cg_task_admin_create_key_types.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 5b30a58ad1a3fc2281446ab761f7a92e2af3a8e4fc3331906598cee28baf222a
description: A Key type is a combinations of key attributes that are used to search for specific conditions. Most common keys such as customer, customer set, and product can be directly defined in the key definition section of the key type. More flexible keys (out of customer, product, order entity) can be defined in key attributes (Key Definitions section). A key type can contain up to 10 key attributes.
products:
  - Consumer Goods
release: "264"
---
# Create a Key Type (Enhanced Model)

A Key type is a combinations of key attributes that are used to search for specific conditions. Most common keys such as customer, customer set, and product can be directly defined in the key definition section of the key type. More flexible keys (out of customer, product, order entity) can be defined in key attributes (Key Definitions section). A key type can contain up to 10 key attributes.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition">
        <colgroup>
          <col>
        </colgroup>
        <tbody>
          <tr class="">
            <td class="slds-cell-wrap" style="vertical-align:top;">
              <p>Available in: Lightning Experience</p>
              <p style="margin-bottom:0;">Available in: <strong>Enterprise</strong> and
                <strong>Unlimited</strong> Editions that have Consumer Goods Cloud enabled
              </p>
            </td>

          </tr>
        </tbody>
      </table> <table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d36358e63">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d36358e63 ">To create a key type:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d36358e63 ">
              <p>(CGCloud Business Admin</p>
              <p>OR</p>
              <p>CGCloud Retail Business Admin)</p>
              <p style="margin-bottom:0;">AND</p>
              <p style="margin-bottom:0;">&nbsp;Penny Perfect
                Pricing</p>
            </td>

          </tr>
        </tbody>
      </table>

1. From App Launcher, find and select **Key Types**, and then click **New**.
2. Enter a name.
3. Select a sales org.
4. Enter a sort value.
5. Enter a description.
6. Save your changes.

![Example](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-consumer_goods_retail_admin-264-0-0-production-enus/d2d6585b-a6be-4e90-b3bc-25cae53ca5a6/images/icon_example.png)

Example A few key types (combination of keys or key attributes) can be:

- Customer-product combinations (for example, Empower Cola products for NTO Atlanta)
- Running promotions (Back to school programs)
- Customer or product hierarchies (for example, all accounts of NTO Atlanta or all products under the beverages category)
- Customer sets (for example, all priority A customers for NTO Atlanta).
    
    A customer can belong to multiple customer sets. For example, customer A (orderer) belongs to Customer Set 1 and Customer Set 2. For a product,
    
    - If Customer Set 1 has a pricing condition of 10 per unit and Customer Set 2 ‌ has a pricing condition of 8 per unit, then the pricing engine applies the most recent price found, which is 8 per unit in this case.
    - If Customer Set 1 gets a 10% discount and Customer Set 2 gets a 5% discount, the pricing engine applies both discounts, resulting in a total of 15% discount on the product value.