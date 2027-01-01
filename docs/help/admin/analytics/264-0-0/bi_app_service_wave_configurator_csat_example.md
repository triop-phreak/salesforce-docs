---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 170d8ddb8320489878f89dafc8202e233b249f781fa31e3adddbb7cb421639a7
title: "Set Up Service Analytics CSAT Metrics: Example"
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/analytics/264-0-0/bi_app_service_wave_configurator_csat_example.md
canonical_url: https://help.salesforce.com/s/articleView?id=analytics.bi_app_service_wave_configurator_csat_example.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 8289152c31a51b61c11fc06cec920ffe235a2bc649d018e9252bd95c6ced290d
description: This scenario provides details to help you answer questions about CSAT data in Step 6 of the Service Analytics configuration wizard.
products:
  - CRM Analytics
  - Cross Cloud
release: "264"
---
# Set Up Service Analytics CSAT Metrics: Example

This scenario provides details to help you answer questions about CSAT data in Step 6 of the Service Analytics configuration wizard.

If you track customer satisfaction (CSAT) data, such as the CSAT score for a service case, in an object other than Cases, take particular care in how you answer the questions on this page.

For example, if you store the CSAT score in a custom object, for example "CSAT Survey", select this object in question 1. In Question 2, specify the field that has the CSAT metric you want to report, for example "CSAT Score." Service Analytics needs to relate the custom object specified in Question 1 to the Cases object so dashboards can include data about cases, accounts, and agents by CSAT. This relationship is created through a join.

To specify the relationship between the Cases object and your custom CSAT object, designate join keys from both objects and enter their API names in Questions 3 and 4. On the Cases object, it’s typically the "Id" field. On the example custom object "CSAT Survey," it’s the custom field that stores the case ID, which in this scenario is the field with the API name `CaseId__c`.

This diagram shows the join between the two objects.

![Service Analytics Cases object join](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-analytics-bi-264-0-0-production-enus/57e2b572-17b6-4bc6-a8bc-ed364b6420b6/bi/images/bi/bi_apps_service_wave_CSAT_join_example.png)