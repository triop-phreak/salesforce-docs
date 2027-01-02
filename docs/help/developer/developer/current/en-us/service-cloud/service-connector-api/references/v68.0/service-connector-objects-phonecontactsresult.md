---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: f2393d88668942f12eb7150a85c728e650b30b6dab4f29c685ec9ac3fbaedc55
title: PhoneContactsResult
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/service-cloud/service-connector-api/references/v68.0/service-connector-objects-phonecontactsresult.md
canonical_url: https://developer.salesforce.com/docs/service/service-connector-api/references/connector-api/service-connector-objects-phonecontactsresult.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: f7aa33732948fb81e71aa9cf14f6a30ab914d485fdc7dcb6200b6aa5e3d5f83c
products:
  - Service Cloud
---

# PhoneContactsResult

Represents the result when getting a list of phone contacts.

## Constructor

`new PhoneContactsResult(param)`

## Functions Where Used

- [`getAgentConfig()`](https://developer.salesforce.com/docs/service/service-connector-api/references/connector-api/service-connector-interface-getagentconfig.md)

## Parameters

| Field              | Type                                                    | Description                                                                                     |
| ------------------ | ------------------------------------------------------- | ----------------------------------------------------------------------------------------------- |
| param              | object                                                  | The phone contacts result.                                                                      |
| param.contacts     | Array.<[Contact](https://developer.salesforce.com/docs/service/service-connector-api/references/connector-api/service-connector-objects-contact.md)> | A list of contacts.                                                                             |
| param.contactTypes | Array of strings                                        | A list of contact types. Possible values: `PhoneBook`, `Queue`, `PhoneNumber`, `Agent`, `Flow`. |
