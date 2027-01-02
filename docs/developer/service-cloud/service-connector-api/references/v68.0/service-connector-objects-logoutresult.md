---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: de8d524031bf5f0438632bd6a7a8071a9ebb95707c52542844d1832ef1e4994f
title: LogoutResult
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/service-cloud/service-connector-api/references/v68.0/service-connector-objects-logoutresult.md
canonical_url: https://developer.salesforce.com/docs/service/service-connector-api/references/connector-api/service-connector-objects-logoutresult.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 66658399075221440b39bfda8531f75f78ddc19d8df7caa1358ddd7601d91d35
products:
  - Service Cloud
---

# LogoutResult

Represents a logout result type.

## Constructor

`new LogoutResult(param)`

## Functions Where Used

- [`logout()`](https://developer.salesforce.com/docs/service/service-connector-api/references/connector-api/service-connector-interface-logout.md)

## Parameters

| Field                  | Type    | Description                                                                                              |
| ---------------------- | ------- | -------------------------------------------------------------------------------------------------------- |
| param                  | object  | Parameters associated with the result.                                                                   |
| param.success          | boolean | Indicates whether the function succeeded.                                                                |
| param.loginFrameHeight | number  | Optional. The height of the login/logout frame. If no value is provided, a default value of 350 is used. |
