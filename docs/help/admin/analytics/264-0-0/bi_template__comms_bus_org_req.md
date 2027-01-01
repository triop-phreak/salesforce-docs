---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: db73b0a43f20ef866ce5b385a1e8bf184529d01cdbf52b9af083117d7010cec9
title: Before You Begin
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/analytics/264-0-0/bi_template__comms_bus_org_req.md
canonical_url: https://help.salesforce.com/s/articleView?id=analytics.bi_template__comms_bus_org_req.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 5327771e48d7662d00a49439a9dc6c0bde5f8999a00c54e8c5c984804ee78eb3
description: Before you create an app from the Analytics for Communications - Business template note these requirements
products:
  - CRM Analytics
  - Cross Cloud
release: "264"
---
# Before You Begin

Before you create an app from the Analytics for Communications - Business template note these requirements

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Developer edition and for an extra cost in Enterprise, Performance, and Unlimited editions.</td></tr></tbody></table>

![Important](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-analytics-bi-264-0-0-production-enus/57e2b572-17b6-4bc6-a8bc-ed364b6420b6/images/icon_important.png)

Important For general app creation procedures for all CRM Analytics templated apps, see [Create Apps from CRM Analytics Templates: Start Here](https://help.salesforce.com/s/articleView?id=analytics.bi_app_prebuilt_getting_started.htm&release=264.0.0&type=5 "Follow these general procedures when you create Apps from any CRM Analytics Template. Before you create an app, see the help for the CRM Analytics Template you want to use for requirements and instructions specific to that template.").

Note these requirements to create an app from CRM Analytics for Communications-Business app template:

- Make sure that you and all app users have the CRM for Comms App license and the CRM Analytics Plus license.
- Your org must have at least one record in each of the following objects: count, Opportunity, OpportunityLineItem, Order, Product2, Quote, and User.
- Set Salesforce field-level security to enable the User to see all fields used in the app. See [Set Field Level Security to Enable Creation of an CRM Analytics Template](https://help.salesforce.com/s/articleView?id=analytics.bi_templates_field_level_security.htm&release=264.0.0&type=5 "Before creating an app from a template, you may have to give the Analytics Integration User access to all fields used in the app.").

![Important](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-analytics-bi-264-0-0-production-enus/57e2b572-17b6-4bc6-a8bc-ed364b6420b6/images/icon_important.png)

Important Currently, the Analytics for Communications-Business app is only supported in orgs with Data Sync on.