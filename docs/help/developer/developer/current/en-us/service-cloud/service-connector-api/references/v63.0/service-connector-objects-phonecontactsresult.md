---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 59955be8012e8af1ea2b74cdac7b85c5b3d47bcc23fabdb4b5b1400787c12aef
title: PhoneContactsResult
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/service-cloud/service-connector-api/references/v63.0/service-connector-objects-phonecontactsresult.md
canonical_url: https://developer.salesforce.com/docs/service/service-connector-api/references/connector-api-254/service-connector-objects-phonecontactsresult.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 614a67fa9a700900e32bde3b587ae008b83efc98afe970be71f246d0fa35cc3b
products:
  - Service Cloud
---

# PhoneContactsResult

Represents the result when getting a list of phone contacts.

## Constructor

`new PhoneContactsResult(param)`

## Functions Where Used

- [`getAgentConfig()`](https://developer.salesforce.com/docs/service/service-connector-api/references/connector-api-254/service-connector-interface-getagentconfig.md)

## Parameters

| Field              | Type                  | Description                                                                                     |
| ------------------ | --------------------- | ----------------------------------------------------------------------------------------------- |
| param              | object                | The phone contacts result.                                                                      |
| param.contacts     | Array.&lt;Contact&gt; | A list of contacts.                                                                             |
| param.contactTypes | Array of strings      | A list of contact types. Possible values: `PhoneBook`, `Queue`, `PhoneNumber`, `Agent`, `Flow`. |
