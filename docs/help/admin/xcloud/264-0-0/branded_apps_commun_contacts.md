---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 4cbb2601657c3a4ed89f0b94d551420a216444b264a16d848d744613594696f1
title: Implement a Contact Import Feature
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/xcloud/264-0-0/branded_apps_commun_contacts.md
canonical_url: https://help.salesforce.com/s/articleView?id=xcloud.branded_apps_commun_contacts.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 0d2064b769c21f161a37e1ee1a0854d8282a0b75834cb00ee802f8a925455314
description: Create a customized contact import feature, create or update records with contact data, or otherwise reduce the friction of adding contact information from a mobile device.
products:
  - Experiences
  - Mobile App
  - Cross Cloud
release: "264"
---
# Implement a Contact Import Feature

Create a customized contact import feature, create or update records with contact data, or otherwise reduce the friction of adding contact information from a mobile device.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-branded_apps_exp_cloud-264-0-0-production-enus/cea72282-8f88-4f2f-888c-f4101ed2e4d3/images/icon_note.png)

Note Using the ContactsService API to create contact-based features works only in the mobile app, and not on mobile or desktop web.

You can develop and implement a Lightning web component using the ContactsService API. Create a customized contact import feature to create or update records with contact data.

Using ContactsService in your Lightning web component is straightforward.

1. Import ContactsService into your component definition.
2. Test to make sure ContactsService is available before you call contacts-related functions.
3. Use the `getContacts()` functions to select and access contacts.

![Import contact](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-branded_apps_exp_cloud-264-0-0-production-enus/cea72282-8f88-4f2f-888c-f4101ed2e4d3/branded_apps_exp_cloud/images/import_contact.png)

For complete details, see [Access Contacts on a Mobile Device](https://developer.salesforce.com/docs/component-library/documentation/en/lwc/lwc.use_contactsservice) in the Lightning Web Components Developer Guide.