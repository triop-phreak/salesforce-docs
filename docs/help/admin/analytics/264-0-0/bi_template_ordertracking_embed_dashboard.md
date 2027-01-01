---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 64de38e4cd758d57f3e16c07788cab022049e21adad334b416e85ce2ef3e073b
title: Embed Analytics for Communications - Order Tracking Dashboard
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/analytics/264-0-0/bi_template_ordertracking_embed_dashboard.md
canonical_url: https://help.salesforce.com/s/articleView?id=analytics.bi_template_ordertracking_embed_dashboard.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: a35673aa50781ac34620b34d84150c392b4466b9bb42b3b4736a253a6d14f04f
description: The Analytics for Communications - Order Tracking app includes a dashboard that you can embed and access from the Lightning Experience pages.
products:
  - CRM Analytics
  - Cross Cloud
release: "264"
---
# Embed Analytics for Communications - Order Tracking Dashboard

The Analytics for Communications - Order Tracking app includes a dashboard that you can embed and access from the Lightning Experience pages.

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small "><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Developer</strong>, <strong>Enterprise</strong>, <strong>Performance</strong>, and <strong>Unlimited</strong> editions where B2B Communications Cloud is enabled</td></tr></tbody></table>

![Example](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-analytics-bi-264-0-0-production-enus/57e2b572-17b6-4bc6-a8bc-ed364b6420b6/images/icon_example.png)

Example

To embed the Order Overview dashboard, use this string in the Filter String box:

`{"datasets":{"VCT_Com_OT_Orders_Orc_Items_PProduct":[{"fields":["Id"],"filter":{"operator":"in","values":["$Id"]},"locked":null,"hidden":null}]}}`