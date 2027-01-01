---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: b75727e4377d538052e3a50fa37de09395d52b19ec462c4a182c88d684bd4a72
title: "Special Case: Promotion Border Correction"
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/tpm_reference_special_case.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.tpm_reference_special_case.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: a398636d12dbf2cf771e24779b3aa3765ce59f656ff44a41c255650692c17c34
description: Understand this special case with promotion border correction activated.
products:
  - Consumer Goods
release: "264"
---
# Special Case: Promotion Border Correction

Understand this special case with promotion border correction activated.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition">
      <colgroup>
        <col>
      </colgroup>
      <tbody>
        <tr class="">
          <td class="slds-cell-wrap" style="vertical-align:top;">
            <p>Available in: Lightning Experience</p>
            <p style="margin-bottom:0;">Available in: <strong>Enterprise</strong> and <strong>Unlimited</strong> Editions where Consumer Goods
              Cloud is enabled</p>
          </td>

        </tr>
      </tbody>
    </table>

In a custom calendar, a five-day week promotion spans from June 24 to June 28 with a zero total share. With promotion border correction activated, the system reads values in two different account plan views.

![Sample data](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-consumer_goods_trade_promo-264-0-0-production-enus/cdc00c39-52d2-421d-af45-0cced1b31e2d/consumer_goods_trade_promo/images/sample_data_for_promotion_border_correction.png)

- Case 1: Account Plan View 1 spans from June 23 to Sept 23. The promotion timeframe is completely within the account plan view timeframe. So, the incremental volume is considered completely, and its value = 100.
- Case 2: Account Plan View 2 spans from June 26 to Sept 26. The account plan view overlaps partially with the promotion timeframe. So, the incremental volume is considered with a share of 0%, and its value = zero.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-consumer_goods_trade_promo-264-0-0-production-enus/cdc00c39-52d2-421d-af45-0cced1b31e2d/images/icon_note.png)

Note This special case is applicable only when the system reads values from the Promotion Measure Result JSON table.