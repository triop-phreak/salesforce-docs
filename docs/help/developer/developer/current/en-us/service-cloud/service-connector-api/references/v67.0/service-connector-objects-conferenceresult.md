---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 6cfdbfd54a61f6e76ce799ab31119a1ab421fd28679459aa40fed858e12e501f
title: ConferenceResult
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/service-cloud/service-connector-api/references/v67.0/service-connector-objects-conferenceresult.md
canonical_url: https://developer.salesforce.com/docs/service/service-connector-api/references/connector-api-262/service-connector-objects-conferenceresult.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 0a2b400712561727551404f01a9e5149d2301e3ba30df7a9f44871f718083fe7
products:
  - Service Cloud
---

# ConferenceResult

Represents the result for the `conference()` function.

## Constructor

`new ConferenceResult(isThirdPartyOnHold, isCustomerOnHold)`

## Functions Where Used

- [`conference()`](https://developer.salesforce.com/docs/service/service-connector-api/references/connector-api-262/service-connector-interface-conference.md)

## Parameters

| Field              | Type    | Description                                                           |
| ------------------ | ------- | --------------------------------------------------------------------- |
| isThirdPartyOnHold | boolean | Indicates whether the third-party participant of the call is on hold. |
| isCustomerOnHold   | boolean | Indicates whether the customer is on hold.                            |
