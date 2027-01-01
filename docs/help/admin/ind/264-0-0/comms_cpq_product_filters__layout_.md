---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: a32bb4fe5783d7d0a5954d5cb2257d2d0d2a6ae08612e8b4a1d38169677ed791
title: cpq-product-filters (layout)
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/comms_cpq_product_filters__layout_.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.comms_cpq_product_filters__layout_.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 303d7d65b761f45453c70693beec48dca569307d95944c8d3065c2d8a3283de1
description: The cpq-product-filters layout renders the filterable attributes list panel, including the Reset and Apply buttons.
products:
  - Communications
  - Media
  - Energy and Utilities
release: "264"
---
# cpq-product-filters (layout)

The cpq-product-filters layout renders the filterable attributes list panel, including the **Reset** and **Apply** buttons.

**Template**

[cpq-product-filters (template)](https://help.salesforce.com/s/articleView?id=ind.comms_cpq_product_filters__template_.htm&release=264.0.0&type=5 "The cpq-product-filters template provides the structure for the filterable attributes list panel, including the Reset and Apply buttons.")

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
getCartsAttributes
```

**Input Map**

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
      <colgroup>
        <col>
        <col>
      </colgroup>
      <thead class="slds-text-title_caps ">
        <tr class="">
          <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d275357e104">
            <p style="margin-bottom:0;">Input Map Variable</p>
          </th>
          <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d275357e110">
            <p style="margin-bottom:0;">Value</p>
          </th>
        </tr>
      </thead>
      <tbody>
        <tr class="">
          <td data-label="Input Map Variable" class="slds-cell-wrap" style="vertical-align:top;" headers="d275357e104 ">
            <p style="margin-bottom:0;">cartId</p>
          </td>

          <td data-label="Value" class="slds-cell-wrap" style="vertical-align:top;" headers="d275357e110 ">
            <p style="margin-bottom:0;">{{params.id}}</p>
          </td>

        </tr>
      </tbody>
    </table>

**Result JSON Path**

```
records[0].attributeCategories.records
```

**REST API Information**

Get Filterable Attributes

For more information, see Get Filterable Attributes.

```
GET /services/apexrest/vlocity_cmt/v2/cpq/carts/{{params.id}}/attributes
```

**Cards**

Empty

**Image**

![National Plan, Local Plan, and Internet Data attributes.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-comms_media_energy_managed-264-0-0-production-enus/faea6f9b-932d-4939-86b1-09e13bd40a74/resources-product/images/salesforce_cpqcart_filters.jpg)