---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 70fd6b9197bbc5bc0f6791cff3039d4a0c39d005afcd662c6f10fd7038362d94
title: Data Requirements to Create the Analytics for Communications - Consumer App
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/analytics/264-0-0/bi_template_comms_cons_data_req.md
canonical_url: https://help.salesforce.com/s/articleView?id=analytics.bi_template_comms_cons_data_req.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: d98f5d70e3b4f7862501e210c3876450be345a8eb2ca2600d874a4b005320e74
description: To create the Analytics for Communications - Consumer app, make sure that your Salesforce data meets these requirements.
products:
  - CRM Analytics
  - Cross Cloud
release: "264"
---
# Data Requirements to Create the Analytics for Communications - Consumer App

To create the Analytics for Communications - Consumer app, make sure that your Salesforce data meets these requirements.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Developer Edition and for an extra cost in Enterprise, Performance, and Unlimited Editions</td></tr></tbody></table>

![Important](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-analytics-bi-264-0-0-production-enus/57e2b572-17b6-4bc6-a8bc-ed364b6420b6/images/icon_important.png)

Important Currently, the Analytics for Communications-Consumer app is only supported in orgs with Data Sync on.

Your org must have at least one record in each of these objects.

- Account
- Subscription

If your org’s data doesn’t meet the minimum requirements, you see a message describing what to fix. To add the required data and start the app creation process again, follow the instructions in the error message.