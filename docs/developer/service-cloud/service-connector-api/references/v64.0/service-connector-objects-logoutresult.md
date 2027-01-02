---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 9b1d2ce9a3ae683aa6a3c92f28959227bfbe2ba1b7de9b81ddebe8c3d8b3fd08
title: LogoutResult
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/service-cloud/service-connector-api/references/v64.0/service-connector-objects-logoutresult.md
canonical_url: https://developer.salesforce.com/docs/service/service-connector-api/references/connector-api-256/service-connector-objects-logoutresult.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 9e8cb5fc92e8e01bb0119395cfd3fcc506718dc58519fce1bb406cdbbeed8f0e
products:
  - Service Cloud
---

# LogoutResult

Represents a logout result type.

## Constructor

`new LogoutResult(param)`

## Functions Where Used

- [`logout()`](https://developer.salesforce.com/docs/service/service-connector-api/references/connector-api-256/service-connector-interface-logout.md)

## Parameters

| Field                  | Type    | Description                                                                                              |
| ---------------------- | ------- | -------------------------------------------------------------------------------------------------------- |
| param                  | object  | Parameters associated with the result.                                                                   |
| param.success          | boolean | Indicates whether the function succeeded.                                                                |
| param.loginFrameHeight | number  | Optional. The height of the login/logout frame. If no value is provided, a default value of 350 is used. |
