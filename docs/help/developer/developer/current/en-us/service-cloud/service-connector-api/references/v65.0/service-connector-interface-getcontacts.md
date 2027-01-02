---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: ef8738ead292cba2de99ca280ce65e58491d14ed6457a3776330e3206817ad98
title: getContacts
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/service-cloud/service-connector-api/references/v65.0/service-connector-interface-getcontacts.md
canonical_url: https://developer.salesforce.com/docs/service/service-connector-api/references/connector-api-258/service-connector-interface-getcontacts.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 0cfd87ca3ccf5a450451aca30d90d8be1ff51b73b53522c87c37cadb0d3371d9
products:
  - Service Cloud
---

# getContacts

Get a list of Messaging and phone contacts and contact types.

## Signature

This method is called when Messaging transfer or speed dial is clicked to get the rep's contacts.

`getContacts(filter, workItemId) → Promise.<ContactsResult>`

**Returns:** [ContactsResult](https://developer.salesforce.com/docs/service/service-connector-api/references/connector-api-258/service-connector-objects-contactsresult.md) — Represents the result when getting a list of Messaging or phone contacts.

## Parameters

| Field      | Type           | Description                                                             | Required |
| ---------- | -------------- | ----------------------------------------------------------------------- | -------- |
| filter     | ContactsFilter | Criteria used to limit contact results by search term and contact type. | No       |
| workItemId | string         | The work item ID associated with the transfer or conference action.     | No       |
