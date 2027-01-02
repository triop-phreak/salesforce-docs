---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: fa1c9baa8fec84365cec06deb029d64e0fe8420e41b3cc0a7deb229b270ae7a5
title: Use Compression for Bulk API 2.0 Ingest Responses
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform/api-asynch/guides/api-bulk-v2/datafiles/datafiles-use-compression.md
canonical_url: https://developer.salesforce.com/docs/platform/api-asynch/guide/datafiles-use-compression.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: d9675b0aa5b910d34062e7d97834d0b05a11331dcb243e813abb0dd66b9a52e7
products:
  - Salesforce Platform
---

# Use Compression for Bulk API 2.0 Ingest Responses

For ingest jobs, Bulk API 2.0 can compress the *response body*, which reduces network traffic and improves response time.

Responses are compressed if the client makes a request using the `Accept-Encoding` header, with a value of `gzip`. Bulk API 2.0 compresses the response in gzip format and sends the response to the client with a `Content-Encoding: gzip` *response* header. If a request is made using the `Accept-Encoding` header with a value other than `gzip`, the encoding type is ignored, and the response isn’t compressed.

As an example, if a [Get Job Successful Record Results](https://developer.salesforce.com/docs/platform/api-asynch/reference/get-job-successful-results.md) request is made with the `Accept-Encoding: gzip` header, the response looks something like:

```nolang
HTTP/1.1 200 OK 
Date: Tue, 09 Oct 2012 18:36:45 GMT 
Content-Type: text/csv; charset=UTF-8 
Content-Encoding: gzip 
Transfer-Encoding: chunked

...compressed response body...
```

Bulk API 2.0 follows the HTTP 1.1 standards for response compression, as described in [Using Compression](https://developer.salesforce.com/docs/atlas.en-us.api_rest.meta/api_rest/intro_rest_compression.htm). Most clients automatically support compressed responses. Even though you request a compressed response, the REST framework sometimes doesn’t send back the response in a compressed format. Visit [https://developer.salesforce.com/page/Tools](https://developer.salesforce.com/page/Tools) for more information on particular clients.

