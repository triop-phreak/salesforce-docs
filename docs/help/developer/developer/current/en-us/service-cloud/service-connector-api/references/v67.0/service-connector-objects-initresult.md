---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 9a9559036f4f95e984a9151a9653804008a5ac1419b58305ea220070b233d4c4
title: InitResult
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/service-cloud/service-connector-api/references/v67.0/service-connector-objects-initresult.md
canonical_url: https://developer.salesforce.com/docs/service/service-connector-api/references/connector-api-262/service-connector-objects-initresult.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 402c3da8e666c187945588812f4d293b2660264d878e722a985be980b55bdd84
products:
  - Service Cloud
---

# InitResult

Represents the result type for the init call.

## Constructor

`new InitResult(param)`

## Functions Where Used

- [`init()`](https://developer.salesforce.com/docs/service/service-connector-api/references/connector-api-262/service-connector-interface-init.md)

## Parameters

| Field                  | Type    | Description                                                    |
| ---------------------- | ------- | -------------------------------------------------------------- |
| param                  | object  | Parameters associated with the init result.                    |
| param.showLogin        | boolean | Optional. Indicates whether the custom login page is required. |
| param.loginFrameHeight | number  | Optional. Custom login page iframe height.                     |
