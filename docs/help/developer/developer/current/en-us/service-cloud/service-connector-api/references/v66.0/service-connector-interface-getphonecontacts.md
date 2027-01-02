---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 4a539242106f90acd86927355ad17df1b407cffd7e06ac6157face93f11e310e
title: getPhoneContacts
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/service-cloud/service-connector-api/references/v66.0/service-connector-interface-getphonecontacts.md
canonical_url: https://developer.salesforce.com/docs/service/service-connector-api/references/connector-api-260/service-connector-interface-getphonecontacts.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: e08064479cc30b70694c5d8400697bf6e9ce27bba2aca98a6949626fed2046de
products:
  - Service Cloud
---

# getPhoneContacts

Get a list of phone contacts and contact types.

This method is called when speed dial is clicked to get the rep’s phone contacts.

## Signature

`getPhoneContacts(filter) → Promise.<PhoneContactsResult>`

**Returns:** [PhoneContactsResult](https://developer.salesforce.com/docs/service/service-connector-api/references/connector-api-260/service-connector-objects-phonecontactsresult.md) — Represents the result when getting a list of phone contacts.

## Parameters

| Field  | Type           | Description                                                                  |
| ------ | -------------- | ---------------------------------------------------------------------------- |
| filter | ContactsFilter | (Optional) Criteria used to filter contacts by search term and contact type. |
