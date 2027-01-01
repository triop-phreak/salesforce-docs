---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 7a48b099db1ff1de27be5f3928f89abeb7032eaf4b9688d0628a5b178618a798
title: Consumption Forecasting Limitations
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/sales/264-0-0/sales_forecasts_consump_limitations.md
canonical_url: https://help.salesforce.com/s/articleView?id=sales.sales_forecasts_consump_limitations.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: f191a60125752b590aa887272f1bf20390af915ef564dd5488e8d38c66dda1a6
description: Learn about the limitations of Consumption Forecasting before setting it up for your users.
products:
  - Sales Cloud
release: "264"
---
# Consumption Forecasting Limitations

Learn about the limitations of Consumption Forecasting before setting it up for your users.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Unlimited</strong> with Sales, and in <strong>Agentforce 1 Sales Edition</strong></td></tr></tbody></table>

- You can’t move consumption forecast metadata between orgs, such as from sandbox to production, using change sets or Metadata API.
- Sales reps see only up to 2000 rows when all dimensions are expanded in the forecast grid.
- Data in the forecast grid for level 2 and 3 dimensions are grouped by the unique identifier of the selected data model objects (DMOs), not by the selected dimension field. The dimension field is used only for display purposes.
- Manager and seller overrides in Consumption Forecasting is enabled by default and you can’t disable it.
- Consumption Forecasting isn't supported in Government Cloud Plus. To avoid issues, don’t turn this feature on in Government Cloud Plus orgs. For more information, contact your Salesforce account executive.
- Consumption Forecasting doesn’t support multiple currencies and Advanced Currency Management settings.
- Consumption Forecasting doesn’t support these features:
    - Allow Forecast Submissions
    - Enable Adjustments and Judgments
    - Manage Forecast Rollups
    - Territory Hierarchy