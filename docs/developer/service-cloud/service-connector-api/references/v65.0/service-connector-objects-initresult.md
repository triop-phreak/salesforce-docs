---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 647a2c0fbf5729cef70df8f9b44e1d0d05c49df81784add32a8458e5bc71309e
title: InitResult
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/service-cloud/service-connector-api/references/v65.0/service-connector-objects-initresult.md
canonical_url: https://developer.salesforce.com/docs/service/service-connector-api/references/connector-api-258/service-connector-objects-initresult.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: d6337544226fce94094ab421c19a6732f50d82bb626a18bb71b8e05eb4c89652
products:
  - Service Cloud
---

# InitResult

Represents the result type for the init call.

## Constructor

`new InitResult(param)`

## Functions Where Used

- [`init()`](https://developer.salesforce.com/docs/service/service-connector-api/references/connector-api-258/service-connector-interface-init.md)

## Parameters

| Field                  | Type    | Description                                                    |
| ---------------------- | ------- | -------------------------------------------------------------- |
| param                  | object  | Parameters associated with the init result.                    |
| param.showLogin        | boolean | Optional. Indicates whether the custom login page is required. |
| param.loginFrameHeight | number  | Optional. Custom login page iframe height.                     |
