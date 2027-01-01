---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: f60435ebde5f1e5d9f4d8355488718fc740b5aed93cce03e0129c8afb11d5f6c
title: Embed Customer Lifecycle Analytics Dashboards in Lightning Pages
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/xcloud/264-0-0/concept_analytics_embed_dashboards.md
canonical_url: https://help.salesforce.com/s/articleView?id=xcloud.concept_analytics_embed_dashboards.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 3300a608fb92406e799373e3e3fc9d6e0dac0d020020fa4029d341577689572f
description: Customer Lifecycle Analytics includes dashboards you can embed and access in Lightning Experience pages.
products:
  - Feedback Management
  - Service Cloud
  - Cross Cloud
release: "264"
---
# Embed Customer Lifecycle Analytics Dashboards in Lightning Pages

Customer Lifecycle Analytics includes dashboards you can embed and access in Lightning Experience pages.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available for an extra charge in <strong>Enterprise</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> editions where Salesforce Surveys is enabled.</td></tr></tbody></table>

For general instructions, see [Embed Dashboards in Lightning Pages](https://help.salesforce.com/articleView?id=bi_embed_lightning.htm&language=en_US) in Salesforce Help. Here are examples using dashboards from the Customer Lifecycle Analytics app.

![Example](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-feedback_management-264-0-0-production-enus/e0b78913-f0ed-4160-a50b-cf8ca3949df3/images/icon_example.png)

Example To embed a contact object’s feedback scorecard, use the following string in the Filter String box:

```
{"datasets":{"Contacts":[{"fields":["Id"],"filter":{"operator":"in","values":["$Id"]}}]}}
```

.

![Example](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-feedback_management-264-0-0-production-enus/e0b78913-f0ed-4160-a50b-cf8ca3949df3/images/icon_example.png)

Example To embed a contact object’s customer lifecycle dashboard, use the following string in the Filter String box:

```
{"datasets":{"Contacts12":[{"fields":["Id"],"filter":{"operator":"in","values":["$Id"]}}]}}
```

- **[Configure Feedback Scorecards](https://help.salesforce.com/s/articleView?id=xcloud.task_analytics_configure_scorecards.htm&release=264.0.0&type=5)**  
    Configure feedback scorecards before you use them.