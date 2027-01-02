---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: da93b81982d3d84e15a909940f5def2bf0d2429cf928b5e7c36a8d4560eeafe2
title: REST Headers for Tooling API
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-obj-meta-tool/api-tooling/references/v68.0/rest-headers/intro-api-tooling-rest-headers.md
canonical_url: https://developer.salesforce.com/docs/platform/api-tooling/references/rest-headers/intro-api-tooling-rest-headers.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 26a6ef084edb73334f7c8ea2d315d90ce2e8c242f7833e2a898d569486f942b0
products:
  - Salesforce Platform
---

# REST Headers for Tooling API

Tooling API provides a subset of the REST headers available in REST API.

Control the behavior of REST requests:

- [Call Options Header](https://developer.salesforce.com/docs/platform/api-rest/guide/headers-calloptions.html)

  Specifies options for the client you’re using to access REST API resources. For example, you can provide a default namespace prefix so that you don’t need to specify the prefix in your code.

- [Limit Info Header](https://developer.salesforce.com/docs/platform/api-rest/guide/headers-api-usage.html)

  This response header is returned in each request to REST API (except for calls to the Versions URI, `/`, which do not count towards your org’s limit). You can use the information to monitor API limits.

- [Package Version Header](https://developer.salesforce.com/docs/platform/api-rest/guide/headers-packageversion.html)

  Specifies the version of each package referenced by a client. A package version is a number that identifies the set of components and behavior contained in a package. This header can also be used to specify a package version when making calls to an Apex REST web service.

- [Query Options Header](https://developer.salesforce.com/docs/platform/api-rest/guide/headers-queryoptions.html)

  Specifies options used in a query, such as the query results batch size. Use this request header with the Query resource.
