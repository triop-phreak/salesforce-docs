---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 8fdb86bc71c90a5e15b892cdec1cef83fcdf7f2fdc17b87c6afb4796477d8c18
title: Forecasted Baseline Sales Dashboard
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/tpm_admin_analytics_tpo_baseline_dashboard.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.tpm_admin_analytics_tpo_baseline_dashboard.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 0937b60c76f63c04bd174627180a023cb201e9aa7441795cd4036a47c3d81f2c
description: Use the Forecasted Baseline Sales dashboard to view the forecasted baseline sales values for your promotional products.
products:
  - Consumer Goods
release: "264"
---
# Forecasted Baseline Sales Dashboard

Use the Forecasted Baseline Sales dashboard to view the forecasted baseline sales values for your promotional products.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Professional</strong>, <strong>Enterprise</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions with the TPM Revenue Prediction and Trade Promotion Management</td></tr></tbody></table>

![Forecasted Baseline Sales Dashboard](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-consumer_goods_trade_promo-264-0-0-production-enus/cdc00c39-52d2-421d-af45-0cced1b31e2d/consumer_goods_trade_promo/images/tpo_forecasted_baseline_dashboard.png)

With the Forecasted Baseline Sales dashboard, you can:

- Analyze the sales volume based on the current and predicted baseline and identify the impact of promotions on overall sales. (1)
- Filter the chart based on duration, seasonality, account, product category, and product. (2)
- Get a quick view of accounts and products with negative forecast values to identify potential sales setbacks and optimize your sales strategies. (3)

Give users quick access to the Forecasted Baseline Sales dashboard by embedding it into the Customer Business Plan page.

 
| DASHBOARD | STRING |
| --- | --- |
| Forecasted Baseline Sales | {"datasets":{"Forecast\_Dataset":\[{"fields":\["AccountId"\],"filter":{"operator":"in","values":\["$cgcloud\_\_Account\_\_c"\]},"locked":null,"hidden":null}\]}} |

.

#### See Also

- [Embed Dashboards in Lightning Pages](https://help.salesforce.com/s/articleView?id=analytics.bi_embed_lightning.htm&type=5&language=en_US)