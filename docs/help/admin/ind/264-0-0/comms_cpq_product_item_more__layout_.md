---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 34999554862408413f54b248fcae09ec142392dc0d17104d2bda76e8d42e0a09
title: cpq-product-item-more (layout)
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/comms_cpq_product_item_more__layout_.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.comms_cpq_product_item_more__layout_.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 478a4523b7d9b1668b5d1ce0d630dc29f4599138717690bdc5d4acb62db30589
description: The cpq-product-item-more layout renders the Product Details dialog box.
products:
  - Communications
  - Media
  - Energy and Utilities
release: "264"
---
# cpq-product-item-more (layout)

The cpq-product-item-more layout renders the **Product Details** dialog box.

**Template**

[cpq-product-item-more (template)](https://help.salesforce.com/s/articleView?id=ind.comms_cpq_product_item_more__template_.htm&release=264.0.0&type=5 "The cpq-product-item-more template provides the base structure for the Product Details dialog box.")

**Layout Session Variables**

None

**Data Source**

Dual

**Remote Class**

```
CpqAppHandler
```

**Remote Method**

```
getCartsProductsById
```

**Input Map**

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
      <colgroup>
        <col>
        <col>
      </colgroup>
      <thead class="slds-text-title_caps ">
        <tr class="">
          <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d393767e98">
            <p style="margin-bottom:0;">Input Map Variable</p>
          </th>
          <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d393767e104">
            <p style="margin-bottom:0;">Value</p>
          </th>
        </tr>
      </thead>
      <tbody>
        <tr class="">
          <td data-label="Input Map Variable" class="slds-cell-wrap" style="vertical-align:top;" headers="d393767e98 ">
            <p style="margin-bottom:0;">cartId</p>
          </td>

          <td data-label="Value" class="slds-cell-wrap" style="vertical-align:top;" headers="d393767e104 ">
            <p style="margin-bottom:0;">{{params.id}}</p>
          </td>

        </tr>
        <tr class="">
          <td data-label="Input Map Variable" class="slds-cell-wrap" style="vertical-align:top;" headers="d393767e98 ">
            <p style="margin-bottom:0;">id</p>
          </td>

          <td data-label="Value" class="slds-cell-wrap" style="vertical-align:top;" headers="d393767e104 ">
            <p style="margin-bottom:0;">{{parent.Id.value}}</p>
          </td>

        </tr>
        <tr class="">
          <td data-label="Input Map Variable" class="slds-cell-wrap" style="vertical-align:top;" headers="d393767e98 ">
            <p style="margin-bottom:0;">includeAttachment</p>
          </td>

          <td data-label="Value" class="slds-cell-wrap" style="vertical-align:top;" headers="d393767e104 ">
            <p style="margin-bottom:0;">true</p>
          </td>

        </tr>
      </tbody>
    </table>

**Result JSON Path**

```
records
```

**REST API Information**

Get Products

```
GET /vlocity_cmt/v2/cpq/carts/{{params.id}}/products?id={{parent.Id.value}}&includeAttachment=true
```

**Cards**

[cpq-product-details (card)](https://help.salesforce.com/s/articleView?id=ind.comms_cpq_product_details__card_.htm&release=264.0.0&type=5 "The cpq-product-details card displays the details for one product in the Product Details dialog box.")

**Image**

![The Product ID, Product Code, Unit Price, and Active fields under Details.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-comms_media_energy_managed-264-0-0-production-enus/faea6f9b-932d-4939-86b1-09e13bd40a74/resources-product/images/salesforce_cpqcart_productdetailsdialog.jpg)