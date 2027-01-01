---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: da1fd3a3f050f123072f622ccf6bbaff0a27d2d3b620267fce0b273a2c5eb974
title: Understanding How KPI Values are Calculated from Sub Accounts
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/tpm_concept_include_aggregate_data_from_sub_accounts_for_read_kpis.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.tpm_concept_include_aggregate_data_from_sub_accounts_for_read_kpis.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 5c277ce0e9fa6eac66602bacb4d36ed3d8d06e4cb84dc5fd32bf74c1f4664bfb
description: Read measures, such as volume and cost, can be aggregated from lower levels and used in the P&L as one aggregated KPI. Understand how the system reads and calculates the data for the included sub accounts and shows the aggregated data at the KPI level.
products:
  - Consumer Goods
release: "264"
---
# Understanding How KPI Values are Calculated from Sub Accounts

Read measures, such as volume and cost, can be aggregated from lower levels and used in the P&L as one aggregated KPI. Understand how the system reads and calculates the data for the included sub accounts and shows the aggregated data at the KPI level.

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

For sub account promotions that have KPIs for which Consider Sub Accounts is enabled, the system shows the measures of the sub accounts as an aggregated value at the KPI level.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-consumer_goods_trade_promo-264-0-0-production-enus/cdc00c39-52d2-421d-af45-0cced1b31e2d/images/icon_note.png)

Note KPI values are aggregated only for promotion calculations and the P&L sheet. Calculations based on account plans don’t support values at the sub account level.

The value for the KPI is read from the tables selected in the respective KPI.

KPIs are aggregated for sub account only when:

- Consider Sub Accounts is selected for the KPI.
- Sub Accounts Enabled is selected for the promotion template. If this option isn’t selected, then the system shows the KPIs without any values.

Here’s how data is aggregated from sub accounts for promotions:

- The system determines the included list of sub accounts for a promotion.
- The values for all the included sub accounts are read from the database table selected in the respective KPI.
- The system adds the values and shows the values based on sub accounts and not on the anchor customer.
- The system shows the aggregated values for the KPI in the promotion P&L and relevant promotion calculation grids.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-consumer_goods_trade_promo-264-0-0-production-enus/cdc00c39-52d2-421d-af45-0cced1b31e2d/images/icon_note.png)

Note If sub accounts aren’t selected or there aren’t any sub account for an anchor customer, then there‘s no results for the sub account measures. The KPI results are empty on the P&L sheet.

- **[Example: Calculating KPI Values from Sub Accounts](https://help.salesforce.com/s/articleView?id=ind.tpm_concept_25_1_example.htm&release=264.0.0&type=5)**  
    This example explains how data is aggregated from sub accounts.