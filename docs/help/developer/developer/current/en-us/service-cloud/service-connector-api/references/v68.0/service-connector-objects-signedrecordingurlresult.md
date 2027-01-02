---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: d40cd240135933123c48d5db0da70fc69b7ffd373cd2ec6363d3d38edf6c24e7
title: SignedRecordingUrlResult
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/service-cloud/service-connector-api/references/v68.0/service-connector-objects-signedrecordingurlresult.md
canonical_url: https://developer.salesforce.com/docs/service/service-connector-api/references/connector-api/service-connector-objects-signedrecordingurlresult.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 3f0272931c8a62e10c0de5704b99b15e848b30254ea676329ba70728e9303bf5
products:
  - Service Cloud
---

# SignedRecordingUrlResult

Represents the result when getting the signed recording URL.

## Constructor

`new SignedRecordingUrlResult(param)`

## Functions Where Used

- [`getSignedRecordingUrl()`](https://developer.salesforce.com/docs/service/service-connector-api/references/connector-api/service-connector-interface-getsignedrecordingurl.md)

## Parameters

| Field          | Type    | Description                                 |
| -------------- | ------- | ------------------------------------------- |
| param          | object  | The signed recording result.                |
| param.success  | boolean | Indicates whether the function succeeded.   |
| param.url      | string  | Optional. The URL for the signed recording. |
| param.duration | number  | Optional. Recording duration in seconds.    |
