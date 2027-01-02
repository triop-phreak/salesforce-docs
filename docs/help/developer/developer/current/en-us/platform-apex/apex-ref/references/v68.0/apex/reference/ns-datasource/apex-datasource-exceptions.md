---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 623fb470ac32d2ac106350db08b74780f2700ae8f29a90350e463174b9fa6ad3
title: DataSource Exceptions
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-apex/apex-ref/references/v68.0/apex/reference/ns-datasource/apex-datasource-exceptions.md
canonical_url: https://developer.salesforce.com/docs/platform/apex-ref/references/apex-ref/apex-datasource-exceptions.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: c22e3960f520cdec364a49e3bbfed090880c50b75f987f508b5433bdce6546d4
products:
  - Salesforce Platform
---

# DataSource Exceptions

The `DataSource` namespace contains exception classes.

All exception classes support built-in methods for returning the error message and exception type. See [Exception Class and Built-In Exceptions](https://developer.salesforce.com/docs/platform/apex-ref/references/ns-system/exception/apex-classes-exception-methods.md).

The `DataSource` namespace contains these exceptions.

|Exception|Description|Methods|
|---------|-----------|-------|
|`DataSource.​DataSource​Exception`|Throw this exception to indicate that an error occurred while communicating with an external data source.|To get the error message and write it to debug log, use the `String getMessage()`.|
|`DataSource.OAuthTokenExpiredException`|Throw this exception to indicate that an OAuth token has expired. The system then attempts to refresh the token automatically and restart the query, search, or sync operation.|To get the error message and write it to debug log, use the `String getMessage()`.|

