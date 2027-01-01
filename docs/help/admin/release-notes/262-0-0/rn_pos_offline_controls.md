---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 8bf34d4a6de371bb196938a6af08a84a6b3dc3de9eaf66ca1250f3b2e73da1a7
title: Protect Store Sales During Outages with Centralized Offline Controls
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/release-notes/262-0-0/rn_pos_offline_controls.md
canonical_url: https://help.salesforce.com/s/articleView?id=release-notes.rn_pos_offline_controls.htm&release=262.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 16e0308a800195dc0a3aa2969802c61429997326b00d2854fb0398280765559b
description: Switch registers to offline from a centralized dashboard during network disruptions or scheduled maintenance. Managing offline events centrally eliminates configuring individual devices on the floor, keeping checkout lines moving and preventing lost sales. Real-time event tracking, immutable audit logs, and safeguards against accidental scope reduction ensure operational control throughout an incident.
products:
  - Cross Cloud
release: "262"
---
# Protect Store Sales During Outages with Centralized Offline Controls

Switch registers to offline from a centralized dashboard during network disruptions or scheduled maintenance. Managing offline events centrally eliminates configuring individual devices on the floor, keeping checkout lines moving and preventing lost sales. Real-time event tracking, immutable audit logs, and safeguards against accidental scope reduction ensure operational control throughout an incident.

**Where:** This change applies to Point of Sale.

**How:** In CMS, go to **Store Management | Offline Event Management** and create a new offline event.

![Offline Event Management in Point of Sale CMS](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-release-notes-salesforce_release_notes-262-0-0-production-enus/e945111b-3e0a-4011-accc-d5949363bfcc/salesforce_release_notes/images/commerce/rn_12.3_pos_offlineevent.png)

#### See Also

- [_Salesforce Help:_ Manage Offline Events for Point of Sale Registers (can be out of date or unavailable during preview)](https://help.salesforce.com/s/articleView?id=commerce.rt_cms_settings_create_offline_event.htm&language=en_US)