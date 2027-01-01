---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 32b1ed133d07bee29ef64ffe1892e45f9f13b2c723849cc0393d7679614f50ea
title: What is Encrypted with Event Change Data Encryption?
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/xcloud/264-0-0/security_shield_pe_what_events.md
canonical_url: https://help.salesforce.com/s/articleView?id=xcloud.security_shield_pe_what_events.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 886cfa006afd9b14f8a8d007536a3b12edcefbee3fba5f99724012a5432102a8
description: The event bus may store event and CDC data in temporary files as it flows through integrations and real-time processes. Turning on Event Bus Data encryption ensures that event bus data in these temporary storage locations is fully encrypted.
products:
  - Security
  - Cross Cloud
release: "264"
---
# What is Encrypted with Event Change Data Encryption?

The event bus may store event and CDC data in temporary files as it flows through integrations and real-time processes. Turning on Event Bus Data encryption ensures that event bus data in these temporary storage locations is fully encrypted.

Event Change Data Capture uses its own dedicated tenant secret.

#### See Also

- [Event Bus Data](https://help.salesforce.com/s/articleView?id=xcloud.security_pe_event_bus_about.htm&language=en_US)