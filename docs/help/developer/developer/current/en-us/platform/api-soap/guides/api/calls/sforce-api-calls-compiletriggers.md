---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: bf214b2e92c76ae08d0bec7d02e3806a82a44ca1584203829edf287beaf6f663
title: compileTriggers()
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform/api-soap/guides/api/calls/sforce-api-calls-compiletriggers.md
canonical_url: https://developer.salesforce.com/docs/platform/api/guide/sforce-api-calls-compiletriggers.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 5ef25831d4ff9e01f2e8774c79fb4940251b95a26bc89c3b0143b8c79babbd3e
products:
  - Salesforce Platform
---

# `compileTriggers()`

Compile your Apex triggers in Developer Edition or sandbox organizations.

## Syntax

```java
CompileTriggerResult[] = compileTriggers(string[] triggerList);
```

## Usage

Use this call to compile the specified Apex triggers in your Developer Edition or sandbox organization. Production organizations must use [`compileAndTest()`](https://developer.salesforce.com/docs/platform/api/guide/sforce-api-calls-compileandtest.md).

This call supports the [DebuggingHeader](https://developer.salesforce.com/docs/platform/api/header/sforce-api-header-debuggingheader.md) and the [SessionHeader](https://developer.salesforce.com/docs/platform/api/header/sforce-api-header-sessionheader.md).

## Arguments

| Name      | Type                                                                                                                                 | Description                                                                                                              |
| --------- | ------------------------------------------------------------------------------------------------------------------------------------ | ------------------------------------------------------------------------------------------------------------------------ |
| `scripts` | [string](https://developer.salesforce.com/docs/atlas.en-us.object_reference.meta/object_reference/primitive_data_types.htm#i1435116) | A request that includes the Apex trigger or triggers and the values for any fields that need to be set for this request. |

## Response

See [CompileTriggerResult](https://developer.salesforce.com/docs/platform/api/guide/sforce-api-calls-compileandtest-result.md).
