---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: bb9cf2cac421776123547fe6273cc91a1bb80b9f25073523f75c11471746d0b0
title: GenericResult
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/service-cloud/service-connector-api/references/v64.0/service-connector-objects-genericresult.md
canonical_url: https://developer.salesforce.com/docs/service/service-connector-api/references/connector-api-256/service-connector-objects-genericresult.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 2c121d08fe1581f2132f5837bbe86bf262f6ddd61e2b5bbe21f3fece466f4626
products:
  - Service Cloud
---

# GenericResult

Represents a generic result type for a Connector API function.

## Constructor

`new GenericResult(param)`

## Functions Where Used

- [`dial()`](https://developer.salesforce.com/docs/service/service-connector-api/references/connector-api-256/service-connector-interface-dial.md)
- [`logout()`](https://developer.salesforce.com/docs/service/service-connector-api/references/connector-api-256/service-connector-interface-logout.md)
- [`setAgentConfig()`](https://developer.salesforce.com/docs/service/service-connector-api/references/connector-api-256/service-connector-interface-setagentconfig.md)
- [`setAgentStatus()`](https://developer.salesforce.com/docs/service/service-connector-api/references/connector-api-256/service-connector-interface-setagentstatus.md)
- [`publishEvent()`](https://developer.salesforce.com/docs/service/service-connector-api/references/connector-api-256/service-connector-base-publishevent.md)

## Parameters

| Field                  | Type    | Description                                   |
| ---------------------- | ------- | --------------------------------------------- |
| param                  | object  | Parameters associated with the logout result. |
| param.success          | boolean | Indicates whether the function succeeded.     |
| param.loginFrameHeight | number  | Optional. Custom login page iframe height.    |

## Example

```javascript
new GenericResult({
  success: true,
});
```
