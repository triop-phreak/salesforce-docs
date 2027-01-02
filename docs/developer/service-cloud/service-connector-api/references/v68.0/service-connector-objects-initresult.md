---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 3e42c97f6f3b2270759c7621dbeaa0491a3f6b3c3c6ec4e54e2379ffd7cfcf45
title: InitResult
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/service-cloud/service-connector-api/references/v68.0/service-connector-objects-initresult.md
canonical_url: https://developer.salesforce.com/docs/service/service-connector-api/references/connector-api/service-connector-objects-initresult.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: ee41638dbf3f3f2b3b51ce562ee9672d1d8dfcff19f4a86d0956b6218d6c9cf4
products:
  - Service Cloud
---

# InitResult

Represents the result type for the init call.

## Constructor

`new InitResult(param)`

## Functions Where Used

- [`init()`](https://developer.salesforce.com/docs/service/service-connector-api/references/connector-api/service-connector-interface-init.md)

## Parameters

| Field                  | Type    | Description                                                    |
| ---------------------- | ------- | -------------------------------------------------------------- |
| param                  | object  | Parameters associated with the init result.                    |
| param.showLogin        | boolean | Optional. Indicates whether the custom login page is required. |
| param.loginFrameHeight | number  | Optional. Custom login page iframe height.                     |
