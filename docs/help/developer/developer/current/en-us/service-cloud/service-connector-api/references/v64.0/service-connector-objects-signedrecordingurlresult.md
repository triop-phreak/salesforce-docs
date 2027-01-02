---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: e96ea748cc409a7539819277812966e250d531412a23b35b64fc20c68ca8a109
title: SignedRecordingUrlResult
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/service-cloud/service-connector-api/references/v64.0/service-connector-objects-signedrecordingurlresult.md
canonical_url: https://developer.salesforce.com/docs/service/service-connector-api/references/connector-api-256/service-connector-objects-signedrecordingurlresult.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 1d600cb8830f1c5de4d33e05a8a04bb018d8a91a1f9445906248f1064acedc01
products:
  - Service Cloud
---

# SignedRecordingUrlResult

Represents the result when getting the signed recording URL.

## Constructor

`new SignedRecordingUrlResult(param)`

## Functions Where Used

- [`getSignedRecordingUrl()`](https://developer.salesforce.com/docs/service/service-connector-api/references/connector-api-256/service-connector-interface-getsignedrecordingurl.md)

## Parameters

| Field          | Type    | Description                                 |
| -------------- | ------- | ------------------------------------------- |
| param          | object  | The signed recording result.                |
| param.success  | boolean | Indicates whether the function succeeded.   |
| param.url      | string  | Optional. The URL for the signed recording. |
| param.duration | number  | Optional. Recording duration in seconds.    |
