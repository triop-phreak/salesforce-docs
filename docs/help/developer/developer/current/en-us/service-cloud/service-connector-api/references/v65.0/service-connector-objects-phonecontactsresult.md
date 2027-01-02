---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 1e0f164754b3a38863fc4efd42eb7ef8c9161bc212ce14c816b8a9ddb8692c43
title: PhoneContactsResult
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/service-cloud/service-connector-api/references/v65.0/service-connector-objects-phonecontactsresult.md
canonical_url: https://developer.salesforce.com/docs/service/service-connector-api/references/connector-api-258/service-connector-objects-phonecontactsresult.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 6b5fcce94ec1098619fa1386ca463d3f3c640ddc50c63f68a70f9604f70b4b79
products:
  - Service Cloud
---

# PhoneContactsResult

Represents the result when getting a list of phone contacts.

## Constructor

`new PhoneContactsResult(param)`

## Functions Where Used

- [`getAgentConfig()`](https://developer.salesforce.com/docs/service/service-connector-api/references/connector-api-258/service-connector-interface-getagentconfig.md)

## Parameters

| Field              | Type                                                          | Description                                                                                     |
| ------------------ | ------------------------------------------------------------- | ----------------------------------------------------------------------------------------------- |
| param              | object                                                        | The phone contacts result.                                                                      |
| param.contacts     | [Array.&lt;Contact&gt;](https://developer.salesforce.com/docs/service/service-connector-api/references/connector-api-258/service-connector-objects-contact.md) | A list of contacts.                                                                             |
| param.contactTypes | Array of strings                                              | A list of contact types. Possible values: `PhoneBook`, `Queue`, `PhoneNumber`, `Agent`, `Flow`. |
