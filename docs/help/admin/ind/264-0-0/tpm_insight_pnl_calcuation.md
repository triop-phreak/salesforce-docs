---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: d683aaeb60910d763cdb16bc3e1907951da7f844159492e8a2f3ff0351678101
title: Gain Insight into P&L Calculations with Calculation Insights
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/tpm_insight_pnl_calcuation.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.tpm_insight_pnl_calcuation.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 623ea2020b7f210a9bde82cdf44c7a7a2416c5ef3c84bcd0cc734fba684fe5c4
description: Get full visibility into profit and loss (P&L) calculations across Trade Promotion Management (TPM). You can now view detailed calculation breakdowns for promotion, Customer Business Plan (CBP), account plan, claim, and rate-based funding (RBF) P&Ls.
products:
  - Consumer Goods
release: "264"
---
# Gain Insight into P&L Calculations with Calculation Insights

Get full visibility into profit and loss (P&L) calculations across Trade Promotion Management (TPM). You can now view detailed calculation breakdowns for promotion, Customer Business Plan (CBP), account plan, claim, and rate-based funding (RBF) P&Ls.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition">
      <colgroup>
        <col style="width:100%">
      </colgroup>
      <tbody>
        <tr class="">
          <td class="slds-cell-wrap" style="vertical-align:top;">
            <p>Available in: Lightning Experience </p>
            <p style="margin-bottom:0;">Enterprise, Unlimited, Einstein 1, and
              Agentforce 1 editions with Consumer Goods Cloud Trade Promotion Management
            </p>
          </td>

        </tr>
      </tbody>
    </table>

The tool shows key performance indicators (KPIs) for the current context, including KPIs hidden on the standard P&L. Trace how the calculation engine calculates a value and resolve questions without escalating them for investigation.

Calculation Insights doesn’t change underlying KPI formulas or calculation logic. It gives you insight into the current P&L context.

## Insights You Can Get

With Calculation Insights, you can:

- View every KPI in the current context, including KPIs hidden on the standard P&L
- Identify the KPI type, such as calculated, read, or editable
- Review formulas and dependent KPIs
- See which other KPIs rely on a selected KPI
- Navigate from one KPI to the next through the calculation chain
- Examine KPI metadata, such as scope, time granularity, and writeback settings
- View values by period, such as week or month
- Filter by product and view sub-period values
- Drill into values across the product hierarchy
- Trace data sources for read KPIs, such as source tables
- Review writeback values generated for the current context
- Download input data for the calculation engine for offline investigation

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-consumer_goods_trade_promo-264-0-0-production-enus/cdc00c39-52d2-421d-af45-0cced1b31e2d/images/icon_note.png)

Note

Sub-period values appear only after you select a product from the Product filter dropdown menu.

## Considerations

- **P&L Value Consistency:** Calculation Insights shows values for the current P&L context that match the values on the standard P&L grid.
- **Target Audience:** The tool helps admins, support teams, and system integrator partners troubleshoot unexpected KPI values.
- **Data Isolation:** Uploading a saved calculation input file, used when an issue cannot be resolved in Calculation Insights directly, loads data only in your current browser session and doesn’t modify promotion or plan records in Salesforce.
- **API Coexistence:** Calculation Insights provides browser-based calculation reviews and doesn’t replace supported TPM business APIs.
- **Setting Management:** Keep the `Enable_Calculation_Insights` setting off unless your organization actively uses this workflow.
- **Period Level Construction:** Period levels are constructed from week numbers rather than configured labels.
- **BOM Values:** Calculation Insights doesn't currently show Bill of Material (BOM) component values.
- **RBF & Claim Time Granularity:** Rate-based funding (RBF) and claim values appear only at the week period level.

- **[Turn On and Open Calculation Insights](https://help.salesforce.com/s/articleView?id=ind.tpm_cacl_insight_turn_on.htm&release=264.0.0&type=5)**  
    Turn on the tool in Custom Settings, and open it from a page for a promotion P&L, an account plan, or a customer business plan.