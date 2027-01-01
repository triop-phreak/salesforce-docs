---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 57d3beb76264d4a7cbe2ae00c5ddf05f0f8bd536126a5febe85ebb71601766d3
title: See Calculated Accruals in Promotion P&Ls
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/release-notes/264-0-0/rn_tpm_calc_accruals_promotion_pl.md
canonical_url: https://help.salesforce.com/s/articleView?id=release-notes.rn_tpm_calc_accruals_promotion_pl.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 698d6918ee71b25cfe484a3aa1b9b68a2a203ca8552be1f8f6367c248fb64948
description: See a promotion’s accrued amounts next to its planned spend directly in the promotion P&L, instead of checking Data Cloud or accrual reports separately. A Data Cloud Read KPI gets calculated accruals from Data Cloud for the promotion’s tactics and products. You can write the values back so customer business plans, claims, and funds can use them after you calculate the promotion.
products:
  - Cross Cloud
release: "264"
---
# See Calculated Accruals in Promotion P&Ls

See a promotion’s accrued amounts next to its planned spend directly in the promotion P&L, instead of checking Data Cloud or accrual reports separately. A Data Cloud Read KPI gets calculated accruals from Data Cloud for the promotion’s tactics and products. You can write the values back so customer business plans, claims, and funds can use them after you calculate the promotion.

**Where:** This change applies to Lightning Experience in Enterprise, Unlimited, and Agentforce 1 editions with Consumer Goods Cloud Trade Promotion Management.

**How:** This feature is off by default. To turn it on, select **Enable Accruals** on the sales organization. A Salesforce Admin then creates a KPI definition with the **Data Cloud Read** record type and adds it to a promotion KPI set. Real-time reports, meta exports, and the Integration API show only written-back values.

#### See Also

- [Show Calculated Accruals in Promotion P&Ls](https://help.salesforce.com/s/articleView?id=ind.tpm_accrual_calc_promo_pl.htm&type=5&language=en_US)
- [Filter Expressions for Data Cloud Read KPIs](https://help.salesforce.com/s/articleView?id=ind.tpm_filter_expression_read_kpi.htm&type=5&language=en_US)