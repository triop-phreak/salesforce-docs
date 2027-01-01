---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 738a154c2063f75e6daf49e08be59aaa6d430f60342d7662642b7a593f80abac
title: Turn On and Open Calculation Insights
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/tpm_cacl_insight_turn_on.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.tpm_cacl_insight_turn_on.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: d0407b28d7c9042287c2065732f867d6d5d3698f8663153ea7b23109641991d9
description: Turn on the tool in Custom Settings, and open it from a page for a promotion P&L, an account plan, or a customer business plan.
products:
  - Consumer Goods
release: "264"
---
# Turn On and Open Calculation Insights

Turn on the tool in Custom Settings, and open it from a page for a promotion P&L, an account plan, or a customer business plan.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Enterprise, Unlimited, Einstein 1, and Agentforce 1 editions with Consumer Goods Cloud Trade Promotion Management</td></tr></tbody></table>

Before you open Calculation Insights, a Salesforce admin sets the `Enable_Calculation_Insights` custom setting to `true` in Setup.

1. Go to the **Promotions**, **Account Plans**, or **Customer Business Plans** tab, and open a specific record.
2. In your browser address bar, append the insights parameter to the end of the page URL, and press **Enter**.
    
    - If the URL already contains a question mark (`?`), append `&cgcloud__insights=true`.
    - If the URL doesn't contain a question mark, append `?cgcloud__insights=true`.
    
    **Example:** `https://<org_domain>/lightning/r/cgcloud__Promotion__c/<record_id>/view?cgcloud__insights=true`
    
    The page reloads and displays the **P&L Calculation Insights** option.
3. Select **P&L Calculation Insights**.
    
    The tool opens in a new window and loads calculation data for the current record context.
4. Select any KPI measure to view its formula breakdown, dependencies, and calculation details.

![Trace a Planned Total Volume Promotion Value](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-consumer_goods_trade_promo-264-0-0-production-enus/cdc00c39-52d2-421d-af45-0cced1b31e2d/images/icon_example.png)

Trace a Planned Total Volume Promotion Value

Suppose you’re reviewing a promotion P&L and want to understand how the calculation engine derived the Planned Total Volume Promotion KPI value.

1. Open Calculation Insights from the promotion P&L page.
2. In the KPI list, select **Planned Total Volume Promotion**.
3. Review the KPI details, including its type, formula, dependent KPIs, period values, and KPIs that use it.
4. Under **DEPENDS ON**, select the first dependent KPI to see the formula and values that feed into Planned Total Volume Promotion.
5. To move further down the calculation chain and identify the source of the unexpected value, continue selecting KPIs under **DEPENDS ON**.

At each step, you can examine the formula, KPI type, period values, and related metadata for the current context.