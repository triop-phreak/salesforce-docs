---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: f1f8a4386e8258f45168978d1a7a22e6767f30d3513bc3da2137b32d7652cfda
title: Analytics Reporting Events
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/cc/264-0-0/b2c_analytics_reporting_integration_events.md
canonical_url: https://help.salesforce.com/s/articleView?id=cc.b2c_analytics_reporting_integration_events.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 0450d4577d47d8e804c53ab4acdc7f24d2b085becfbacfa6d86fcd26649ebc69
description: Salesforce B2C Commerce supports 2 Analytics reporting events.
products:
  - Commerce
  - B2C Commerce
release: "264"
---
# Analytics Reporting Events

Salesforce B2C Commerce supports 2 Analytics reporting events.

The following table describes the supported Analytics reporting events:

 
| Event Name | Description |
| --- | --- |
| `ABTest` | AB test started |
| `Checkout` | Checkout operation started |

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-cc-b2c_merchandiser_administrator-264-0-0-production-enus/a2a2b5f8-dcd7-4095-9d34-16343e7a0f0e/images/icon_note.png)

Note

The `ABTest` event is not used in either reference application―Salesforce Reference Architecture (SFRA) and SGJC.

For other events, captured for Reports & Dashboards, the [`isobject` tag](https://developer.salesforce.com/docs/commerce/b2c-commerce/guide/b2c-tagging-pages-for-data-collection.html#add-isobject-tags) is used.