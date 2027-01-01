---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 4c369b3b9439f3736e1932a16c22c4d4a5218ecb6b2d88ba5f864aa811f0c2b9
title: Create a Key Attribute (Enhanced Model)
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/cg_task_admin_create_key_atrributes.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.cg_task_admin_create_key_atrributes.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 4341362339cbf6bfb17a3fb06fa491affd43406f2536f9b6b983686060259a9f
description: A key attribute defines a specific object field that the pricing engine uses as part of a condition record search key. Key attributes are the building blocks of key types. A key type combines multiple key attributes to define the exact combination of fields the engine uses to look up a condition record.
products:
  - Consumer Goods
release: "264"
---
# Create a Key Attribute (Enhanced Model)

A key attribute defines a specific object field that the pricing engine uses as part of a condition record search key. Key attributes are the building blocks of key types. A key type combines multiple key attributes to define the exact combination of fields the engine uses to look up a condition record.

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
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d45316e63">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d45316e63 ">To create key attributes:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d45316e63 ">
              <p>(CGCloud Business Admin</p>
              <p>OR</p>
              <p>CGCloud Retail Business Admin)</p>
              <p style="margin-bottom:0;">AND</p>
              <p style="margin-bottom:0;">Penny Perfect
                Pricing</p>
            </td>

          </tr>
        </tbody>
      </table>

Set up key attributes before creating key types.

The object you select determines which Salesforce fields are available as the attribute name in the next step:

- Customer—Use for attributes that vary by account, such as customer tax code, customer group, or pricing-relevant customer classification.
- Product—Use for attributes that vary by product, such as product tax classification, product category, or brand.
- Order—Use for attributes from the current order header, such as order type, delivery date, or region code.
- Auxiliary—Use for fields that don't belong to the standard Customer, Product, or Order objects. Useful for custom pricing context fields added via Add Custom Attributes to the Penny Perfect Pricing Context.

The attribute name is the specific Salesforce field that the pricing engine reads when evaluating a condition record lookup. For example, if you select **Customer** as the object and select **Tax Code** as the attribute name, the engine uses the tax code on the customer record to find the matching condition.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-consumer_goods_retail_admin-264-0-0-production-enus/d2d6585b-a6be-4e90-b3bc-25cae53ca5a6/images/icon_note.png)

Note Long text fields aren't supported as key attributes. Use fields with discrete values such as picklists, IDs, or short text.

Key Attribute Examples   
| Key Attribute | Object | Purpose |
| --- | --- | --- |
| Customer ID | Customer | Identifies the account placing the order |
| Product ID | Product | Identifies the product SKU |
| Customer Tax Code | Customer | The customer's tax jurisdiction classification |
| Product Tax Classification | Product | The product's tax category |
| Region Code | Order | The geographic region of the order |
| Distribution Channel | Auxiliary | The channel through which the product is sold |

1. From App Launcher, find and select **Key Attributes**, and then click **New**.
2. Enter a name.
3. Select a sales org.
4. Select an object to map the key attribute with:
    
    - Customer: Maps with customer fields.
    - Product: Maps with product fields.
    - Order: Maps with current order fields.
    - Auxiliary: Maps with fields other than customer, product, or current order.
5. Select an attribute name.
6. Enter a description.
7. Save your changes.

- **[Create a Custom Key Attribute (Enhanced Model)](https://help.salesforce.com/s/articleView?id=ind.cg_task_admin_create_custom_key_atrributes.htm&release=264.0.0&type=5)**  
    Salesforce provides a few standard out-of-the-box key attributes such as customer, product, order, or customer sets. You can define key attributes that aren’t a part of the standard set of attributes by using custom key attributes. With custom key attributes, you can define a special or specific search key.