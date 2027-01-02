---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 2cdbf55470714cb53834e74fd55e7c7b7fe4bf59e89a0c6a455c1ab520493fdd
title: LogoutResult
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/service-cloud/service-connector-api/references/v66.0/service-connector-objects-logoutresult.md
canonical_url: https://developer.salesforce.com/docs/service/service-connector-api/references/connector-api-260/service-connector-objects-logoutresult.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 4f347b2f0cd5bfc7e4b65d32228480868e314bf0fe9da46bc33bb1fae8d19681
products:
  - Service Cloud
---

# LogoutResult

Represents a logout result type.

## Constructor

`new LogoutResult(param)`

## Functions Where Used

- [`logout()`](https://developer.salesforce.com/docs/service/service-connector-api/references/connector-api-260/service-connector-interface-logout.md)

## Parameters

| Field                  | Type    | Description                                                                                              |
| ---------------------- | ------- | -------------------------------------------------------------------------------------------------------- |
| param                  | object  | Parameters associated with the result.                                                                   |
| param.success          | boolean | Indicates whether the function succeeded.                                                                |
| param.loginFrameHeight | number  | Optional. The height of the login/logout frame. If no value is provided, a default value of 350 is used. |
