---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: d7848f599ef74caf06bbe3af4792debafe8b3cb0d143ef5060ab026353be7471
title: Embed Analytics for Communications - Consumer Dashboards in Lightning Pages
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/analytics/264-0-0/bi_template_comms_cons_embed_dashboards.md
canonical_url: https://help.salesforce.com/s/articleView?id=analytics.bi_template_comms_cons_embed_dashboards.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 8a874b6cbe63c06e02d722fd590e27bf9b0c160ad19c6881599f54237cc3d7e3
description: The Analytics for Communications - Consumer app includes dashboards that you can embed and access in Lightning Experience pages.
products:
  - CRM Analytics
  - Cross Cloud
release: "264"
---
# Embed Analytics for Communications - Consumer Dashboards in Lightning Pages

The Analytics for Communications - Consumer app includes dashboards that you can embed and access in Lightning Experience pages.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Developer edition and for an extra cost in Enterprise, Performance, and Unlimited editions.</td></tr></tbody></table>

For general instructions, see [Embed CRM Analytics Dashboards in Lightning Pages](https://help.salesforce.com/articleView?id=analytics.bi_embed_lightning.htm&type=5&language=en_US) in Salesforce Help. These examples use dashboards from the Analytics for Communications - Consumer app.

![Example](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-analytics-bi-264-0-0-production-enus/57e2b572-17b6-4bc6-a8bc-ed364b6420b6/images/icon_example.png)

Example

To embed the Account Highlights dashboard on an Account page, use the following string in the Filter String box:

```
{"datasets":{"B2C_Comms_Subscription":[{"fields":["vlocity_cmt__AccountId__c"],"filter":{"operator":"in","values":["$vlocity_cmt__AccountId__c"]},"locked":null,"hidden":null}]}}
```

![Example](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-analytics-bi-264-0-0-production-enus/57e2b572-17b6-4bc6-a8bc-ed364b6420b6/images/icon_example.png)

Example

To embed the Subscription Highlights dashboard on a Subscription page, use the following string in the Filter String box:

```
{"datasets":{"B2C_Comms_Subscription":[{"fields":["vlocity_cmt__ServiceIdentifier__c"],"filter":{"operator":"in","values":["$vlocity_cmt__ServiceIdentifier__c"]},"locked":null,"hidden":null}]}}
```