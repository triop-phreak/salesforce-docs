---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: c9126f7df7656755487fd70318aa03717b256b9c2473e23589c8077a934c691f
title: SignedRecordingUrlResult
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/service-cloud/service-connector-api/references/v66.0/service-connector-objects-signedrecordingurlresult.md
canonical_url: https://developer.salesforce.com/docs/service/service-connector-api/references/connector-api-260/service-connector-objects-signedrecordingurlresult.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 4ca583d0cceebfd8844b3029b6e0662c2a3ae2767d26df16c9d92fb372712109
products:
  - Service Cloud
---

# SignedRecordingUrlResult

Represents the result when getting the signed recording URL.

## Constructor

`new SignedRecordingUrlResult(param)`

## Functions Where Used

- [`getSignedRecordingUrl()`](https://developer.salesforce.com/docs/service/service-connector-api/references/connector-api-260/service-connector-interface-getsignedrecordingurl.md)

## Parameters

| Field          | Type    | Description                                 |
| -------------- | ------- | ------------------------------------------- |
| param          | object  | The signed recording result.                |
| param.success  | boolean | Indicates whether the function succeeded.   |
| param.url      | string  | Optional. The URL for the signed recording. |
| param.duration | number  | Optional. Recording duration in seconds.    |
