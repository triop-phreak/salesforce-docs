---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 97f8cf85205779b9193ffeddbab4d5a4d8b8349386bebb3db489baf68e815138
title: PhoneContactsResult
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/service-cloud/service-connector-api/references/v67.0/service-connector-objects-phonecontactsresult.md
canonical_url: https://developer.salesforce.com/docs/service/service-connector-api/references/connector-api-262/service-connector-objects-phonecontactsresult.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: dafa16d6e40743de01de1f4bfc409cc676195270376615174edf733b2d09c01e
products:
  - Service Cloud
---

# PhoneContactsResult

Represents the result when getting a list of phone contacts.

## Constructor

`new PhoneContactsResult(param)`

## Functions Where Used

- [`getAgentConfig()`](https://developer.salesforce.com/docs/service/service-connector-api/references/connector-api-262/service-connector-interface-getagentconfig.md)

## Parameters

| Field              | Type                                                    | Description                                                                                     |
| ------------------ | ------------------------------------------------------- | ----------------------------------------------------------------------------------------------- |
| param              | object                                                  | The phone contacts result.                                                                      |
| param.contacts     | Array.<[Contact](https://developer.salesforce.com/docs/service/service-connector-api/references/connector-api-262/service-connector-objects-contact.md)> | A list of contacts.                                                                             |
| param.contactTypes | Array of strings                                        | A list of contact types. Possible values: `PhoneBook`, `Queue`, `PhoneNumber`, `Agent`, `Flow`. |
