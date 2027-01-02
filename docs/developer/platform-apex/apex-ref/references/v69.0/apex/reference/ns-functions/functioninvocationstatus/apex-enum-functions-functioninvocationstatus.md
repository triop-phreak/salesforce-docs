---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: c1cfa167511d94c3bbe5eece8216f06c54f6ff4460747f6a7cbbe51ad95c0710
title: FunctionInvocationStatus Enum
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-apex/apex-ref/references/v69.0/apex/reference/ns-functions/functioninvocationstatus/apex-enum-functions-functioninvocationstatus.md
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

