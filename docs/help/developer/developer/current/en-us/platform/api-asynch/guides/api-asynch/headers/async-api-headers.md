---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: b267231e5a60241dc8a3eff7a2bc2f5bc9238ff3118c21e796461810f5bb8df7
title: Headers
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform/api-asynch/guides/api-asynch/headers/async-api-headers.md
canonical_url: https://developer.salesforce.com/docs/platform/api-asynch/guide/async-api-headers.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 927aa0b2fec26febfb355eb77ba4fab8dee84c4d8ec253dfc4d6a4d455a52e78
products:
  - Salesforce Platform
---

# Headers

These are the custom HTTP request and response headers that are used for Bulk API.

- **[Content Type Header](https://developer.salesforce.com/docs/platform/api-asynch/guide/async-api-headers-content-type.md)**


    Use the Content Type header to specify the format for your request and response. Set the value of this header to match the `contentType` of the job you’re working with.

- **[Authorization and Session Headers](https://developer.salesforce.com/docs/platform/api-asynch/basics/asynch-api-basics-session-header.md)**


    Use `Authorization` or `X-SFDC-Session` to authenticate requests. For DPoP-bound access tokens, use `Authorization` with a `DPoP` header.

- **[Batch Retry Header](https://developer.salesforce.com/docs/platform/api-asynch/guide/async-api-headers-disable-batch-retry.md)**


    Use `Sforce-Disable-Batch-Retry` to disable retries on unfinished batches.

- **[Line Ending Header](https://developer.salesforce.com/docs/platform/api-asynch/guide/async-api-headers-line-ending.md)**


    Use `Sforce-Line-Ending` to optionally specify line break types.

- **[Warning Header](https://developer.salesforce.com/docs/platform/api-asynch/guide/async-api-headers-warning-header.md)**


    This header is returned if there are warnings, such as the use of a deprecated version of the API.

- **[Sforce Call Options Header](https://developer.salesforce.com/docs/platform/api-asynch/guide/async-api-headers-sforce-call-options.md)**


    Use the Sforce Call Options header to specify client-specific options when accessing Bulk API resources.
