---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 1efc99bde9a2ef42f5c51f52fe7b8e08e22d27b4574337c074d30fdce2e9df1d
title: cpq-base-header-pricelist (layout)
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/comms_cpq_base_header_pricelist__layout_.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.comms_cpq_base_header_pricelist__layout_.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 04774eebe44902e1ae810119c6e344234e12f7b2b7b23e60911a29b8a9ae06a5
description: The cpq-base-header-pricelist layout renders the picklist that displays the price lists in the upper left corner of Industries Cart.
products:
  - Communications
  - Media
  - Energy and Utilities
release: "264"
---
# cpq-base-header-pricelist (layout)

The cpq-base-header-pricelist layout renders the picklist that displays the price lists in the upper left corner of Industries Cart.

**Template**

[cpq-base-header-pricelist (template)](https://help.salesforce.com/s/articleView?id=ind.comms_cpq_base_header_pricelist__template_.htm&release=264.0.0&type=5 "The cpq-base-header-pricelist template calls changePricelist to assign the price list the agent selects.")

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
getPriceLists
```

**Input map**

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
      <colgroup>
        <col>
        <col>
      </colgroup>
      <thead class="slds-text-title_caps ">
        <tr class="">
          <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d378506e95">
            <p style="margin-bottom:0;">Input Map Variable</p>
          </th>
          <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d378506e101">
            <p style="margin-bottom:0;">Value</p>
          </th>
        </tr>
      </thead>
      <tbody>
        <tr class="">
          <td data-label="Input Map Variable" class="slds-cell-wrap" style="vertical-align:top;" headers="d378506e95 ">
            <p style="margin-bottom:0;">cartId</p>
          </td>

          <td data-label="Value" class="slds-cell-wrap" style="vertical-align:top;" headers="d378506e101 ">
            <p style="margin-bottom:0;">{{params.id}}</p>
          </td>

        </tr>
      </tbody>
    </table>

**Result JSON Path**

```
records
```

**REST API Information**

Get Price Lists for Cart

```
GET /services/apexrest/vlocity_cmt/v2/cpq/carts/{{params.id}}/pricelists
```

**Cards**

None

**Image**

![The price list picklist is set to YS2 Price List.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-comms_media_energy_managed-264-0-0-production-enus/faea6f9b-932d-4939-86b1-09e13bd40a74/resources-product/images/salesforce_cart_pricelistdropdown.jpg)