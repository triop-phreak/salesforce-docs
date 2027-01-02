---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 5f56e28bf87ad7c6c4ea51efc0d7e4022cdf8a235bee88318d5b454b99cea7a1
title: GenericResult
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/service-cloud/service-connector-api/references/v66.0/service-connector-objects-genericresult.md
canonical_url: https://developer.salesforce.com/docs/service/service-connector-api/references/connector-api-260/service-connector-objects-genericresult.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 798f78531fda2b8931946a8110920eeba6505b722a357b68850663a44553f345
products:
  - Service Cloud
---

# GenericResult

Represents a generic result type for a Connector API function.

## Constructor

`new GenericResult(param)`

## Functions Where Used

- [`dial()`](https://developer.salesforce.com/docs/service/service-connector-api/references/connector-api-260/service-connector-interface-dial.md)
- [`logout()`](https://developer.salesforce.com/docs/service/service-connector-api/references/connector-api-260/service-connector-interface-logout.md)
- [`setAgentConfig()`](https://developer.salesforce.com/docs/service/service-connector-api/references/connector-api-260/service-connector-interface-setagentconfig.md)
- [`setAgentStatus()`](https://developer.salesforce.com/docs/service/service-connector-api/references/connector-api-260/service-connector-interface-setagentstatus.md)
- [`publishEvent()`](https://developer.salesforce.com/docs/service/service-connector-api/references/connector-api-260/service-connector-base-publishevent.md)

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
