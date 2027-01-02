---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 071fd3a4ad9c6bf59044503562929ba4d5c1034911dc9122a6161990eac12155
title: getContacts
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/service-cloud/service-connector-api/references/v64.0/service-connector-interface-getcontacts.md
canonical_url: https://developer.salesforce.com/docs/service/service-connector-api/references/connector-api-256/service-connector-interface-getcontacts.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 1fa4fd0d19a5b327022ead19eef0eac2ee870f92c052418138a99f19acdfe42c
products:
  - Service Cloud
---

# getContacts

Get a list of Messaging and phone contacts and contact types.

## Signature

This method is called when Messaging transfer or speed dial is clicked to get the rep's contacts.

`getContacts(filter, workItemId) → Promise.<ContactsResult>`

**Returns:** [ContactsResult](https://developer.salesforce.com/docs/service/service-connector-api/references/connector-api-256/service-connector-objects-contactsresult.md) — Represents the result when getting a list of Messaging or phone contacts.

## Parameters

| Field      | Type           | Description                                                             | Required |
| ---------- | -------------- | ----------------------------------------------------------------------- | -------- |
| filter     | ContactsFilter | Criteria used to limit contact results by search term and contact type. | No       |
| workItemId | string         | The work item ID associated with the transfer or conference action.     | No       |
