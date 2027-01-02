---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 8cae527581d4b80dad74a5bfa23300d11d2d70ca591f80d9f0cf5523fa3b18ff
title: ConferenceResult
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/service-cloud/service-connector-api/references/v65.0/service-connector-objects-conferenceresult.md
canonical_url: https://developer.salesforce.com/docs/service/service-connector-api/references/connector-api-258/service-connector-objects-conferenceresult.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: fb57ea3d705fe84bea5e8dc5d20d91002dee6fff897ab625bb8314af9400482d
products:
  - Service Cloud
---

# ConferenceResult

Represents the result for the `conference()` function.

## Constructor

`new ConferenceResult(isThirdPartyOnHold, isCustomerOnHold)`

## Functions Where Used

- [`conference()`](https://developer.salesforce.com/docs/service/service-connector-api/references/connector-api-258/service-connector-interface-conference.md)

## Parameters

| Field              | Type    | Description                                                           |
| ------------------ | ------- | --------------------------------------------------------------------- |
| isThirdPartyOnHold | boolean | Indicates whether the third-party participant of the call is on hold. |
| isCustomerOnHold   | boolean | Indicates whether the customer is on hold.                            |
