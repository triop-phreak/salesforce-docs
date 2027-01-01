---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: b1935a594cb77ac9183b936827af33a0443464885241babd017cf36f5c53e3b1
title: Types of Record Alerts in Automotive Cloud
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/auto_types_record_alerts.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.auto_types_record_alerts.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: c82dab3d2b603edc37952838c8c21d3367d562959e2460a178f7ba8dd4a5ba78
description: Configure record alerts for a variety of use cases such as periodic maintenance of vehicles, harsh accelerations, engine malfunctions, or subscription expirations. Use an integration to get data in real time from external telematics systems or dealer management systems. The Flexcard component on a page layout shows record alerts from external and iinternal sources.
products:
  - Automotive
release: "264"
---
# Types of Record Alerts in Automotive Cloud

Configure record alerts for a variety of use cases such as periodic maintenance of vehicles, harsh accelerations, engine malfunctions, or subscription expirations. Use an integration to get data in real time from external telematics systems or dealer management systems. The Flexcard component on a page layout shows record alerts from external and iinternal sources.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions.</td></tr></tbody></table>

Here are some examples of record alerts you can configure in Automotive Cloud.

    
| Subject | Parent Record | Record Alert Category | What Record | Severity |
| --- | --- | --- | --- | --- |
| Engine has overheated in the vehicle | N/A (the data can come from Data Cloud and external telematics systems) | Vehicle Repairs and Health | A Vehicle record | Error |
| Vehicle has completed 6 years of active service | An asset milestone record with milestone type of Service Anniversary | Key Events and Milestones | A Vehicle record | Info |
| Insurance claim is expiring soon | An insurance claim record | Claims and Subscriptions | A Contact record | Warning |
| Monthly lease payment is overdue | A financial account transaction record | Payments and Renewals | A Financial Account record | Error |
| Customer is eligible for an accessory upgrade | N/A (the data can come from Data Cloud and external dealer management systems) | Upsell and Cross-Sell | An Account record | Info |

![A record alert](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-automotive-264-0-0-production-enus/8ec87d88-9ad4-4c7b-b774-b3273d92ec5f/automotive/images/auto_types_record_alerts.png)