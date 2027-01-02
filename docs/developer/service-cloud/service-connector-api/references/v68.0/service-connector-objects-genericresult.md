---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 15352fc9b7450ef08d2f9cfb695785c22fb56d8752e811a364a1960716cf3fa3
title: GenericResult
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/service-cloud/service-connector-api/references/v68.0/service-connector-objects-genericresult.md
canonical_url: https://developer.salesforce.com/docs/service/service-connector-api/references/connector-api/service-connector-objects-genericresult.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: a930e914a8cdd93bd588b4cf00590bdad14d368cca59250230573b8704facde2
products:
  - Service Cloud
---

# GenericResult

Represents a generic result type for a Connector API function.

## Constructor

`new GenericResult(param)`

## Functions Where Used

- [`dial()`](https://developer.salesforce.com/docs/service/service-connector-api/references/connector-api/service-connector-interface-dial.md)
- [`logout()`](https://developer.salesforce.com/docs/service/service-connector-api/references/connector-api/service-connector-interface-logout.md)
- [`setAgentConfig()`](https://developer.salesforce.com/docs/service/service-connector-api/references/connector-api/service-connector-interface-setagentconfig.md)
- [`setAgentStatus()`](https://developer.salesforce.com/docs/service/service-connector-api/references/connector-api/service-connector-interface-setagentstatus.md)
- [`publishEvent()`](https://developer.salesforce.com/docs/service/service-connector-api/references/connector-api/service-connector-base-publishevent.md)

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
