---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 6b850654995af3a6f75f02fb854f32f6ebf0ed46143c09a233ca918648e6f62e
title: ConferenceResult
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/service-cloud/service-connector-api/references/v63.0/service-connector-objects-conferenceresult.md
canonical_url: https://developer.salesforce.com/docs/service/service-connector-api/references/connector-api-254/service-connector-objects-conferenceresult.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 522d64b8a21643f0b419c8b7a4e535a7818a9d9cb3d370562496493a529a6592
products:
  - Service Cloud
---

# ConferenceResult

Represents the result for the `conference()` function.

## Constructor

`new ConferenceResult(isThirdPartyOnHold, isCustomerOnHold)`

## Functions Where Used

- [`conference()`](https://developer.salesforce.com/docs/service/service-connector-api/references/connector-api-254/service-connector-interface-conference.md)

## Parameters

| Field              | Type    | Description                                                           |
| ------------------ | ------- | --------------------------------------------------------------------- |
| isThirdPartyOnHold | boolean | Indicates whether the third-party participant of the call is on hold. |
| isCustomerOnHold   | boolean | Indicates whether the customer is on hold.                            |
