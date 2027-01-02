---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 13e2d77da20a0c481361b05aa644820780ed37643fb14aff5615c8099ac36b5f
title: InitResult
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/service-cloud/service-connector-api/references/v64.0/service-connector-objects-initresult.md
canonical_url: https://developer.salesforce.com/docs/service/service-connector-api/references/connector-api-256/service-connector-objects-initresult.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 41a1d917c4bbd2990fd4d6c6605513d095df08bc4a0abf974d026d7c5fbe09d8
products:
  - Service Cloud
---

# InitResult

Represents the result type for the init call.

## Constructor

`new InitResult(param)`

## Functions Where Used

- [`init()`](https://developer.salesforce.com/docs/service/service-connector-api/references/connector-api-256/service-connector-interface-init.md)

## Parameters

| Field                  | Type    | Description                                                    |
| ---------------------- | ------- | -------------------------------------------------------------- |
| param                  | object  | Parameters associated with the init result.                    |
| param.showLogin        | boolean | Optional. Indicates whether the custom login page is required. |
| param.loginFrameHeight | number  | Optional. Custom login page iframe height.                     |
