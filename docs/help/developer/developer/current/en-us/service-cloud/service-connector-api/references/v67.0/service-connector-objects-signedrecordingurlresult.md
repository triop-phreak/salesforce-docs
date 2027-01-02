---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: e36c102e66869a9aaf1ffa80b8000ba9a5075bf287ac34379af6b89a9a1bfb01
title: SignedRecordingUrlResult
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/service-cloud/service-connector-api/references/v67.0/service-connector-objects-signedrecordingurlresult.md
canonical_url: https://developer.salesforce.com/docs/service/service-connector-api/references/connector-api-262/service-connector-objects-signedrecordingurlresult.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 9db95f8f1737d11fe42e503cbff1dd489b7695ce9589a57dd7d0a4e78121e836
products:
  - Service Cloud
---

# SignedRecordingUrlResult

Represents the result when getting the signed recording URL.

## Constructor

`new SignedRecordingUrlResult(param)`

## Functions Where Used

- [`getSignedRecordingUrl()`](https://developer.salesforce.com/docs/service/service-connector-api/references/connector-api-262/service-connector-interface-getsignedrecordingurl.md)

## Parameters

| Field          | Type    | Description                                 |
| -------------- | ------- | ------------------------------------------- |
| param          | object  | The signed recording result.                |
| param.success  | boolean | Indicates whether the function succeeded.   |
| param.url      | string  | Optional. The URL for the signed recording. |
| param.duration | number  | Optional. Recording duration in seconds.    |
