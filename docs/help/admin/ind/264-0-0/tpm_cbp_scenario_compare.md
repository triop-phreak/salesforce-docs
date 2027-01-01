---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 465496da9cd4ac0d04666062d9261c8d1678a327dfa696895cf051e32d822735
title: Compare Scenarios
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/tpm_cbp_scenario_compare.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.tpm_cbp_scenario_compare.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 2b06070bf16b18315adbb0a2e92b2ebf39900c1e2f859726a201b6b4e78ad07c
description: Compare KPIs from each scenario to determine which one is suitable. To compare scenarios, you create an RTR configuration.
products:
  - Consumer Goods
release: "264"
---
# Compare Scenarios

Compare KPIs from each scenario to determine which one is suitable. To compare scenarios, you create an RTR configuration.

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

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-consumer_goods_trade_promo-264-0-0-production-enus/cdc00c39-52d2-421d-af45-0cced1b31e2d/images/icon_note.png)

Note

When Writeback is selected for calculated KPIs in a Customer Business Plan Scenario Comparison, the system retrieves saved values rather than recalculating the KPI for each scenario. To ensure dynamic recalculation for each scenario, deselect Writeback, set the Reporting Type to Calculated, and add a valid Reporting Formula for the calculated KPIs. Include these KPIs in your scenario comparison KPI sets.

For writeback functionality in other reports, create a read KPI that references the writeback table and include it in your scenario comparison KPI set.

1. From the App Launcher, find and select **RTR Report Configurations**.
2. Click **New**.
3. Enter the name of the configuration.
4. For Usage, select **Scenario Comparison Metadata**.
5. Select the account plan KPI set that is used to calculate the customer business plan (CBP).
6. Select the Sales org.
7. Save your changes.
8. Enter a JSON configuration and include the list of KPIs and their labels in the configuration. You can include up to 25 KPIs.
9. Click **Save**.
10. From the App Launcher, find and select **Customer Business Plan**.
11. Select the CBP.
12. On the left, under Manage Scenarios, select **Scenario Comparison**.
    
    You can see and compare the KPIs for all scenarios in the CBP.

![Example of a JSON
Configuration](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-consumer_goods_trade_promo-264-0-0-production-enus/cdc00c39-52d2-421d-af45-0cced1b31e2d/images/icon_example.png)

Example of a JSON Configuration

```
{
  "measures": [
    {
      "name": "APS_DOC_A_INCR_VOLUME",
      "label": "Incremental Volume"
    },
    {
      "name": "APS_DOC_A_PLAN_COST",
      "label": "Planned Costs"
    },
    {
      "name": "APS_DOC_A_ACTUAL_COST",
      "label": "Actual Costs"
    }
  ]
}
```