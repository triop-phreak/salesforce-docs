---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: c11d0625640b694c8917aa168118b1e936fce5c0a7d1b2d876c980cfe56f6cd2
title: FunctionErrorType Enum
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-apex/apex-ref/references/v69.0/apex/reference/ns-functions/functionerrortype/apex-enum-functions-functionerrortype.md
canonical_url: https://developer.salesforce.com/docs/platform/apex-ref/references/apex-ref/apex-enum-functions-functionerrortype.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: c1b295aae1981c29fbb35ba6495d2b6cbc3fc03f6dda2520b6d5472d422abebd
products:
  - Salesforce Platform
---

# FunctionErrorType Enum

Represents the error type of FunctionInvocationError.

## Enum Values

These are the values of the `functions.FunctionErrorType` enum.

|Value|Description|
|-----|-----------|
|`FUNCTION_EXCEPTION`|A known exception resulting from the Function logic itself. Examples include an exception thrown from the Function code, or an exception thrown from a library or framework the Function uses.|
|`RUNTIME_EXCEPTION`|A known exception resulting from the Salesforce Functions runtime. For example, a malformed payload passed to the Function when invoked results in this error type.|
|`UNEXPECTED_FUNCTION_EXCEPTION`|An unknown exception. For example, a network or system-level issue within the Salesforce Functions infrastructure results in this error type.|

