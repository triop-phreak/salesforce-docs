---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: f9fa744d2d086af430ca825fe8fecd8013ea4eb6dfef5c0675dd6ece7bdbbb92
title: executeanonymous()
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform/api-soap/guides/api/calls/sforce-api-calls-executeanonymous.md
canonical_url: https://developer.salesforce.com/docs/platform/api/guide/sforce-api-calls-executeanonymous.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 25be1c495452c65d6196bd3773de30a17bcb2acbc5bb342444f2e90427823b95
products:
  - Salesforce Platform
---

# `executeanonymous()`

Executes a block of Apex.

## Syntax

```java
ExecuteAnonymousResult[] = binding.executeanonymous(string apexcode);
```

## Usage

Use this call to execute an anonymous block of Apex. This call can be executed from AJAX.

This call supports the API [DebuggingHeader](https://developer.salesforce.com/docs/platform/api/header/sforce-api-header-debuggingheader.md) and [SessionHeader](https://developer.salesforce.com/docs/platform/api/header/sforce-api-header-sessionheader.md).

If a component in an unmanaged or unlocked package with restricted API access issues this call, Salesforce blocks the request.

Salesforce blocks all `executeanonymous()` requests from components in managed packages. See [Block Execute Anonymous from Managed Packages (Release Update)](https://help.salesforce.com/s/articleView?id=release-notes.rn_apex_block_exec_anon_ru.htm&type=5).

Apex classes and triggers saved (compiled) using API version 15.0 and higher produce a runtime error if you assign a String value that is too long for the field.

## Arguments

| Name       | Type                                                                                                                                 | Description      |
| ---------- | ------------------------------------------------------------------------------------------------------------------------------------ | ---------------- |
| `apexcode` | [string](https://developer.salesforce.com/docs/atlas.en-us.object_reference.meta/object_reference/primitive_data_types.htm#i1435116) | A block of Apex. |

## Response

[ExecuteAnonymousResult](https://developer.salesforce.com/docs/platform/api/guide/sforce-api-calls-executeanonymous-result.md)[]
