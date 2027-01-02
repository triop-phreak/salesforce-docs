---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: e9d431ca5af2c4657f79987eb92c3b2b8f8fa22c06e40c98422d30b19c17f370
title: REST Overview for Working with the Tooling API
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-obj-meta-tool/api-tooling/guides/intro-rest-overview.md
canonical_url: https://developer.salesforce.com/docs/platform/api-tooling/guide/intro-rest-overview.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 0355b8e4c3ec4742b45964a895abe031e5458059021b4748736cffe1eddf42d5
products:
  - Salesforce Platform
---

# REST Overview for Working with the Tooling API

Use REST if you’re using a language that isn’t strongly typed, like JavaScript.

For details on usage, syntax, and authentication, see the _REST API Developer Guide_.

- **[REST Resources](https://developer.salesforce.com/docs/platform/api-tooling/guide/intro-rest-resources.md)**

  REST resources give you access to Tooling API objects. When querying Tooling API objects using REST resources, keep in mind that the user permissions needed for access vary from endpoint to endpoint and from object to object. Check the description of the endpoint and object you want to use to determine user permission requirements for access.

- **[REST Resources for Unit Testing](https://developer.salesforce.com/docs/platform/api-tooling/guide/intro-rest-resources-testing.md)**

  Retrieve and execute Apex and flow tests in one place. Get a complete view of your tests by using the Test Discovery API. Execute tests asynchronously or synchronously by using the Test Runner API. These APIs are both Tooling API REST resources.

- **[REST Resource Examples](https://developer.salesforce.com/docs/platform/api-tooling/guide/intro-rest-resource-examples.md)**

  Robust examples using REST resources in the Tooling API.

- **[REST Headers](https://developer.salesforce.com/docs/platform/api-tooling/guide/intro-rest-headers.md)**

  Use REST if you’re using a language that isn’t strongly typed, like JavaScript.

- **[REST Header Examples](https://developer.salesforce.com/docs/platform/api-tooling/guide/intro-rest-header-examples.md)**

  Use these examples to understand REST headers.

- **[Improve Performance with the Composite Resource](https://developer.salesforce.com/docs/platform/api-tooling/guide/tooling-resources-composite-composite.md)**

  Use the `/composite` resource to improve the performance of a development tool or app built with Tooling API. This resource executes a series of Tooling API requests in a single call, minimizing the number of round trips needed between the client and server. You can use the output of one request as the input to a subsequent request. The requests’ response bodies and HTTP statuses are returned in a single response body. The entire request counts as a single call toward your API limits. Available in API version 40.0 and later.

- **[Retrieve Compilation Results for Invalid Apex with the apexCompileResults Resource](https://developer.salesforce.com/docs/platform/api-tooling/guide/intro-rest-resources-recompile-invalid-apex.md)**

  Retrieve compilation results for Apex classes and triggers with validation errors. Routinely monitoring results allows you to detect and respond to compilation issues. Available in API version 68.0 and later. This resource requires the Author Apex org permission.

- **[Retrieve Apex Type Information with the Symbols Resource (Beta)](https://developer.salesforce.com/docs/platform/api-tooling/guide/intro-rest-resources-apex-symbols.md)**

  Use the Apex Symbol API to retrieve detailed metadata for built-in, custom, packaged, and dynamic Apex types, including classes, interfaces, enums, methods, and triggers. Available in API version 68.0 and later. This resource requires the Author Apex org permission and the View Setup user permission.

**See Also**

- [Tooling API Objects](https://developer.salesforce.com/docs/platform/api-tooling/references/tooling-objects/reference-objects-list.html)
- [REST API Developer Guide](https://developer.salesforce.com/docs/atlas.en-us.api_rest.meta/api_rest/)
