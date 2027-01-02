---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: b48d8d21a40a6206acce9204643588908285955d607ef1818a64e11c2946d422
title: getContacts
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/service-cloud/service-connector-api/references/v67.0/service-connector-interface-getcontacts.md
canonical_url: https://developer.salesforce.com/docs/service/service-connector-api/references/connector-api-262/service-connector-interface-getcontacts.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 2864b93ee73d9db3088b205de389a0b8766fdde068674aef20b967a7faacd394
products:
  - Service Cloud
---

# getContacts

Get a list of Messaging and phone contacts and contact types.

This method is called when Messaging transfer or speed dial is clicked to get the rep's contacts.

## Signature

`getContacts(filter, workItemId) → Promise.<ContactsResult>`

**Returns:** [ContactsResult](https://developer.salesforce.com/docs/service/service-connector-api/references/connector-api-262/service-connector-objects-contactsresult.md) — Represents the result when getting a list of Messaging or phone contacts.

## Parameters

| Field      | Type           | Description                                                                          |
| ---------- | -------------- | ------------------------------------------------------------------------------------ |
| filter     | ContactsFilter | Criteria used to limit contact results by search term and contact type. Required: No |
| workItemId | string         | The work item ID associated with the transfer or conference action. Required: No     |
