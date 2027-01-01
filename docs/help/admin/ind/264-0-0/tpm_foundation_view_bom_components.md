---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: bb017c24381ae98478b9284132a69db8c3ede413cc00cea6d14679382bce7661
title: View Component Contributions with Debug Mode
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/tpm_foundation_view_bom_components.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.tpm_foundation_view_bom_components.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 83d781e6a1ca74cad245063929331a59e7afa86a5f2d7f381b743eab4cd63f3c
description: When you view a promotion or a customer business plan (CBP), you can identify and analyze aggregated component values. Identify an Aggregation KPI with the info icon that appears next to any KPI that aggregates BOM component values.
products:
  - Consumer Goods
release: "264"
---
# View Component Contributions with Debug Mode

When you view a promotion or a customer business plan (CBP), you can identify and analyze aggregated component values. Identify an Aggregation KPI with the info icon that appears next to any KPI that aggregates BOM component values.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col style="width:100%"></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Enterprise, Unlimited, Einstein 1, and Agentforce 1 editions with Consumer Goods Cloud Trade Promotion Management</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d8382e63">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d8382e63 ">To view component contributions in debug mode:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d8382e63 ">CGCloud Business Admin</td>

          </tr>
        </tbody>
      </table>

To see which BOM components contribute to a standard product's value, use debug mode.

1. Open a promotion or a CBP with BOM Component Aggregation KPIs.
2. Add &cgcloud\_\_debug=true to the URL in your browser's address bar and press **Enter**.
3. To see a list of the BOM headers and the promotions that the values were aggregated from, hover over an aggregated KPI's underlined value.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-consumer_goods_trade_promo-264-0-0-production-enus/cdc00c39-52d2-421d-af45-0cced1b31e2d/images/icon_note.png)

Note Debug mode shows up to 15 BOM component source rows. To see more rows, scroll.