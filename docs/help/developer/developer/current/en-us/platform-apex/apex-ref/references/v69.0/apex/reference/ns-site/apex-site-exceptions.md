---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 9e185b6fcfc0ef3f14c10abc8f446d533cf11c7b4f41fe5242fa8000d65f6430
title: Site Exceptions
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-apex/apex-ref/references/v69.0/apex/reference/ns-site/apex-site-exceptions.md
canonical_url: https://developer.salesforce.com/docs/platform/apex-ref/references/apex-ref/apex-site-exceptions.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 46a777352d3d1b6618ee6a0128c01daa6321b26983936f9da3bad1ed729c6f83
products:
  - Salesforce Platform
---

# Site Exceptions

The `Site` namespace contains an exception class.

All exception classes support built-in methods for returning the error message and exception type. See [Exception Class and Built-In Exceptions](https://developer.salesforce.com/docs/platform/apex-ref/references/ns-system/exception/apex-classes-exception-methods.md).

The `Site` namespace contains this exception:

|Exception|Description|Methods|
|---------|-----------|-------|
|`Site.ExternalUserCreateException`|Unable to create external user|Use the `String getMessage()` to get the error message and write it to debug log.<br/>Use `List<String> getDisplayMessages()` to get a list of errors displayed to the end user.<br/>This exception can’t be subclassed or thrown in code.|

