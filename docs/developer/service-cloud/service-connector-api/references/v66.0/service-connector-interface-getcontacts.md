---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 17d8ca5fb8cdb70759e0ab8dc85f3f22843626100d3ef216466700fa7e52fce0
title: getContacts
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/service-cloud/service-connector-api/references/v66.0/service-connector-interface-getcontacts.md
canonical_url: https://developer.salesforce.com/docs/service/service-connector-api/references/connector-api-260/service-connector-interface-getcontacts.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 1f31372462aff4a3f4e5e17d32fb0c71ebde4118cb8af21efeb1f3cabba14de8
products:
  - Service Cloud
---

# getContacts

Get a list of Messaging and phone contacts and contact types.

This method is called when Messaging transfer or speed dial is clicked to get the rep's contacts.

## Signature

`getContacts(filter, workItemId) → Promise.<ContactsResult>`

**Returns:** [ContactsResult](https://developer.salesforce.com/docs/service/service-connector-api/references/connector-api-260/service-connector-objects-contactsresult.md) — Represents the result when getting a list of Messaging or phone contacts.

## Parameters

| Field      | Type           | Description                                                             | Required |
| ---------- | -------------- | ----------------------------------------------------------------------- | -------- |
| filter     | ContactsFilter | Criteria used to limit contact results by search term and contact type. | No       |
| workItemId | string         | The work item ID associated with the transfer or conference action.     | No       |
