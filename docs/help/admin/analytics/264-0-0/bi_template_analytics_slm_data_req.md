---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 3e8160bb8a0e51e34ae749cc4fa7f5e9079a805ce23de06e9a6341176a3c077d
title: Requirements for Analytics for Subscriber Lifecycle Management Data
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/analytics/264-0-0/bi_template_analytics_slm_data_req.md
canonical_url: https://help.salesforce.com/s/articleView?id=analytics.bi_template_analytics_slm_data_req.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 1bd5e8abe5c4e70856e9310bb409d8db1c90fde25f6b4315792de42d1afe6bb5
description: Before you create Analytics for the Subscriber Lifecycle Management app, ensure that your data meets these specific requirements. Otherwise, the data fails the CRM Analytics check and you see an error message.
products:
  - CRM Analytics
  - Cross Cloud
release: "264"
---
# Requirements for Analytics for Subscriber Lifecycle Management Data

Before you create Analytics for the Subscriber Lifecycle Management app, ensure that your data meets these specific requirements. Otherwise, the data fails the CRM Analytics check and you see an error message.

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small "><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Enterprise, Performance, and Unlimited Editions where Media Cloud is enabled</td></tr></tbody></table>

- Ensure that at least one record exists in each of these objects:
    - Assets
    - Account
    - Case
    - Product

- Import data from an external source. for Payment and Usage metrics to appear in relevant dashboards
    
    - For information on importing payment data, see [Import Media\_Payment Data to Analytics for Subscriber Lifecycle Management App](https://help.salesforce.com/s/articleView?id=analytics.bi_template_import_payment_data_subscriber_lifecycle_analytics.htm&release=264.0.0&type=5 "Import payment data from an external source to the Analytics for Subscriber Lifecycle Management app to show payment metrics in relevant dashboards.").
    - For information on importing usage data, see [Import Media\_Usage Data to Analytics for Subscriber Lifecycle Management App](https://help.salesforce.com/s/articleView?id=analytics.bi_template_import_usage_data_subscriber_lifecycle_analytics.htm&release=264.0.0&type=5 "Import usage data from an external source to the Analytics for Subscriber Lifecycle Management app to show usage metrics in relevant dashboards.").

- **[Import Payment Data to Analytics for Subscriber Lifecycle Management App](https://help.salesforce.com/s/articleView?id=analytics.bi_template_import_payment_data_subscriber_lifecycle_analytics.htm&release=264.0.0&type=5)**  
    Import payment data from an external source to the Analytics for Subscriber Lifecycle Management app to show payment metrics in relevant dashboards.
- **[Import Usage Data to Analytics for Subscriber Lifecycle Management App](https://help.salesforce.com/s/articleView?id=analytics.bi_template_import_usage_data_subscriber_lifecycle_analytics.htm&release=264.0.0&type=5)**  
    Import usage data from an external source to the Analytics for Subscriber Lifecycle Management app to show usage metrics in relevant dashboards.