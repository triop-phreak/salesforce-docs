---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 5bba4f7bc083c1a9ffdde654d4acb3913de43fe9f37b35936e300f3b0f0bc72e
title: GenericResult
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/service-cloud/service-connector-api/references/v67.0/service-connector-objects-genericresult.md
canonical_url: https://developer.salesforce.com/docs/service/service-connector-api/references/connector-api-262/service-connector-objects-genericresult.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 4e1fddefe92939952f70f758de26c211fcfebbf890661f571c16c51f8755605d
products:
  - Service Cloud
---

# GenericResult

Represents a generic result type for a Connector API function.

## Constructor

`new GenericResult(param)`

## Functions Where Used

- [`dial()`](https://developer.salesforce.com/docs/service/service-connector-api/references/connector-api-262/service-connector-interface-dial.md)
- [`logout()`](https://developer.salesforce.com/docs/service/service-connector-api/references/connector-api-262/service-connector-interface-logout.md)
- [`setAgentConfig()`](https://developer.salesforce.com/docs/service/service-connector-api/references/connector-api-262/service-connector-interface-setagentconfig.md)
- [`setAgentStatus()`](https://developer.salesforce.com/docs/service/service-connector-api/references/connector-api-262/service-connector-interface-setagentstatus.md)
- [`publishEvent()`](https://developer.salesforce.com/docs/service/service-connector-api/references/connector-api-262/service-connector-base-publishevent.md)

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
