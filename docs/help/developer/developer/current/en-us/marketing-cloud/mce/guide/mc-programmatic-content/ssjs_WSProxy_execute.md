---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 1940f9482d8362800ec0ff3bebff36f76ebf4b5df6d74769b738b24276c7ddeb
title: Execute via WSProxy
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/marketing-cloud/mce/guide/mc-programmatic-content/ssjs_WSProxy_execute.md
canonical_url: https://developer.salesforce.com/docs/marketing/marketing-cloud/guide/ssjs_WSProxy_execute.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: b150a4d21b7e19bea76f5d144506e79d503d4746e61ee6fe290ad0e87ccde67d
products:
  - Marketing Cloud Engagement
---
# Execute via WSProxy

Runs a SOAP API Execute request.

## Syntax

`execute(parameters, requestName)`

## Properties

The `execute` method has the properties listed in this table.

| Name          | Type   | Description                                                             |
| ------------- | ------ | ----------------------------------------------------------------------- |
| `parameters`  | Array  | Required. An array of name and value parameters to include in the call. |
| `requestName` | String | Required. The name of the execute request.                              |

## Example

This example calls the `execute` method.

```js
var prox = new Script.Util.WSProxy();
var props = [{ Name: "PARAMETER_NAME", Value: "PARAMETER_VALUE" }];
var data = prox.execute(props, "EXECUTE_REQUEST_NAME");
```

The returned object has three properties: `Status`, `RequestID`, and `Results`. The `Results` array contains properties from the SOAP `ExecuteResponse` items.

```json
{
  "Status": "OK",
  "RequestID": "fb768ddc-6670-4183-8b9d-4f0d5518bb2e",
  "Results": [...]
}
```
