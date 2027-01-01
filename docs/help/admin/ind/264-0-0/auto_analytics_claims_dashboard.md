---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 80f6ec6316f0dc86c4ce71c6d9bad9a730bdb177cfe2b04493a151cb03c09b71
title: Claims Analysis for Claims Page
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/auto_analytics_claims_dashboard.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.auto_analytics_claims_dashboard.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 1a0190750afb94337fa711c5c0abebb246a564362b28bfe11fa820dc7c1cc3f1
description: Use the Claims Analysis dashboard embedded in the Claims page to get a quick view on the trends of claims filed in the past. Use the insights to understand the patterns and trends and take decisions on approving or rejecting a claim.
products:
  - Automotive
release: "264"
---
# Claims Analysis for Claims Page

Use the Claims Analysis dashboard embedded in the Claims page to get a quick view on the trends of claims filed in the past. Use the insights to understand the patterns and trends and take decisions on approving or rejecting a claim.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions where Automotive Cloud and CRM Analytics for Warranty Lifecycle Management are enabled</td></tr></tbody></table>

Filter the charts on the Claims Analysis - Embedded dashboard based on causal part and a specific period. You can view the values for various KPIs and see the trend chart for each KPI to analyze the progress over time. The dashboard also shows the current claim processing time and the average days to process claims.

You can access the Claims Analysis dashboard when you create an app using CRM Analytics for Warranty Lifecycle Management template. Embed the Claims Analysis dashboard in the Claims page using the following filter string information:

`{"datasets":{"Warranty_ClaimCoverage":[{"fields":["ClaimItem.ClaimId"], "filter":{"operator":"in","values":["$Id"]},"locked":null,"hidden":null}]}}`

For general instructions on embedding the dashboards, see [Embed Dashboards in Lightning Pages](https://help.salesforce.com/s/articleView?id=analytics.bi_embed_lightning.htm&type=5&language=en_US).

#### See Also

- [_Salesforce Help_: Set Up CRM Analytics for Warranty Lifecycle Management](https://help.salesforce.com/s/articleView?id=ind.mfg_warranties_set_up.htm&type=5&language=en_US)