---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 2eed25638b710ca96359322db37abd4877ff712124dddcc0746e43a7f1ffb2c5
title: Revenue Operations Analytics Datasets
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/analytics/264-0-0/bi_template_rev_ops_datasets.md
canonical_url: https://help.salesforce.com/s/articleView?id=analytics.bi_template_rev_ops_datasets.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: b0daca22bb77d5fde1aebbc27d468e9423eb89851ff08a467d63bd38aae53349
description: The Revenue Operations Analytics template creates datasets based on your Salesforce configuration.
products:
  - CRM Analytics
  - Cross Cloud
release: "264"
---
# Revenue Operations Analytics Datasets

The Revenue Operations Analytics template creates datasets based on your Salesforce configuration.

  
| Dataset Name | Contents | Special Requirements |
| --- | --- | --- |
| Account | Data about accounts. | None |
| Opportunity | Data about opportunities. Includes records joined on opportunity split and opportunity amount. | None |
| Opportunity Splits | Data about opportunities splits. The cumulative split amount is used for the opportunity amount. | Included only if opportunity splits is enabled |
| Forecast | Data about forecasts, including the item, quota, and type. | Included only if forecasting is enabled |
| User Roles | Data about users, including role, opportunity, and role hierarchy. | Included only if user roles is enabled |
| Forecasting Quota | Data about forecasting quotas. | None |
| Product | Data about your products. | None |
| Oppty Products | Data about product opportunities. | None |