---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 17124b8ab9a5f081549955f966230c7f40344fa9ea5b3aefc29d366cba784908
title: getPhoneContacts
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/service-cloud/service-connector-api/references/v67.0/service-connector-interface-getphonecontacts.md
canonical_url: https://developer.salesforce.com/docs/service/service-connector-api/references/connector-api-262/service-connector-interface-getphonecontacts.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 3322dfd70eb37e06e1627ffa55ce7d1a84a9d7eba5f3e88d0470332bb7439311
products:
  - Service Cloud
---

# getPhoneContacts

Get a list of phone contacts and contact types.

This method is called when speed dial is clicked to get the rep’s phone contacts.

## Signature

`getPhoneContacts(filter) → Promise.<PhoneContactsResult>`

**Returns:** [PhoneContactsResult](https://developer.salesforce.com/docs/service/service-connector-api/references/connector-api-262/service-connector-objects-phonecontactsresult.md) — Represents the result when getting a list of phone contacts.

## Parameters

| Field  | Type           | Description                                                                  |
| ------ | -------------- | ---------------------------------------------------------------------------- |
| filter | ContactsFilter | (Optional) Criteria used to filter contacts by search term and contact type. |
