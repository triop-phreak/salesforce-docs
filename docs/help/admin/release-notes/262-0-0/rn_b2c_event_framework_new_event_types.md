---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 8e2c984dc43b049985c2168e65c979f3433548f1a887a77a827eb6b2e74112fe
title: Track Granular Replication and Shopper Sign-Ups in Real Time (Pilot)
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/release-notes/262-0-0/rn_b2c_event_framework_new_event_types.md
canonical_url: https://help.salesforce.com/s/articleView?id=release-notes.rn_b2c_event_framework_new_event_types.htm&release=262.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: b61bf50f447e9799f53d723647a2f84fecb49f71bef37f793dddf2ee8d53399f
description: The B2C Commerce eventing framework, introduced as a pilot in the 26.6 release, adds four new event types with the 26.7 release. Three granular replication events, sf.cc.replication.granular.completed, sf.cc.replication.granular.failed, and sf.cc.replication.granular.incomplete, report per-object results for products, price tables, and content assets, indicating which individual object IDs succeeded and which failed. A fourth event, sf.cc.shopper.registered, fires when a customer profile is created and committed. This event is site-specific, so you can configure a different endpoint for each site.
products:
  - Cross Cloud
release: "262"
---
# Track Granular Replication and Shopper Sign-Ups in Real Time (Pilot)

The B2C Commerce eventing framework, introduced as a pilot in the 26.6 release, adds four new event types with the 26.7 release. Three granular replication events, `sf.cc.replication.granular.completed`, `sf.cc.replication.granular.failed`, and `sf.cc.replication.granular.incomplete`, report per-object results for products, price tables, and content assets, indicating which individual object IDs succeeded and which failed. A fourth event, `sf.cc.shopper.registered`, fires when a customer profile is created and committed. This event is site-specific, so you can configure a different endpoint for each site.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-release-notes-salesforce_release_notes-262-0-0-production-enus/e945111b-3e0a-4011-accc-d5949363bfcc/images/icon_note.png)

Note The B2C Commerce eventing framework is a pilot or beta service that is subject to the Beta Services Terms at Salesforce.com or a written Unified Pilot Agreement if executed by Customer, and applicable terms in the Product Terms Directory. Use of this pilot or beta service is at the Customer’s sole discretion.

**Where:** This change applies to B2C Commerce.

**How:** In Business Manager, from App Launcher, go to **Administration** | **Operations** | **Event Routing**. Configure endpoints and define event mappings for the new event types. The framework sends a structured JSON payload to your configured endpoint each time an event fires. For details about the new event types, including payload and header information, see [Set Up Eventing in B2C Commerce (Pilot)](https://help.salesforce.com/s/articleView?id=cc.b2c_configure_event_types.htm&type=5&language=en_US).

#### See Also

- [_Salesforce Help_: Set Up Eventing in B2C Commerce (Pilot)](https://help.salesforce.com/s/articleView?id=cc.b2c_configure_event_types.htm&language=en_US)