---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 403442b64e5a7943d140f9687b93c97cbe501d3b52975e085add9462eaa1f57c
title: ContactsResult
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/service-cloud/service-connector-api/references/v68.0/service-connector-objects-contactsresult.md
canonical_url: https://developer.salesforce.com/docs/service/service-connector-api/references/connector-api/service-connector-objects-contactsresult.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 4b8d167a809a175882eee5a6c60fe0fe1fa66f3830694bcd4fdea1409e90feb0
products:
  - Service Cloud
---

# ContactsResult

Represents the result when getting a list of Messaging or phone contacts.

## Constructor

`new ContactsResult(param)`

## Functions Where Used

- [`getAgentConfig()`](https://developer.salesforce.com/docs/service/service-connector-api/references/connector-api/service-connector-interface-getagentconfig.md)

## Parameters

| Field              | Type                                                    | Description                                                                                     |
| ------------------ | ------------------------------------------------------- | ----------------------------------------------------------------------------------------------- |
| param              | object                                                  | The contacts result.                                                                            |
| param.contacts     | Array.<[Contact](https://developer.salesforce.com/docs/service/service-connector-api/references/connector-api/service-connector-objects-contact.md)> | A list of contacts.                                                                             |
| param.contactTypes | Array of strings                                        | A list of contact types. Possible values: `PhoneBook`, `Queue`, `PhoneNumber`, `Agent`, `Flow`. |
