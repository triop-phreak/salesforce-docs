---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 86e0634ac727aa974d3eb05c6e476ab29b6905f8b4912c74733cc34ece17cd3a
title: FunctionInvocationStatus Enum
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-apex/apex-ref/references/v68.0/apex/reference/ns-functions/functioninvocationstatus/apex-enum-functions-functioninvocationstatus.md
canonical_url: https://developer.salesforce.com/docs/platform/apex-ref/references/apex-ref/apex-enum-functions-functioninvocationstatus.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 312651ab2e87b25cfa413bb9f425229e3b76f5e12a3c06fc84bd978e1c8f1eb1
products:
  - Salesforce Platform
---

# FunctionInvocationStatus Enum

Represents the status of a Function invocation.

## Enum Values

The following are the values of the `functions.FunctionInvocationStatus` enum.

|Value|Description|
|-----|-----------|
|`ERROR`|The invocation failed. Check the FunctionInvocation and FunctionInvocationError returned by the invoke call to debug the issue.|
|`PENDING`|The invocation is pending. If the Function is being invoked asynchronously, the invocation is still in the asynch queue.|
|`SUCCESS`|The invocation succeeded. Use `FunctionInvocation.getResponse()` with the FunctionInvocation instance returned by the invoke call to get any response returned by the Function.|

