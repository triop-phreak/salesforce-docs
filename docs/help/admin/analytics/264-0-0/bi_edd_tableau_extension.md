---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 94811114a7d9c5eed0d86780cecc8d708db536a116f7954c88a7ae43f41d4f0c
title: Get Predictions in Tableau Dashboards
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/analytics/264-0-0/bi_edd_tableau_extension.md
canonical_url: https://help.salesforce.com/s/articleView?id=analytics.bi_edd_tableau_extension.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: a8645650db470ad148fd6122768b1ee5f3bb2904456c7126558b2ff9a24a9a1d
description: Integrate on-demand, interpretable predictions from Einstein Discovery natively in Tableau dashboards. With the Einstein Discovery dashboard extension, you can embed dynamic predictions in worksheets and explore “what if” prediction scenarios with parameters.
products:
  - CRM Analytics
  - Cross Cloud
release: "264"
---
# Get Predictions in Tableau Dashboards

Integrate on-demand, interpretable predictions from Einstein Discovery natively in Tableau dashboards. With the Einstein Discovery dashboard extension, you can embed dynamic predictions in worksheets and explore “what if” prediction scenarios with parameters.

## Tableau Documentation for the Einstein Discovery Dashboard Extension

This topic provides an overview of the Einstein Discovery Dashboard Extension. For detailed instructions on setting up and using the extension in Tableau dashboards, refer to the following topics in Tableau Desktop help:

- [Explore Predictions in Tableau with the Einstein Discovery Dashboard Extension](https://help.tableau.com/current/pro/desktop/en-us/einstein_discovery_dashboard_extension.htm)
- [Requirements for Access](https://help.tableau.com/current/pro/desktop/en-us/einstein_discovery_predictions.htm#Requirem)

## Tableau Source Data

In Tableau, there are two types of sources of data you can use with the extension:

- Worksheets allow you to get predictions for one or more rows of data (bulk predictions). You can get bulk predictions for up to 50,000 rows of data at a time.
- Parameters allow you to conduct interactive, “what if” predictive analysis on a single set of input values.

The source data you use in Tableau—whether in a worksheet or in parameters—must provide all the data elements that the Einstein Discovery prediction requires to predict the outcome you want. The data must match the granularity that the Einstein Discovery prediction expects. For example, if the prediction expects sales per individual order, then your Tableau data must be in the form of individual orders, not aggregated into monthly totals for all orders.

## Use the Einstein Discovery Dashboard Extension in Tableau Dashboards

In Tableau, as an author, create worksheets and the dashboard, and then add the Einstein Discovery dashboard extension to the dashboard.

![Adding the Einstein Discovery dashboard extension in Tableau](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-analytics-bi-264-0-0-production-enus/57e2b572-17b6-4bc6-a8bc-ed364b6420b6/bi/images/bi/bi_edd_tableau_extension_add.png)

When configuring or using the extension, if prompted, log into Salesforce and allow access from Tableau.

![Allowing Tableau access to Einstein Discovery](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-analytics-bi-264-0-0-production-enus/57e2b572-17b6-4bc6-a8bc-ed364b6420b6/bi/images/bi/bi_edd_tableau_allow_access.png)

Next, configure the extension by selecting a deployed Einstein Discovery prediction definition and data source details.

![Configuring the Einstein Discovery dashboard extension](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-analytics-bi-264-0-0-production-enus/57e2b572-17b6-4bc6-a8bc-ed364b6420b6/bi/images/bi/bi_edd_tableau_extension_config.png)

Map model fields to source data in the dashboard.

![Mapping fields between the prediction and the worksheet](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-analytics-bi-264-0-0-production-enus/57e2b572-17b6-4bc6-a8bc-ed364b6420b6/bi/images/bi/bi_edd_tableau_extension_map.png)

Configure other settings, if you want, such as whether to retrieve top predictors and improvements.

After the settings are configured, dashboard viewers and users can click different marks in the Tableau visualization to explore predictions on the underlying data. Here’s an example Einstein Prediction panel.

![Example Einstein Discovery prediction panel in a Tableau dashboard](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-analytics-bi-264-0-0-production-enus/57e2b572-17b6-4bc6-a8bc-ed364b6420b6/bi/images/bi/bi_edd_tableau_extension_panel.png)

#### See Also

- [Get Predictions in Tableau](https://help.salesforce.com/s/articleView?id=analytics.bi_edd_tableau.htm&release=264.0.0&type=5 "Einstein Discovery in Tableau provides predictions and improvements for Tableau data in worksheets, calculated fields, and flows.")