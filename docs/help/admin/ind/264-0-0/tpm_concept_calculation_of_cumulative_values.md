---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: df2acba825342adba077528d029e3cf06004111c72f9827d24bf11f675edce30
title: Examples of Calculating Cumulative Values
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/tpm_concept_calculation_of_cumulative_values.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.tpm_concept_calculation_of_cumulative_values.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 190ce9b4d760ce327f68c510f4f672c7b6855c6207f6293e75b916f9b5b12829
description: You can configure the Account Plan grid to show the cumulative values of a calculated KPI and by turning on the Total Calculation Cumulative setting in the KPI definition.
products:
  - Consumer Goods
release: "264"
---
# Examples of Calculating Cumulative Values

You can configure the Account Plan grid to show the cumulative values of a calculated KPI and by turning on the Total Calculation Cumulative setting in the KPI definition.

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

![Weekly Values](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-consumer_goods_trade_promo-264-0-0-production-enus/cdc00c39-52d2-421d-af45-0cced1b31e2d/images/icon_example.png)

Weekly Values

If the account plan covers 4 weeks of January, the Promotion Summary sheet has four columns for the weekly values.

If calculating cumulative values is enabled, the value shown for the second week of January is the cumulative value of the first and second weeks. The value for the third week is the cumulative value of the first, second, and third weeks.

![Monthly and Quarterly Values](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-consumer_goods_trade_promo-264-0-0-production-enus/cdc00c39-52d2-421d-af45-0cced1b31e2d/images/icon_example.png)

Monthly and Quarterly Values

If the account plan covers the first 3 months of the year (January through March), the Account Plan grid contains either of these columns, depending on the selected time block setting.:

- Three columns for monthly values (Jan 17, Feb 17, and Mar 17)
- One column for the quarterly values (Q1)

If calculating cumulative values is enabled, the value shown for February is the cumulative value of January and February. The Q1 value is the cumulative value for all 3 months.

The Total column shows the value for the entire plan period: the Q1 values.