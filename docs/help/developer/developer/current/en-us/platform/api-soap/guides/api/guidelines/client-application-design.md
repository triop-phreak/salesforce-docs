---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 09b65a57fd95cb56c2414b772b6a10bb5d6b3b65212808a4857f5c0a006ec32f
title: Client Application Design
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform/api-soap/guides/api/guidelines/client-application-design.md
canonical_url: https://developer.salesforce.com/docs/platform/api/guide/client-application-design.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: b4ace1adef20de11b13d774e09db8596f3c40c00b6594a06acb26c3ea5b10a80
products:
  - Salesforce Platform
---

# Client Application Design

Although the Bulk API 2.0 is the best choice for loading large numbers of records, you can also use the SOAP-based API. There are many ways you can design your application to improve the speed of data loads:

- **Use persistent connections.** Opening a socket takes time, mostly when opening a socket stems from the SSL/TLS negotiation. Without SSL or TLS, the API request would not be secure. Included in the HTTP 1.1 specification is support for reusing sockets among requests (persistent connections) instead of having to re-open a socket per request as in HTTP 1.0. Whether your client supports persistent connections depends on the SOAP stack you are using. By default, .NET uses persistent connections. If you change the configuration to use the Apache http-commons libraries, your client will be compliant with the HTTP 1.1 specification and use persistent connections.

  For information about HTTP 1.1, see [http://www.w3.org/Protocols/rfc2616/rfc2616-sec8.html#sec8.1](http://www.w3.org/Protocols/rfc2616/rfc2616-sec8.html#sec8.1).

* **Minimize the number of requests.** There is some processing associated with each request, so to save time your client should batch as many records per request as possible. Set batchSize to the limit of 2,000. If that is not the most efficient batch size, the API will change it. For more information about setting batch sizes, see [QueryOptions](https://developer.salesforce.com/docs/platform/api/header/sforce-api-header-queryoptions.md).
* **Minimize the size of the requests.** Your client application should send as many records per request as possible, but it should also send as small a request as possible to reduce network transmission time. To minimize the request size, use compression on both the request and the response. Gzip is the most popular type of compression, and there are multiple posts on the community boards at the [Lightning Platform Developer Boards](http://community.salesforce.com/sforce?category.id=developers) that describe how to implement compression with different SOAP stacks. The full Gzip analysis and discussion is available at Simon Fell's blog: [http://www.pocketsoap.com/weblog/2005/12/1583.html](http://www.pocketsoap.com/weblog/2005/12/1583.html).
* **Do Not Design a Multi-Threaded Client Application.** Multi-threading is not allowed for a single client application using the SOAP-based API.
