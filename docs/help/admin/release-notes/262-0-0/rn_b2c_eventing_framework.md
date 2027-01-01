---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 052c64baaff708a5cac2097772441f158d6ab5bf3a5b614277801cbfd83e5a3c
title: Receive Near Real-Time Notifications with New Eventing Framework (Pilot)
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/release-notes/262-0-0/rn_b2c_eventing_framework.md
canonical_url: https://help.salesforce.com/s/articleView?id=release-notes.rn_b2c_eventing_framework.htm&release=262.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 48ba03929f76f15f147242da2072503276a8f119504aadca2399a843f5b0bad7
description: React to data and processing changes in B2C Commerce by using the B2C Commerce eventing framework. In the 26.6 release, the eventing framework introduces support for two new asynchronous event notifications related to replications. B2C Commerce plans to add support for more events in later releases.
products:
  - Cross Cloud
release: "262"
---
# Receive Near Real-Time Notifications with New Eventing Framework (Pilot)

React to data and processing changes in B2C Commerce by using the B2C Commerce eventing framework. In the 26.6 release, the eventing framework introduces support for two new asynchronous event notifications related to replications. B2C Commerce plans to add support for more events in later releases.

**Where:** This change applies to B2C Commerce.

**Why:** Use the eventing framework to keep storefront data accurate and sync order or search information without manual tracking.

**How:** In Business Manager, from App Launcher, go to **Administration** | **Operations** | **Event Routing**. Configure endpoints for event routing and define event mappings. Use the provided JSON schemas to parse event payloads for custom integrations and business workflows.

#### See Also

- [_Salesforce Help_: Set Up Eventing in B2C Commerce (Pilot)](https://help.salesforce.com/s/articleView?id=cc.b2c_configure_event_types.htm&language=en_US)