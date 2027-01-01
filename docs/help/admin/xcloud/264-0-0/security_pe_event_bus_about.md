---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 88a9516aa989a1245d4178fbbe1ece1788f6f8c4ba605d29d01005fe12fc7a15
title: Learn About Encrypting Event Bus Data
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/xcloud/264-0-0/security_pe_event_bus_about.md
canonical_url: https://help.salesforce.com/s/articleView?id=xcloud.security_pe_event_bus_about.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 65f9f34f943b332a4357251b03afc9449375101c78dc697beb4792bafcb6bab3
description: Protect event messages and Change Data Capture (CDC) events at rest with Shield Platform Encryption. The event bus stores event and CDC data in temporary files as it flows through integrations and real-time processes. Turning on Event Bus Data encryption makes sure that event bus data in these temporary storage locations is fully encrypted.
products:
  - Salesforce Platform
  - Cross Cloud
release: "264"
---
# Learn About Encrypting Event Bus Data

Protect event messages and Change Data Capture (CDC) events at rest with Shield Platform Encryption. The event bus stores event and CDC data in temporary files as it flows through integrations and real-time processes. Turning on Event Bus Data encryption makes sure that event bus data in these temporary storage locations is fully encrypted.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col style="width:100%"></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in both Lightning Experience and Salesforce Classic (not available in all orgs).</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Performance</strong>, <strong>Unlimited</strong> and <strong>Developer</strong> Editions. Requires purchasing Salesforce Shield or Shield Platform Encryption.</td></tr></tbody></table>

When enabled in a Shield Encryption org, event messages are encrypted with a dedicated event bus tenant secret. These encrypted messages are then stored in the event bus for a limited time, typically up to 3 days for high-volume events or 1 day for standard-volume. Messages are automatically decrypted before delivery to subscribed clients over a secure HTTPS/TLS channel.

Change Data Capture provides near-real-time changes of Salesforce records, so you can synchronize corresponding records in an external data store. If a Salesforce record field is encrypted with Shield Platform Encryption, changes to encrypted field values generate change events.

When you use Event Bus encryption when Database Encryption is on, the Event Bus data is first encrypted with its own Event Bus tenant secret.

#### See Also

- [Encrypt Event Bus Data](https://help.salesforce.com/s/articleView?id=xcloud.security_pe_eventbus_enable.htm&release=264.0.0&type=5 "To enable encryption of change data capture or platform event messages at rest, generate an event bus tenant secret and then enable encryption.")