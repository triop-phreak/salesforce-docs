---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: de7b2469cb2fd60d8138d8977538ac894965e3bfad41c39c51a68102a08f8c31
title: REST Resources
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-obj-meta-tool/api-tooling/guides/intro-rest-resources.md
canonical_url: https://developer.salesforce.com/docs/platform/api-tooling/guide/intro-rest-resources.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 7b20cbb3b2931554faf8336628f2959801fa6c70d9392f65530d3063ee46a297
products:
  - Salesforce Platform
---

# REST Resources

REST resources give you access to Tooling API objects. When querying Tooling API objects using REST resources, keep in mind that the user permissions needed for access vary from endpoint to endpoint and from object to object. Check the description of the endpoint and object you want to use to determine user permission requirements for access.

For details on usage, syntax, and authentication, see the _REST API Developer Guide_.

For examples, see [REST Resource Examples](https://developer.salesforce.com/docs/platform/api-tooling/guide/intro-rest-resource-examples.md).

For information on how to minimize the number of round trips between client and server, see [Improve Performance with the Composite Resource](https://developer.salesforce.com/docs/platform/api-tooling/guide/tooling-resources-composite-composite.md#improve-performance-with-the-composite-resource).

## REST Resources Supported by Tooling API

The base URI for each Tooling API REST resource is `https://domain/services/data/V_XX.X/tooling/` where **_domain_** is your org’s My Domain login URL and **_vXX.X_** is the API version number. For example: `https://mydomainname.my.salesforce.com/services/data/v68.0/tooling/`

Tooling API uses these resources.

## `/apexCompileResults/`

Supported methods: POST

Retrieve compilation results for Apex classes and triggers with validation errors. Available in API version 68.0 and later.

For more information, see [Retrieve Compilation Results for Invalid Apex with the apexCompileResults Resource](https://developer.salesforce.com/docs/platform/api-tooling/guide/intro-rest-resources-recompile-invalid-apex.md).

## `/completions?type=`

Supported methods: GET

Retrieves available code completions of the referenced type for Apex system method symbols (`type=apex`). Available in API version 28.0 and later.

Retrieves available code completions of the referenced type for Visualforce markup (`type=visualforce`). Available in API version 38.0 and later.

## `/executeAnonymous/`

Supported methods: GET, POST

Executes Apex code anonymously. Available for GET requests in API version 29.0 and later. Available for POST requests in API version 69.0 and later.

For more information, see [Execute Anonymous Apex with the executeAnonymous Resource](https://developer.salesforce.com/docs/platform/api-tooling/guide/intro-rest-resources-apex-anonymous.md).

## `/query/?q=SOQL_Query_Statement`

Supported methods: GET

Executes a query against an object and returns data that matches the specified criteria. Tooling API exposes objects like EntityDefinition and FieldDefinition that use the external object framework. That is, they don’t exist in the database but are constructed dynamically. Special query rules apply to virtual entities.

If the query result is too large, it’s broken up into batches. The response contains the first batch of results and a query identifier. The identifier can be used in a request to retrieve the next batch.

## `/runTestsAsynchronous/`

Supported methods: POST

Runs Apex and automated flow tests asynchronously. Available for Apex tests in API version 30.0 and later. Available for automated flow tests in API version 65.0 and later.

For more information, see [Run Unit Tests Asynchronously](https://developer.salesforce.com/docs/platform/api-tooling/guide/intro-rest-resources-testing-runner-async.md).

## `/runTestsSynchronous/`

Supported methods: POST

Runs Apex and automated flow tests synchronously. Available for Apex tests in API version 30.0 and later. Available for automated flow tests in API version 65.0 and later.

For more information, see [Run Unit Tests Synchronously](https://developer.salesforce.com/docs/platform/api-tooling/guide/intro-rest-resources-testing-runner-sync.md).

## `/search/?q=SOSL_Search_Statement`

Supported methods: GET

Search for records containing specified values.

## `/sobjects/`

Supported methods: GET

Lists the available Tooling API objects and their metadata.

## `/sobjects/SObjectName/`

Supported methods: GET, POST

Describes the individual metadata for the specified object or creates a record for a given object.

- To retrieve the metadata for the ApexExecutionOverlayAction object, use the GET method.
- To create a ApexExecutionOverlayAction object, use the POST method.

## `/sobjects/SObjectName/describe/`

Supported methods: GET

Completely describes the individual metadata at all levels for the specified object.

For example, use this resource to retrieve the fields, URLs, and child relationships for a Tooling API object.

## `/sobjects/SObjectName/id/`

Supported methods: GET, PATCH, DELETE

Accesses records based on the specified object ID.

Use the GET method to retrieve records or fields, the DELETE method to delete records, and the PATCH method to update records.

## `/sobjects/ApexLog/id/Body/`

Supported methods: GET

Retrieves a raw debug log by ID. Available in API version 28.0 and later.

## `/symbols?category=<builtin, database, or dynamic>`

Supported methods: GET

Retrieves detailed metadata for built-in, custom, packaged, and dynamic Apex types, including classes, interfaces, enums, methods, and triggers. This resource is available in API version 68.0 and later.

For more information, see [Retrieve Apex Type Information with the Symbols Resource (Beta)](https://developer.salesforce.com/docs/platform/api-tooling/guide/intro-rest-resources-apex-symbols.md).

## `/tests/`

Supported methods: GET

Retrieves Apex and automated flow tests. Available in API version 65.0 and later.

For more information, see [Retrieve Unit Tests](https://developer.salesforce.com/docs/platform/api-tooling/guide/intro-rest-resources-testing-discovery.md).
