---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 12bcc7615cdee3a9ab1e78b474dd722c73809eac819c90e3e4a883d42eb7483e
title: getContacts
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/service-cloud/service-connector-api/references/v68.0/service-connector-interface-getcontacts.md
canonical_url: https://developer.salesforce.com/docs/service/service-connector-api/references/connector-api/service-connector-interface-getcontacts.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 1165037a3a377372cc1c0f33f3df8a4ff03b55c207d42806d2512dc65791babb
products:
  - Service Cloud
---

# getContacts

Get a list of Messaging and phone contacts and contact types.

This method is called when Messaging transfer or speed dial is clicked to get the rep's contacts.

## Signature

`getContacts(filter, workItemId) → Promise.<ContactsResult>`

**Returns:** [ContactsResult](https://developer.salesforce.com/docs/service/service-connector-api/references/connector-api/service-connector-objects-contactsresult.md) — Represents the result when getting a list of Messaging or phone contacts.

## Parameters

| Field      | Type           | Description                                                                          |
| ---------- | -------------- | ------------------------------------------------------------------------------------ |
| filter     | ContactsFilter | Criteria used to limit contact results by search term and contact type. Required: No |
| workItemId | string         | The work item ID associated with the transfer or conference action. Required: No     |
