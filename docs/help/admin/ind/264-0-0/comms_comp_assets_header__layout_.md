---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: e3d54b07fa7858bb7717a7c1000e888f7d96d23bdcf9e938b48fa1ae56037543
title: comp-assets-header (layout)
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/comms_comp_assets_header__layout_.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.comms_comp_assets_header__layout_.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 9b8531cf099a5000aa21694481d52d5dac3e2b9455a5cf15f7fe4b0c3074809d
description: The comp-assets-header layout provides the structure for the top of the cards-based Assets and Review Cart Visualforce pages.
products:
  - Communications
  - Media
  - Energy and Utilities
release: "264"
---
# comp-assets-header (layout)

The comp-assets-header layout provides the structure for the top of the cards-based Assets and Review Cart Visualforce pages.

**Template**

comp-assets-header (template)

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
getAccounts
```

**Input map**

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
      <colgroup>
        <col>
        <col>
      </colgroup>
      <thead class="slds-text-title_caps ">
        <tr class="">
          <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d189702e85">
            <p style="margin-bottom:0;">Input Map Variable</p>
          </th>
          <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d189702e91">
            <p style="margin-bottom:0;">Value</p>
          </th>
        </tr>
      </thead>
      <tbody>
        <tr class="">
          <td data-label="Input Map Variable" class="slds-cell-wrap" style="vertical-align:top;" headers="d189702e85 ">
            <p style="margin-bottom:0;">id</p>
          </td>

          <td data-label="Value" class="slds-cell-wrap" style="vertical-align:top;" headers="d189702e91 ">
            <p style="margin-bottom:0;">{{attrs.accountId}}</p>
          </td>

        </tr>
      </tbody>
    </table>

**Result JSON Path**

```
records
```

**REST API Information**

Get Accounts

```
GET /services/apexrest/vlocity_cmt/v2/accounts/{{attrs.accountId}}
```

**Cards**

[comp-assets-header (card)](https://help.salesforce.com/s/articleView?id=ind.comms_comp_assets_header__card_.htm&release=264.0.0&type=5 "The comp-assets-header card, with the comp-assets-header-card template, renders the banner at the top of the cards-based Assets and Review Cart Visualforce pages.")

**Image**

![The header is just a structure and looks blank.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-comms_media_energy_managed-264-0-0-production-enus/faea6f9b-932d-4939-86b1-09e13bd40a74/resources-product/images/assets_compassetsheaderlayout.jpg)