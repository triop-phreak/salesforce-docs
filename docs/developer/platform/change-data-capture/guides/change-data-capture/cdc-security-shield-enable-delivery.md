---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 1101c8ba5107eae4a228098fb57028d5a2b6b5ffc6a3966b2e80c637875f3bf1
title: Enable Encryption of Change Events
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform/change-data-capture/guides/change-data-capture/cdc-security-shield-enable-delivery.md
canonical_url: https://developer.salesforce.com/docs/platform/change-data-capture/guide/cdc-security-shield-enable-delivery.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: e63517c1855cd6ccc51d1126a7451499f4cf5a922ddaf9e71f21c3bdddd2eaa0
products:
  - Salesforce Platform
---

# Enable Encryption of Change Events

After you create an event bus tenant secret, a setting becomes available in the Encryption Settings page that starts encryption of change events.

**Prerequisites:**

[Generate an Event Bus Tenant Secret](https://developer.salesforce.com/docs/platform/change-data-capture/guide/cdc-security-shield-create-secret.md)

**Steps:**

1.  From Setup, in the Quick Find box, enter `Platform Encryption`, and then select **Encryption Settings**.

2.  Select **Encrypt Change Data Capture Events and Platform Events**.

**note:** When you enable encryption for change events, you also enable it for platform events. For more information, see [Encrypting Platform Event Messages at Rest in the Event Bus](https://developer.salesforce.com/docs/atlas.en-us.platform_events.meta/platform_events/platform_events_encryption.htm) in the _Platform Events Developer Guide_.
