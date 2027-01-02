---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: b6a4d7c2adc84360439ba8a0c64c0347ffa3195984b6731d2516638f93324ab2
title: SignedRecordingUrlResult
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/service-cloud/service-connector-api/references/v65.0/service-connector-objects-signedrecordingurlresult.md
canonical_url: https://developer.salesforce.com/docs/service/service-connector-api/references/connector-api-258/service-connector-objects-signedrecordingurlresult.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: b4e19db4711df1783be7567a198925d7138ab6c7609850e9d2d1455c607cb5c7
products:
  - Service Cloud
---

# SignedRecordingUrlResult

Represents the result when getting the signed recording URL.

## Constructor

`new SignedRecordingUrlResult(param)`

## Functions Where Used

- [`getSignedRecordingUrl()`](https://developer.salesforce.com/docs/service/service-connector-api/references/connector-api-258/service-connector-interface-getsignedrecordingurl.md)

## Parameters

| Field          | Type    | Description                                 |
| -------------- | ------- | ------------------------------------------- |
| param          | object  | The signed recording result.                |
| param.success  | boolean | Indicates whether the function succeeded.   |
| param.url      | string  | Optional. The URL for the signed recording. |
| param.duration | number  | Optional. Recording duration in seconds.    |
