---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: a9206147089637d6548265da5fc20c95c712f7d7fb577b91cd8d602ad3a805fc
title: ConferenceResult
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/service-cloud/service-connector-api/references/v66.0/service-connector-objects-conferenceresult.md
canonical_url: https://developer.salesforce.com/docs/service/service-connector-api/references/connector-api-260/service-connector-objects-conferenceresult.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: b54bd2483f1641fe7da01f65ad653d6c19b49259192b883df8fcc26f3a6466fc
products:
  - Service Cloud
---

# ConferenceResult

Represents the result for the `conference()` function.

## Constructor

`new ConferenceResult(isThirdPartyOnHold, isCustomerOnHold)`

## Functions Where Used

- [`conference()`](https://developer.salesforce.com/docs/service/service-connector-api/references/connector-api-260/service-connector-interface-conference.md)

## Parameters

| Field              | Type    | Description                                                           |
| ------------------ | ------- | --------------------------------------------------------------------- |
| isThirdPartyOnHold | boolean | Indicates whether the third-party participant of the call is on hold. |
| isCustomerOnHold   | boolean | Indicates whether the customer is on hold.                            |
