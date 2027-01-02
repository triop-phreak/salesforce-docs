---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 46749d2de8fae6655de59613c75267cded452d805fa52da2b518ecc176ce3362
title: ContactsResult
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/service-cloud/service-connector-api/references/v64.0/service-connector-objects-contactsresult.md
canonical_url: https://developer.salesforce.com/docs/service/service-connector-api/references/connector-api-256/service-connector-objects-contactsresult.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 374214f547361e52a010ee39b2fa57f442dc778d37ff85e23d635eb18fb60db9
products:
  - Service Cloud
---

# ContactsResult

Represents the result when getting a list of Messaging or phone contacts.

## Constructor

`new ContactsResult(param)`

## Functions Where Used

- [`getAgentConfig()`](https://developer.salesforce.com/docs/service/service-connector-api/references/connector-api-256/service-connector-interface-getagentconfig.md)

## Parameters

| Field              | Type             | Description                                                                                     |
| ------------------ | ---------------- | ----------------------------------------------------------------------------------------------- |
| param              | object           | The contacts result.                                                                            |
| param.contacts     | Array.<Contact>  | A list of contacts.                                                                             |
| param.contactTypes | Array of strings | A list of contact types. Possible values: `PhoneBook`, `Queue`, `PhoneNumber`, `Agent`, `Flow`. |
