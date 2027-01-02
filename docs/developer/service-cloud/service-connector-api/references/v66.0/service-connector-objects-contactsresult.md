---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: a28c8d383903ba0a950925a48058dca7ab18b79779d1ce8b49142beb57ef6883
title: ContactsResult
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/service-cloud/service-connector-api/references/v66.0/service-connector-objects-contactsresult.md
canonical_url: https://developer.salesforce.com/docs/service/service-connector-api/references/connector-api-260/service-connector-objects-contactsresult.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: c89066402dc3b79e4bf16dfbfac99e23b28d1ab70edfa5d1901701a601cec885
products:
  - Service Cloud
---

# ContactsResult

Represents the result when getting a list of Messaging or phone contacts.

## Constructor

`new ContactsResult(param)`

## Functions Where Used

- [`getAgentConfig()`](https://developer.salesforce.com/docs/service/service-connector-api/references/connector-api-260/service-connector-interface-getagentconfig.md)

## Parameters

| Field              | Type                                                          | Description                                                                                     |
| ------------------ | ------------------------------------------------------------- | ----------------------------------------------------------------------------------------------- |
| param              | object                                                        | The contacts result.                                                                            |
| param.contacts     | [Array.&lt;Contact&gt;](https://developer.salesforce.com/docs/service/service-connector-api/references/connector-api-260/service-connector-objects-contact.md) | A list of contacts.                                                                             |
| param.contactTypes | Array of strings                                              | A list of contact types. Possible values: `PhoneBook`, `Queue`, `PhoneNumber`, `Agent`, `Flow`. |
