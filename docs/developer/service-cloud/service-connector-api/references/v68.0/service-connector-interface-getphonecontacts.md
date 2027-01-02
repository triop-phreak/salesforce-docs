---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: b57fce6466df99843c1d08cb2ef1fd4efa7bd0c7ccd846cab3a0eb96f092c2ec
title: getPhoneContacts
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/service-cloud/service-connector-api/references/v68.0/service-connector-interface-getphonecontacts.md
canonical_url: https://developer.salesforce.com/docs/service/service-connector-api/references/connector-api/service-connector-interface-getphonecontacts.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: b2f2524b2173bf23e0036d2f66e7018c63891d23b358d2a758f274b262af9a1f
products:
  - Service Cloud
---

# getPhoneContacts

Get a list of phone contacts and contact types.

This method is called when speed dial is clicked to get the rep’s phone contacts.

## Signature

`getPhoneContacts(filter) → Promise.<PhoneContactsResult>`

**Returns:** [PhoneContactsResult](https://developer.salesforce.com/docs/service/service-connector-api/references/connector-api/service-connector-objects-phonecontactsresult.md) — Represents the result when getting a list of phone contacts.

## Parameters

| Field  | Type           | Description                                                                  |
| ------ | -------------- | ---------------------------------------------------------------------------- |
| filter | ContactsFilter | (Optional) Criteria used to filter contacts by search term and contact type. |
