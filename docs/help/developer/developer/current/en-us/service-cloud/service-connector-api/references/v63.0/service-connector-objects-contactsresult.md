---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: f7f8c8384ede50d2ae371fe622465da1eaccfcca4568a5164c17caaa8feca3d7
title: ContactsResult
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/service-cloud/service-connector-api/references/v63.0/service-connector-objects-contactsresult.md
canonical_url: https://developer.salesforce.com/docs/service/service-connector-api/references/connector-api-254/service-connector-objects-contactsresult.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: c4f5dce2adda2523f89dffcf8d5f70e1f14339287824463f156a74249bba58df
products:
  - Service Cloud
---

# ContactsResult

Represents the result when getting a list of Messaging or phone contacts.

## Constructor

`new ContactsResult(param)`

## Functions Where Used

- [`getAgentConfig()`](https://developer.salesforce.com/docs/service/service-connector-api/references/connector-api-254/service-connector-interface-getagentconfig.md)

## Parameters

| Field              | Type                  | Description                                                                                     |
| ------------------ | --------------------- | ----------------------------------------------------------------------------------------------- |
| param              | object                | The contacts result.                                                                            |
| param.contacts     | Array.&lt;Contact&gt; | A list of contacts.                                                                             |
| param.contactTypes | Array of strings      | A list of contact types. Possible values: `PhoneBook`, `Queue`, `PhoneNumber`, `Agent`, `Flow`. |
