---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 424e83055daffbaff4534c368f54a2a5b7fc36789dc63953048e0ac44a27e56a
title: Change Events for Encrypted Salesforce Data
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform/change-data-capture/guides/change-data-capture/cdc-security-shield-encryption.md
canonical_url: https://developer.salesforce.com/docs/platform/change-data-capture/guide/cdc-security-shield-encryption.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 8bbbf5c5233cae08d59ffc483b3c5a17e74cf63bb9e5f57f5eff2e7507280035
products:
  - Salesforce Platform
---

# Change Events for Encrypted Salesforce Data

If Salesforce record fields are encrypted with Shield Platform Encryption, changes in encrypted field values generate change events. Change events are stored in the event bus for up to three days. To ensure that the events stored in the event bus are encrypted and not in clear text, create an event bus tenant secret and enable encryption.

To enable encryption of change events, first create an event bus tenant secret on the Key Management page in Setup. Then enable encryption of change events on the Encryption Policy page.

**warning:** You must create an event bus tenant secret before enabling encryption. From Setup, the encryption setting is available only after you create an event bus tenant secret. In Metadata API, if you enable encryption using PlatformEncryptionSettings without having the tenant secret, you get an error.

- **[Generate an Event Bus Tenant Secret](https://developer.salesforce.com/docs/platform/change-data-capture/guide/cdc-security-shield-create-secret.md)**


    To enable encryption of change events, first generate an event bus tenant secret.

- **[Enable Encryption of Change Events](https://developer.salesforce.com/docs/platform/change-data-capture/guide/cdc-security-shield-enable-delivery.md)**


    After you create an event bus tenant secret, a setting becomes available in the Encryption Settings page that starts encryption of change events.

- **[Capturing Changes and Encrypting the Event Payload](https://developer.salesforce.com/docs/platform/change-data-capture/guide/cdc-security-shield-process.md)**


    After capturing record changes, Change Data Capture creates a change event and stores it in the event bus. Because data changes are captured internally on the application servers in decrypted form, they must be encrypted before storing the corresponding change event that contains them. The entire event payload is encrypted using the data encryption key that is based on the Event Bus tenant secret type.

**See Also**

- [_Salesforce Help_: Strengthen Your Data's Security with Shield Platform Encryption](https://help.salesforce.com/articleView?id=security_pe_overview.htm&type=5)
- [_Salesforce Help_: Which User Permissions Does Shield Platform Encryption Require?](https://help.salesforce.com/articleView?id=security_pe_permissions.htm)
