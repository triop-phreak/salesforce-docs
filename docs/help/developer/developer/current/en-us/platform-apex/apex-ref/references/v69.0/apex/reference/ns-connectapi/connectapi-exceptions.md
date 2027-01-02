---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: bf45266fae445146ff12893a8d2932cf629ec9f9e410750469463f1061f1dce5
title: ConnectApi Exceptions
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-apex/apex-ref/references/v69.0/apex/reference/ns-connectapi/connectapi-exceptions.md
canonical_url: https://developer.salesforce.com/docs/platform/apex-ref/references/apex-ref/connectapi-exceptions.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 36b9bbe6cd2c8368a4acad837e5176764116700c94495a2b4a538c309482ff0e
products:
  - Salesforce Platform
---

# `ConnectApi` Exceptions

The `ConnectApi` namespace contains exception classes.

All exceptions classes support built-in methods for returning the error message and exception type. See [Exception Class and Built-In Exceptions](https://developer.salesforce.com/docs/platform/apex-ref/references/ns-system/exception/apex-classes-exception-methods.md).

The `ConnectApi` namespace contains these exceptions:

|Exception|Description|
|---------|-----------|
|`ConnectApi.ConnectApiException`|Any logic error in the way your application is utilizing `ConnectApi` code. This is equivalent to receiving a 400 error from Connect REST API.|
|`ConnectApi.NotFoundException`|Any issues with the specified resource being found. This is equivalent to receiving a 404 error from Connect REST API.|
|`ConnectApi.RateLimitException`|When you exceed the rate limit. This is equivalent to receiving a 503 Service Unavailable error from Connect REST API.|

