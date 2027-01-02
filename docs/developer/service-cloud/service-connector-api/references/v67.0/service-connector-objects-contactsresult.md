---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 8528484c0efca6b76e4866fbae4c1e427252b8286a83bfb0e77307abcd4605e3
title: ContactsResult
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/service-cloud/service-connector-api/references/v67.0/service-connector-objects-contactsresult.md
canonical_url: https://developer.salesforce.com/docs/service/service-connector-api/references/connector-api-262/service-connector-objects-contactsresult.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: c21d3e18889a55da796efe990396b68e387dff4f1e70bf1a6b9b384b5788ec54
products:
  - Service Cloud
---

# ContactsResult

Represents the result when getting a list of Messaging or phone contacts.

## Constructor

`new ContactsResult(param)`

## Functions Where Used

- [`getAgentConfig()`](https://developer.salesforce.com/docs/service/service-connector-api/references/connector-api-262/service-connector-interface-getagentconfig.md)

## Parameters

| Field              | Type                                                    | Description                                                                                     |
| ------------------ | ------------------------------------------------------- | ----------------------------------------------------------------------------------------------- |
| param              | object                                                  | The contacts result.                                                                            |
| param.contacts     | Array.<[Contact](https://developer.salesforce.com/docs/service/service-connector-api/references/connector-api-262/service-connector-objects-contact.md)> | A list of contacts.                                                                             |
| param.contactTypes | Array of strings                                        | A list of contact types. Possible values: `PhoneBook`, `Queue`, `PhoneNumber`, `Agent`, `Flow`. |
