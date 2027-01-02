---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: e992b2033c846d0e60e070b511e6cbc5f6285da7e4ee7d1c634bc9c3e89e940c
title: Referral Form Setup Error
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries-fsc-ins/fsc-dev-guide/guides/fsc-api/responses/connect-responses-referral-form-setup-error.md
canonical_url: https://developer.salesforce.com/docs/industries/fsc-dev-guide/guide/connect-responses-referral-form-setup-error.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 51a208aa52dc48641d5e9e8aa29098345439cfc2246f401c5fd4450b576e30d9
products:
  - Financial Services
---

# Referral Form Setup Error

Output representation of an error returned by the referral card layout API, including the error code, message, and any field-level errors.

## JSON Example


```nolang
{
  "isSuccess": false,
  "httpStatusCode": 400,
  "errorCode": "BAD_REQUEST",
  "message": "Invalid pageSize: must be <= 500",
  "fields": [],
  "referenceId": null
}
```

## Properties

|Property Name|Type|Description|Filter Group and Version|Available Version|
|-------------|----|-----------|------------------------|-----------------|
|`isSuccess`|Boolean|Indicates whether the request succeeds (`true`) or not (`false`). For an error, this value is `false`.|Big, 68.0|68.0|
|`httpStatusCode`|Integer|HTTP status code that the API returns for the error.|Big, 68.0|68.0|
|`errorCode`|String|Code that identifies the error.|Big, 68.0|68.0|
|`message`|String|Message that describes the error.|Big, 68.0|68.0|
|`fields`|[Referral Form Setup Field Error](https://developer.salesforce.com/docs/industries/fsc-dev-guide/guide/connect-responses-referral-form-setup-field-error.md)[]|List of field- or parameter-level errors returned when validation fails.|Big, 68.0|68.0|
|`referenceId`|String|Correlation ID for the error.|Big, 68.0|68.0|
