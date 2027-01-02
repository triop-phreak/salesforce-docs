---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: f0661841a7548c02aac461b53f47b52aadb5015b3ee51837e80b24903f303151
title: PhoneContactsResult
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/service-cloud/service-connector-api/references/v66.0/service-connector-objects-phonecontactsresult.md
canonical_url: https://developer.salesforce.com/docs/service/service-connector-api/references/connector-api-260/service-connector-objects-phonecontactsresult.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 0e9dc727378d444774a8e1db8d94bc02cc6e10999a5a91b98101b44885f20a91
products:
  - Service Cloud
---

# PhoneContactsResult

Represents the result when getting a list of phone contacts.

## Constructor

`new PhoneContactsResult(param)`

## Functions Where Used

- [`getAgentConfig()`](https://developer.salesforce.com/docs/service/service-connector-api/references/connector-api-260/service-connector-interface-getagentconfig.md)

## Parameters

| Field              | Type                                                          | Description                                                                                     |
| ------------------ | ------------------------------------------------------------- | ----------------------------------------------------------------------------------------------- |
| param              | object                                                        | The phone contacts result.                                                                      |
| param.contacts     | [Array.&lt;Contact&gt;](https://developer.salesforce.com/docs/service/service-connector-api/references/connector-api-260/service-connector-objects-contact.md) | A list of contacts.                                                                             |
| param.contactTypes | Array of strings                                              | A list of contact types. Possible values: `PhoneBook`, `Queue`, `PhoneNumber`, `Agent`, `Flow`. |
