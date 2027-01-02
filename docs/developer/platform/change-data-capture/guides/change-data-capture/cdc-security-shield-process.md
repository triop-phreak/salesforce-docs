---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: b6bda6f39fb492af8fcffcae103479c1007ea00943520bd380d7e6d86c491d60
title: Capturing Changes and Encrypting the Event Payload
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform/change-data-capture/guides/change-data-capture/cdc-security-shield-process.md
canonical_url: https://developer.salesforce.com/docs/platform/change-data-capture/guide/cdc-security-shield-process.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 84df7fb79a716ad74d0d4afb54665f2a614101159830749e1349e367986b3449
products:
  - Salesforce Platform
---

# Capturing Changes and Encrypting the Event Payload

After capturing record changes, Change Data Capture creates a change event and stores it in the event bus. Because data changes are captured internally on the application servers in decrypted form, they must be encrypted before storing the corresponding change event that contains them. The entire event payload is encrypted using the data encryption key that is based on the Event Bus tenant secret type.

When Shield Platform Encryption is enabled, Change Data Capture encrypts the fields of all Salesforce objects that it tracks. Change Data Capture ignores the object and field selections set up for Shield Platform Encryption. Fields of all objects for which changes are tracked are encrypted before event storage, even objects not selected for Shield Platform Encryption. For example, suppose that only the Mailing Address of contacts is encrypted with Shield Platform Encryption. If data changes occur in accounts and contacts, change events for both accounts and contacts are encrypted.

## Delivering Change Events

Before delivering a change event to a subscribed client, the change event payload is decrypted using the data encryption key. The change event is sent over a secure channel using HTTPS and TLS, which ensures that the data is protected and encrypted while in transit. If the encryption key was rotated and a new key is issued, stored events are not re-encrypted but they are decrypted before delivery using the archived key. If a key is destroyed, stored events can't be decrypted and aren't delivered.

**note:** Classic Encryption is not supported.

