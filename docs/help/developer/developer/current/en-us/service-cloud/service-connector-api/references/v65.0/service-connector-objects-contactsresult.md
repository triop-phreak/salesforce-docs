---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 9f8ba48d81b6804456e781e74ab242817b7cb3fbe2886b3433006e016510d217
title: ContactsResult
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/service-cloud/service-connector-api/references/v65.0/service-connector-objects-contactsresult.md
canonical_url: https://developer.salesforce.com/docs/service/service-connector-api/references/connector-api-258/service-connector-objects-contactsresult.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 0a076357a79407b812cbc43fb4af982ab9a3b734655b54386ebff701f1258ade
products:
  - Service Cloud
---

# ContactsResult

Represents the result when getting a list of Messaging or phone contacts.

## Constructor

`new ContactsResult(param)`

## Functions Where Used

- [`getAgentConfig()`](https://developer.salesforce.com/docs/service/service-connector-api/references/connector-api-258/service-connector-interface-getagentconfig.md)

## Parameters

| Field              | Type                                                          | Description                                                                                     |
| ------------------ | ------------------------------------------------------------- | ----------------------------------------------------------------------------------------------- |
| param              | object                                                        | The contacts result.                                                                            |
| param.contacts     | [Array.&lt;Contact&gt;](https://developer.salesforce.com/docs/service/service-connector-api/references/connector-api-258/service-connector-objects-contact.md) | A list of contacts.                                                                             |
| param.contactTypes | Array of strings                                              | A list of contact types. Possible values: `PhoneBook`, `Queue`, `PhoneNumber`, `Agent`, `Flow`. |
