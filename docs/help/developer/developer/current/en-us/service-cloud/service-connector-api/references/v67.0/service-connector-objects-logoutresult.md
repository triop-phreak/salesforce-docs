---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 8182ad1e6b35f33273665baa080dfdfd290377e0b0ab2bd77b51fd9173b37bc3
title: LogoutResult
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/service-cloud/service-connector-api/references/v67.0/service-connector-objects-logoutresult.md
canonical_url: https://developer.salesforce.com/docs/service/service-connector-api/references/connector-api-262/service-connector-objects-logoutresult.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: f82c8bc1318e224f2007e33dbaf779dcd082ae03a603bbc8c9a06a9fed14eefb
products:
  - Service Cloud
---

# LogoutResult

Represents a logout result type.

## Constructor

`new LogoutResult(param)`

## Functions Where Used

- [`logout()`](https://developer.salesforce.com/docs/service/service-connector-api/references/connector-api-262/service-connector-interface-logout.md)

## Parameters

| Field                  | Type    | Description                                                                                              |
| ---------------------- | ------- | -------------------------------------------------------------------------------------------------------- |
| param                  | object  | Parameters associated with the result.                                                                   |
| param.success          | boolean | Indicates whether the function succeeded.                                                                |
| param.loginFrameHeight | number  | Optional. The height of the login/logout frame. If no value is provided, a default value of 350 is used. |
