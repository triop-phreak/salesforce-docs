---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: bf56646d248156800208c91f8a8be6101ff9e8fc3adea17b4ccdde5f0d6f5489
title: GenericResult
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/service-cloud/service-connector-api/references/v63.0/service-connector-objects-genericresult.md
canonical_url: https://developer.salesforce.com/docs/service/service-connector-api/references/connector-api-254/service-connector-objects-genericresult.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: a11dafe9f6a8ce46ff1124297ff58bcd3b3fe53bc44e8bf7652c4faee87c301f
products:
  - Service Cloud
---

# GenericResult

Represents a generic result type for a Connector API function.

## Constructor

`new GenericResult(param)`

## Functions Where Used

- [`dial()`](https://developer.salesforce.com/docs/service/service-connector-api/references/connector-api-254/service-connector-interface-dial.md)
- [`logout()`](https://developer.salesforce.com/docs/service/service-connector-api/references/connector-api-254/service-connector-interface-logout.md)
- [`setAgentConfig()`](https://developer.salesforce.com/docs/service/service-connector-api/references/connector-api-254/service-connector-interface-setagentconfig.md)
- [`setAgentStatus()`](https://developer.salesforce.com/docs/service/service-connector-api/references/connector-api-254/service-connector-interface-setagentstatus.md)
- [`publishEvent()`](https://developer.salesforce.com/docs/service/service-connector-api/references/connector-api-254/service-connector-base-publishevent.md)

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
