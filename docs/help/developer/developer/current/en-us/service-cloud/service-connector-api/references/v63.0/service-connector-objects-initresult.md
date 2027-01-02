---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 92137ea434705179b35922ff77bf7961d56b514245ab41576ed828c0f64142b8
title: InitResult
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/service-cloud/service-connector-api/references/v63.0/service-connector-objects-initresult.md
canonical_url: https://developer.salesforce.com/docs/service/service-connector-api/references/connector-api-254/service-connector-objects-initresult.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 6330cf0838f7b8fc035a60aa6bd2b54e50299d3af345dc097069e8056d2d4192
products:
  - Service Cloud
---

# InitResult

Represents the result type for the init call.

## Constructor

`new InitResult(param)`

## Functions Where Used

- [`init()`](https://developer.salesforce.com/docs/service/service-connector-api/references/connector-api-254/service-connector-interface-init.md)

## Parameters

| Field                  | Type    | Description                                                    |
| ---------------------- | ------- | -------------------------------------------------------------- |
| param                  | object  | Parameters associated with the init result.                    |
| param.showLogin        | boolean | Optional. Indicates whether the custom login page is required. |
| param.loginFrameHeight | number  | Optional. Custom login page iframe height.                     |
