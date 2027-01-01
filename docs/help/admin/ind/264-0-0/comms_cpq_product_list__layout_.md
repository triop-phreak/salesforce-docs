---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 2b1b375e508bda7a6b021bf852c6b58849a6bd4d77fa2d114c442bf88dfb4978
title: cpq-product-list (layout)
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/comms_cpq_product_list__layout_.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.comms_cpq_product_list__layout_.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: e0c6ea22ef6734c2a78303ab27d58607deb6e65bab7f7563a6638c0a919ac7ab
description: The cpq-product-list layout renders the product list in the cart.
products:
  - Communications
  - Media
  - Energy and Utilities
release: "264"
---
# cpq-product-list (layout)

The cpq-product-list layout renders the product list in the cart.

In ​Salesforce Industries Communications, Media, and Energy Summer '18, cpq-product-list has been changed—localeCode is passed as a parameter to the data source for multi-language support.

**Template**

cpq-product-list (layout)

**Layout Session Variables**

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
      <colgroup>
        <col>
        <col>
      </colgroup>
      <thead class="slds-text-title_caps ">
        <tr class="">
          <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d142673e50">
            <p style="margin-bottom:0;">Name</p>
          </th>
          <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d142673e56">
            <p style="margin-bottom:0;">Value</p>
          </th>
        </tr>
      </thead>
      <tbody>
        <tr class="">
          <td data-label="Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d142673e50 ">
            <p style="margin-bottom:0;">totalSize</p>
          </td>

          <td data-label="Value" class="slds-cell-wrap" style="vertical-align:top;" headers="d142673e56 ">
            <p style="margin-bottom:0;">payload.totalSize</p>
          </td>

        </tr>
        <tr class="">
          <td data-label="Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d142673e50 ">
            <p style="margin-bottom:0;">nextProducts</p>
          </td>

          <td data-label="Value" class="slds-cell-wrap" style="vertical-align:top;" headers="d142673e56 ">
            <p style="margin-bottom:0;">payload.actions.nextproducts</p>
          </td>

        </tr>
      </tbody>
    </table>

**Data Source**

Dual

**Remote Class**

```
CpqAppHandler
```

**Remote Method**

```
getCartsProducts
```

**Input Map**

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
      <colgroup>
        <col>
        <col>
      </colgroup>
      <thead class="slds-text-title_caps ">
        <tr class="">
          <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d142673e144">
            <p style="margin-bottom:0;">Input Map Variable</p>
          </th>
          <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d142673e150">
            <p style="margin-bottom:0;">Value</p>
          </th>
        </tr>
      </thead>
      <tbody>
        <tr class="">
          <td data-label="Input Map Variable" class="slds-cell-wrap" style="vertical-align:top;" headers="d142673e144 ">
            <p style="margin-bottom:0;">cartId</p>
          </td>

          <td data-label="Value" class="slds-cell-wrap" style="vertical-align:top;" headers="d142673e150 ">
            <p style="margin-bottom:0;">{{params.id}}</p>
          </td>

        </tr>
        <tr class="">
          <td data-label="Input Map Variable" class="slds-cell-wrap" style="vertical-align:top;" headers="d142673e144 ">
            <p style="margin-bottom:0;">fields</p>
          </td>

          <td data-label="Value" class="slds-cell-wrap" style="vertical-align:top;" headers="d142673e150 ">
            <p style="margin-bottom:0;">IsActive,Id,Name,UnitPrice,ProductCode,vlocity_cmt__RecurringPrice__c</p>
          </td>

        </tr>
        <tr class="">
          <td data-label="Input Map Variable" class="slds-cell-wrap" style="vertical-align:top;" headers="d142673e144 ">
            <p style="margin-bottom:0;">pagesize</p>
          </td>

          <td data-label="Value" class="slds-cell-wrap" style="vertical-align:top;" headers="d142673e150 ">
            <p style="margin-bottom:0;">10</p>
          </td>

        </tr>
        <tr class="">
          <td data-label="Input Map Variable" class="slds-cell-wrap" style="vertical-align:top;" headers="d142673e144 ">
            <p style="margin-bottom:0;">localeCode</p>
          </td>

          <td data-label="Value" class="slds-cell-wrap" style="vertical-align:top;" headers="d142673e150 ">
            <p style="margin-bottom:0;">{{attrs.cpqUserLocale}}</p>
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
GET /vlocity_cmt/v2/cpq/carts/{{params.id}}/products?hierarchy=2&pagesize=10&fields=IsActive,Id,Name,UnitPrice,ProductCode,vlocity_cmt__RecurringPrice__c
```

**Cards**

[cpq-product-item (card)](https://help.salesforce.com/s/articleView?id=ind.comms_cpq_product_item__card_.htm&release=264.0.0&type=5 "The cpq-product-item card displays each product in the product list the cart.")

**Image**

![The Products tab with three Disqualified products listed.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-comms_media_energy_managed-264-0-0-production-enus/faea6f9b-932d-4939-86b1-09e13bd40a74/resources-product/images/salesforce_cpqcart_productlist.jpg)