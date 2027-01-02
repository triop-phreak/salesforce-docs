---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 30bf6407359ab3f7863dfd470d9b6d6e5b8adb6f2b41fa420e84169ff001817d
title: Assortment Error
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries/advanced-orders-for-telesales/guides/responses/assortment-error.md
canonical_url: https://developer.salesforce.com/docs/industries/advanced-orders-for-telesales/guide/assortment-error.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: f97cc859bc15b1d8ca7debc185108f46e11ceb5d7abc6f76ec86b954263a33ac
products:
  - Industry Solutions
---
# Assortment Error

A single error, with an error code and message, such as a validation failure.

## JSON example

```json
{
  "errorCode": "INVALID_API_INPUT",
  "errorMessage": "The customerAccountId is invalid."
}
```

## Properties

| Property Name  | Type   | Description                                     | Filter Group and Version | Available Version |
| -------------- | ------ | ----------------------------------------------- | ------------------------ | ----------------- |
| `errorCode`    | String | The error code, for example, INVALID_API_INPUT. | Small, 68.0              | 68.0              |
| `errorMessage` | String | The human-readable error message.               | Small, 68.0              | 68.0              |
