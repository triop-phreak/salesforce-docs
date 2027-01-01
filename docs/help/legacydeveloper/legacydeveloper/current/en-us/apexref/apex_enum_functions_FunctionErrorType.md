---
schema_version: "1"
llms_txt: https://docs.salesforce.com/legacydeveloper/llms.txt
id: 09af6976ed416dd3a0c9f05738ee9fac56fde9da50e21bdb372ca580d6d84090
title: FunctionErrorType Enum
collection: legacydeveloper
version: current
locale: en-us
portal_url: https://docs.salesforce.com/legacydeveloper/current/en-us/apexref/apex_enum_functions_FunctionErrorType.md
canonical_url: https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_enum_functions_FunctionErrorType.htm
source_site: developer.salesforce.com
content_type: documentation
content_hash: 6eb2776c7050461a1ef27aac0fff08f93f729d9001cbcb6cd1c50933c72ec66d
description: Represents the error type of FunctionInvocationError.
---
# FunctionErrorType Enum

Represents the error type of FunctionInvocationError.

## Enum Values

These are the values of the functions.FunctionErrorType enum.

| Value | Description |
| --- | --- |
| FUNCTION\_EXCEPTION | A known exception resulting from the Function logic itself. Examples include an exception thrown from the Function code, or an exception thrown from a library or framework the Function uses. |
| RUNTIME\_EXCEPTION | A known exception resulting from the Salesforce Functions runtime. For example, a malformed payload passed to the Function when invoked results in this error type. |
| UNEXPECTED\_FUNCTION\_EXCEPTION | An unknown exception. For example, a network or system-level issue within the Salesforce Functions infrastructure results in this error type. |