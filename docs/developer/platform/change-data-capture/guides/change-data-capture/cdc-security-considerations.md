---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: cec87c5f2ef401f08f7c577807592cf74dd6bfa106882c73b01cc4b3c9b7d24b
title: Security Considerations
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform/change-data-capture/guides/change-data-capture/cdc-security-considerations.md
canonical_url: https://developer.salesforce.com/docs/platform/change-data-capture/guide/cdc-security-considerations.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 3aebfd8f525f81596a929489f49c55a2a0fd0323ab235a3d39003bf3d9d05f87
products:
  - Salesforce Platform
---

# Security Considerations

Learn about the user permissions required for subscription, field-level security, and Shield Platform Encryption.

-   **[Required Permissions for Change Event Subscribers](https://developer.salesforce.com/docs/platform/change-data-capture/guide/cdc-security-perms.md)**  


    Change Data Capture ignores sharing settings and sends change events for all records of a Salesforce object. To receive change events on a channel, the subscribed user must have one or more permissions depending on the entities associated with the change events. The permissions apply to Pub/Sub API and CometD subscribers but not to Apex triggers. Apex triggers run with system privileges under the Automated Process entity, so they don’t require those permissions.

-   **[Field-Level Security](https://developer.salesforce.com/docs/platform/change-data-capture/guide/cdc-security-field.md)**  


    Change Data Capture respects your org’s field-level security settings. Delivered events contain only the fields that a subscribed user is allowed to view. Before delivering a change event for an object, the subscribed user’s field permissions are checked. If a subscribed user has no access to a field, the field isn’t included in the change event message that the subscriber receives.

-   **[Change Events for Encrypted Salesforce Data](https://developer.salesforce.com/docs/platform/change-data-capture/guide/cdc-security-shield-encryption.md)**  


    If Salesforce record fields are encrypted with Shield Platform Encryption, changes in encrypted field values generate change events. Change events are stored in the event bus for up to three days. To ensure that the events stored in the event bus are encrypted and not in clear text, create an event bus tenant secret and enable encryption.


