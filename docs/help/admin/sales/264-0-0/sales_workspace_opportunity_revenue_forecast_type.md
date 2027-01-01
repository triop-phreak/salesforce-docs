---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 84370ddc828ec601d811d6b26027643df08bac0b30f9637a7b865d55283352bb
title: Create an Opportunity Revenue Forecast Type
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/sales/264-0-0/sales_workspace_opportunity_revenue_forecast_type.md
canonical_url: https://help.salesforce.com/s/articleView?id=sales.sales_workspace_opportunity_revenue_forecast_type.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 6d2a339db0cec7f9c4e5133637f92e08a6dd9fea6a6df26f66131ad8a892388f
description: To show sellers their key performance insights on the Sales Workspace page per forecast period, create an opportunity revenue forecast type.
products:
  - Sales Cloud
release: "264"
---
# Create an Opportunity Revenue Forecast Type

To show sellers their key performance insights on the Sales Workspace page per forecast period, create an opportunity revenue forecast type.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col style="width:100%"></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience in <strong>Enterprise</strong>, <strong>Unlimited</strong>, and <strong>Agentforce 1 Sales</strong> editions with the Sales Foundation add-on.</td></tr></tbody></table>

Check whether your default forecast type matches these values. If not, create and activate a forecast type with these settings. See [Configure and Activate Pipeline Forecast Types](https://help.salesforce.com/s/articleView?id=sales.forecasts3_enabling_data_sources.htm&language=en_US).

| Field | Value |
| --- | --- |
| Object | Opportunity |
| Measure | Amount |
| Date type | Close Date (Opportunity) |
| Hierarchy | User role |

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-sales-sales_core-264-0-0-production-enus/a50f7a8d-b223-403e-acfd-ae15e38cbd78/images/icon_note.png)

Note Make sure that the forecast type name is “Opportunity Revenue” or “Opportunity Amount”.

## Quota Settings

To show sellers the progress of their quota attainment per forecast period, enable Show Quotas on the Forecast Settings page and define quotas to your team.

See [Set Up Forecast Quotas](https://help.salesforce.com/s/articleView?id=sales.forecasts3_quotes_intro.htm&type=5&language=en_US).