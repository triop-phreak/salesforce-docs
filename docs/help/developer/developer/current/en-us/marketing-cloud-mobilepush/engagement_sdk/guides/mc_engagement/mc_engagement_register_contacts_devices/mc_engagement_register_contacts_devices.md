---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: dc811f361f8d99c9ef271d28f48f7b93b026a90d2d4a2dba518acd8b5077c3a1
title: Register Contacts and Devices
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/marketing-cloud-mobilepush/engagement_sdk/guides/mc_engagement/mc_engagement_register_contacts_devices/mc_engagement_register_contacts_devices.md
canonical_url: https://developer.salesforce.com/docs/marketing/mobile-unified-sdk/guide/mc_engagement_register_contacts_devices.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: d4b0211b961a3afd12b5f8d77305d659c9c7a04cb6c4ee38516e192dce9d0c2f
products:
  - Marketing Cloud Engagement
---
# Register Contacts and Devices

To register contacts and devices with Marketing Cloud Engagement, work with your marketing team to determine your contact key strategy, configure attributes and tags, and set all required registration fields.

## Prerequisites

Before you begin, configure the SDK and initialize it. See [Use the SDK with Marketing Cloud Engagement](https://developer.salesforce.com/docs/marketing/mobile-unified-sdk/mc_engagement.md).

## Contact Key Strategy

The contact key is a unique identifier that represents an individual in Marketing Cloud. Your contact key strategy influences how you implement registration and determines whether you can send messages to anonymous users, known users, or both.

- [Determine Your Contact Key Strategy](https://developer.salesforce.com/docs/marketing/mobile-unified-sdk/guide/mc_engagement_register_contacts_devices_determine_key_strategy.md) — Understand contact key options and their implications for messaging
- [Set the Contact Key](https://developer.salesforce.com/docs/marketing/mobile-unified-sdk/guide/mc_engagement_register_contacts_devices_set_contact_key.md) — Configure the contact key in your app using the SDK

## Attributes and Tags

Use attributes and tags to segment your audience and personalize messages. Attributes are key-value pairs for demographic data, while tags are categories that let users express interests or preferences.

- [Set Contact Attributes and Tags](https://developer.salesforce.com/docs/marketing/mobile-unified-sdk/guide/mc_engagement_register_contacts_devices_attributes_tags.md) — Overview of attributes and tags, including how to create custom attributes and manage both
- [Set or Clear Attributes](https://developer.salesforce.com/docs/marketing/mobile-unified-sdk/guide/mc_engagement_register_contacts_devices_attributes_manage.md) — Manage attribute key-value pairs using the SDK
- [Manage Tags](https://developer.salesforce.com/docs/marketing/mobile-unified-sdk/guide/mc_engagement_register_contacts_devices_tags_manage.md) — Add or remove tags using the SDK

## Contact Dissociation

When a user changes their contact key or multiple users share a device, contacts can become dissociated from devices. Understanding and managing this behavior helps maintain accurate contact records.

- [Contact Dissociation](https://developer.salesforce.com/docs/marketing/mobile-unified-sdk/guide/mc_engagement_register_contacts_devices_contact_dissociation.md) — Understand why contacts become dissociated and how to minimize it
- [Delay Registrations Until Contact Key is Set (Android)](https://developer.salesforce.com/docs/marketing/mobile-unified-sdk/guide/mc_engagement_register_contacts_devices_contact_dissociation_delay_android.md) — Configure Android apps to delay registration
- [Delay Registrations Until Contact Key is Set (iOS)](https://developer.salesforce.com/docs/marketing/mobile-unified-sdk/guide/mc_engagement_register_contacts_devices_contact_dissociation_delay_ios.md) — Configure iOS apps to delay registration

## Registration Validation

After implementing registration, verify that all required fields are properly set and that Marketing Cloud successfully processes the registration.

- [Check Required Registration Fields](https://developer.salesforce.com/docs/marketing/mobile-unified-sdk/guide/mc_engagement_register_contacts_devices_check_fields.md) — Understand required fields and validate registration data
