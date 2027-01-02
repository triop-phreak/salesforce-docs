---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 947694127a9022b4f5e9bb49d5d4165121fa64f53478de4b8926a6974d9575eb
title: Use Compression for Responses
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform/api-asynch/guides/api-asynch/planning/asynch-api-planning-compression.md
canonical_url: https://developer.salesforce.com/docs/platform/api-asynch/guide/asynch-api-planning-compression.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: e667f0a9b35c8b9edc62d5b19f99ec9e7e3dc1e1eaa11a370c6c41d0d0160e00
products:
  - Salesforce Platform
---

# Use Compression for Responses

In API version 27.0 and later, Bulk API can compress response data which reduces network traffic and improves response time.

Responses are compressed if the client makes a request using the `Accept-Encoding` header, with a value of `gzip`. Bulk API compresses the response in gzip format and sends the response to the client with a `Content-Encoding: gzip` response header. If a request is made using the `Accept-Encoding` header with a value other than `gzip`, the encoding type is ignored, and the response is not compressed.

As an example, if a [Batch Results](https://developer.salesforce.com/docs/platform/api-asynch/batches/asynch-api-batches-get-results.md) request is made with the `Accept-Encoding: gzip` header, the response looks something like:

```nolang
HTTP/1.1 200 OK 
Date: Tue, 09 Oct 2012 18:36:45 GMT 
Content-Type: text/csv; charset=UTF-8 
Content-Encoding: gzip 
Transfer-Encoding: chunked

...compressed response body...
```

Bulk API follows the HTTP 1.1 standards for response compression. Most clients automatically support compressed responses. Visit [https://developer.salesforce.com/page/Tools](https://developer.salesforce.com/page/Tools) for more information on particular clients.

