---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: cff50c1e16baaf8900fac472f2c1cbd1e02513987acf3d7c4c742f21609b348f
title: getPhoneContacts
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/service-cloud/service-connector-api/references/v64.0/service-connector-interface-getphonecontacts.md
canonical_url: https://developer.salesforce.com/docs/service/service-connector-api/references/connector-api-256/service-connector-interface-getphonecontacts.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 974a0e2b36db730a16bbeefa94452c9af5eae36ea982b2e6d3f17facc070245d
products:
  - Service Cloud
---

# getPhoneContacts

Get a list of phone contacts and contact types.

## Signature

This method is called when speed dial is clicked to get the rep’s phone contacts.

`getPhoneContacts(filter) → Promise.<PhoneContactsResult>`

**Returns:** [PhoneContactsResult](https://developer.salesforce.com/docs/service/service-connector-api/references/connector-api-256/service-connector-objects-phonecontactsresult.md) — Represents the result when getting a list of phone contacts.

## Parameters

| Field  | Type           | Description                                                                  |
| ------ | -------------- | ---------------------------------------------------------------------------- |
| filter | ContactsFilter | (Optional) Criteria used to filter contacts by search term and contact type. |
