---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 70100c1d39f3d041f286e99ec6461dffe111b760d2e8c88c47de9f26578a88c8
title: PhoneContactsResult
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/service-cloud/service-connector-api/references/v64.0/service-connector-objects-phonecontactsresult.md
canonical_url: https://developer.salesforce.com/docs/service/service-connector-api/references/connector-api-256/service-connector-objects-phonecontactsresult.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 46c1fb1e3de4fd0591fe8643f05e48bdacbdcdd5332a565718ab466631256023
products:
  - Service Cloud
---

# PhoneContactsResult

Represents the result when getting a list of phone contacts.

## Constructor

`new PhoneContactsResult(param)`

## Functions Where Used

- [`getAgentConfig()`](https://developer.salesforce.com/docs/service/service-connector-api/references/connector-api-256/service-connector-interface-getagentconfig.md)

## Parameters

| Field              | Type             | Description                                                                                     |
| ------------------ | ---------------- | ----------------------------------------------------------------------------------------------- |
| param              | object           | The phone contacts result.                                                                      |
| param.contacts     | Array.<Contact>  | A list of contacts.                                                                             |
| param.contactTypes | Array of strings | A list of contact types. Possible values: `PhoneBook`, `Queue`, `PhoneNumber`, `Agent`, `Flow`. |
