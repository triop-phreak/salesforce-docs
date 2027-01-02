---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: fda62407a690e9587471cb2717c92d0daa1f1795935d1c1deefb9c3bc6677e2a
title: ConferenceResult
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/service-cloud/service-connector-api/references/v64.0/service-connector-objects-conferenceresult.md
canonical_url: https://developer.salesforce.com/docs/service/service-connector-api/references/connector-api-256/service-connector-objects-conferenceresult.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 9d52e35ae7fe482c162e4b56e55b9e03c41016e6cbdb56e2934e8e99937307c5
products:
  - Service Cloud
---

# ConferenceResult

Represents the result for the `conference()` function.

## Constructor

`new ConferenceResult(isThirdPartyOnHold, isCustomerOnHold)`

## Functions Where Used

- [`conference()`](https://developer.salesforce.com/docs/service/service-connector-api/references/connector-api-256/service-connector-interface-conference.md)

## Parameters

| Field              | Type    | Description                                                           |
| ------------------ | ------- | --------------------------------------------------------------------- |
| isThirdPartyOnHold | boolean | Indicates whether the third-party participant of the call is on hold. |
| isCustomerOnHold   | boolean | Indicates whether the customer is on hold.                            |
