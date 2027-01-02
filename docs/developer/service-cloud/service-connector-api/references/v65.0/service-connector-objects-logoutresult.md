---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: bef4f6e28b8068849457de69d86b23c5c504f3dd702c356b934e49102983a649
title: LogoutResult
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/service-cloud/service-connector-api/references/v65.0/service-connector-objects-logoutresult.md
canonical_url: https://developer.salesforce.com/docs/service/service-connector-api/references/connector-api-258/service-connector-objects-logoutresult.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 3e93d711dbc8236a794454a859c94515cb621d4363e7f62e8c378b6a43254ae3
products:
  - Service Cloud
---

# LogoutResult

Represents a logout result type.

## Constructor

`new LogoutResult(param)`

## Functions Where Used

- [`logout()`](https://developer.salesforce.com/docs/service/service-connector-api/references/connector-api-258/service-connector-interface-logout.md)

## Parameters

| Field                  | Type    | Description                                                                                              |
| ---------------------- | ------- | -------------------------------------------------------------------------------------------------------- |
| param                  | object  | Parameters associated with the result.                                                                   |
| param.success          | boolean | Indicates whether the function succeeded.                                                                |
| param.loginFrameHeight | number  | Optional. The height of the login/logout frame. If no value is provided, a default value of 350 is used. |
