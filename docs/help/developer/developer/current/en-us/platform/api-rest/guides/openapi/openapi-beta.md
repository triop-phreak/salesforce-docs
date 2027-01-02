---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 855785db57d72b6dc18d573a3d52177f92857afa6b9a74cc50469c8aba5ec2b3
title: Generating an OpenAPI 3.0 Document for sObjects REST API (Beta)
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform/api-rest/guides/openapi/openapi-beta.md
canonical_url: https://developer.salesforce.com/docs/platform/api-rest/guide/openapi-beta.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 9aceea8f7bdefd39254361c62e4fe34f872dbdcf6da74fe9b655abddc716abc7
products:
  - Salesforce Platform
---

# Generating an OpenAPI 3.0 Document for sObjects REST API (Beta)

You can generate an OpenAPI document for sObjects REST API using this opt-in beta feature. The OpenAPI document represents sObject REST API resources that reflect your customizations and configurations.

**note:** This feature is a Beta Service. Customer may opt to try such Beta Service in its sole discretion. Any use of the Beta Service is subject to the applicable Beta Services Terms provided at [Agreements and Terms](https://www.salesforce.com/company/legal/agreements).

## Supported Editions

This beta feature is available to all editions, sandboxes, and scratch orgs that have API Enabled.

## About the Document

The OpenAPI document adheres to Version 3.0 of the OpenAPI Specification. For more information, see [https://www.openapis.org](https://www.openapis.org).

**note:** This beta OpenAPI document is subject to change. Don’t build production integrations based on this OpenAPI document.

## What the OpenAPI Document Covers

You can retrieve, create, and update object data with REST API resources that this OpenAPI document describes.

- `/sobjects`

  - Lists the available objects and their metadata for your data. Provides the organization encoding, and the maximum batch size permitted in queries.
  - See [Describe Global](https://developer.salesforce.com/docs/atlas.en-us.api_rest.meta/api_rest/resources_describeGlobal.htm).

- `/sobjects/{sObject}`

  - Describes the individual metadata for the specified object. Can create an object record. For example, retrieve the metadata for the Account object using the GET method or create an Account object using the POST method. Generates a list of all accessible sObjects in your org and adds them to the components section of the OpenAPI spec.
  - See [sObject Basic Information](https://developer.salesforce.com/docs/atlas.en-us.api_rest.meta/api_rest/resources_sobject_basic_info.htm).

- `/sobjects/{sObject}/describe`

  - Describes the individual metadata at all levels for sObjects
  - See [sObject Describe](https://developer.salesforce.com/docs/atlas.en-us.api_rest.meta/api_rest/resources_sobject_describe.htm).

- `/sobjects/{sObject}/{id}`

  - Accesses records based on the specified object ID. Retrieves, updates, or deletes records. Can retrieve field values. Use the GET method to retrieve records or fields, the DELETE method to delete records, and the PATCH method to update records. Generates a list of all accessible sObjects in your org and adds them to the components section of the OpenAPI spec.
  - See [sObject Rows](https://developer.salesforce.com/docs/atlas.en-us.api_rest.meta/api_rest/resources_sobject_retrieve.htm).

- `/query`

  - Retrieves records using a SOQL query.
  - See [Execute the Specified SOQL Query](https://developer.salesforce.com/docs/atlas.en-us.api_rest.meta/api_rest/resources_query.htm).

- `/query/queryLocator`

  - Retrieves the next batch of records from a SOQL query using a query locator.
  - See [Query More Results](https://developer.salesforce.com/docs/atlas.en-us.api_rest.meta/api_rest/resources_query.htm).

- `/sobjects/{sObject}/updated`

  - Retrieves the list of individual updated records within the timespan for sObjects
  - See [Get a List of Updated Records Within a Given Timeframe](https://developer.salesforce.com/docs/platform/api-rest/do-me/dome-get-updated.md).

- `/sobjects/{sObject}/deleted`

  - Retrieves the list of individual deleted records within the timespan for sObjects
  - See [sObject Get Deleted](https://developer.salesforce.com/docs/platform/api-rest/resources/resources-getdeleted.md).

- `/sobjects/{sObject}/{id}/{blobField}`

  - Retrieves the specified blob field from an individual record and returns it as binary data
  - See [sObject Blob Get](https://developer.salesforce.com/docs/platform/api-rest/resources/resources-sobject-blob-retrieve.md).

- `/async/specifications/oas3`

  - Use with a GET HTTP method to retrieve all valid resource URIs.

**note:** Use the wildcard character \* to match single URI path segments or the remaining path when it’s used at the end of a URI. For example, `/sobjects/{sObject}/*` retrieves all data and metadata for the specified sObject.

## Enabling the Beta

To enable this beta, follow these steps. You must have either the Modify All Data or the Customize Application permission.

1.  From Setup, in the Quick Find box, enter `User Interface`, and then select **User Interface**.
2.  On the User Interface page, select **Enable Salesforce Platform REST API, OpenAPI Spec Generation (Beta)**.

    **note:** Selecting this item asserts that you accept the Beta Services Terms provided at the [Agreements and Terms](https://www.salesforce.com/company/legal/agreements).

## Generate an OpenAPI Document

To generate the OpenAPI document, send a POST request to `https://MyDomainName.my.salesforce.com/services/data/vXX.X/async/specifications/oas3`. The API version XX.X must be the latest version. The request body must be:

```json
{
  "resources": [selectors]
}
```

To get all resources, use a quoted asterisk ("\*") as a selector.

```json
{
  "resources": ["*"]
}
```

To get specific sections of the OpenAPI document, use one or more quoted targeted selectors:

- `"/sobjects"`
- `"/sobjects/{sObject}"`
- `"/sobjects/{sObject}/{id}"`
- `"/sobjects/{sObject}/deleted"`
- `"/sobjects/{sObject}/describe"`
- `"/sobjects/{sObject}/{id}/{blobField}"`

**note:** - {blobField}, {id}, and {sObject} must be entered literally. They aren’t variables.
- Don’t add trailing slashes at the end of a selector, For example, `"/sobjects/"` retrieves nothing.
- If the `*` selector is used, no other selectors are allowed. This selector can’t be combined with any other selectors and must be used exactly as shown.
- The API version in the POST and GET requests and in the resource body must be the latest version.

For example:

```json
{
  "resources": [
    "/sobjects/{sObject}",
    "/sobjects/{sObject}/{id}",
    "/sobjects/{sObject}/deleted",
    "/sobjects/{sObject}/describe",
    "/sobjects/{sObject}/{id}/{blobField}"
  ]
}
```

To reduce the size of the OpenAPI document, add the sObject filter to the request body. For example, to generate resources for Account and Contact sObjects only:

```json
{
  "resources": [
    "/sobjects/{sObject}",
    "/sobjects/{sObject}/{id}",
    "/sobjects/{sObject}/deleted",
    "/sobjects/{sObject}/describe",
    "/sobjects/{sObject}/{id}/{blobField}"
  ],
  "sobjects": {
    "include": ["Account", "Contact"]
  }
}
```

A successful POST request returns a JSON response body containing a URI to view the details page and a URI to get the OpenAPI document. The URIs contain a locator ID. In this example, the locator ID is NTByUjAwMDAwMDAwMDBh.

```nolang
HTTP/1.1 202 Accepted
{ "results" : "/v68.0/async/specifications/oas3/NTByUjAwMDAwMDAwMDBh/results",
"details" : "/v68.0/async/specifications/oas3/NTByUjAwMDAwMDAwMDBh"}
```

If the server encounters errors processing the request, it reports a “Failed” status and returns a 4xx or 5xx status.

## View the Details Page

You can check the status of your request to generate an OpenAPI document and view other information from the details page. This is an example details page.

```json
{
	"name" : "OAS3",
	"apiTaskStatus" : "INPROGRESS",
	"errors" : [],
	"createdById" : "005xxxxxxxxxxxx",
	"version" : 68.0
	}
```

To view the details page, send a GET request using this URL.

```nolang
https://MyDomainName.my.salesforce.com/services/data/vXX.X/​async/​specifications/​oas3/​locatorID
```

For example:

```nolang
https://MyDomainName.my.salesforce.com/services/data/vXX.X/​async/​specifications/​oas3/​NTByUjAwMDAwMDAwMDBh
```

The API version in the GET request must be the latest version.

## View the OpenAPI Document

To view the OpenAPI document for the target sObjects, sent a GET request using this URL.

```nolang
https://MyDomainName.my.salesforce.com/services/data/vXX.X/​async/​specifications/​oas3/​locatorID/results
```

For example:

```nolang
https://MyDomainName.my.salesforce.com/services/data/vXX.X/​async/​specifications/​oas3/​NTByUjAwMDAwMDAwMDBh/results
```

The server responds with the OpenAPI document. For example:

```nolang

HTTP/1.1 200 OK{
  "openapi": "3.0.1",
  "info": {
      "title": "Lightning Platform REST API",
      "description": "REST API provides you with programmatic access to your data in Salesforce.
                      The flexibility and scalability of REST API make it an excellent choice for integrating Salesforce into your applications
                      and for performing complex operations on a large scale. You can use REST API tools to create, manipulate,
                      and search data in Salesforce by sending HTTP requests to endpoints in Salesforce.
                      Depending on where you send requests, you access and operate on different pieces of information, called resources.
                      Resources include records, query results, metadata, and more. ",
      "version": "68.0
  },
  "servers": [
      ...
  ],
  "security": [
      ...
  ],
  "paths": {
      "/sobjects": { ... },
      "/sobjects/{sObject}": { ... },
      "/sobjects/{sObject}/{id}": { ... },
      "/sobjects/{sObject}/deleted": { ... },
      "/sobjects/{sObject}/describe": { ... },
      "/sobjects/{sObject}/{id}/{blobField}": { ... }
  },
  "components": {
      ...
  }
}

```

If you select a resource that doesn’t match any of the supported resources, or you select a resource that you don’t have permissions to access, the request doesn’t fail but the OpenAPI document won’t contain that resource. Also, the resource’s path won’t be visible in the OpenAPI document.

After the OpenAPI document is generated, you can retrieve the OpenAPI document again by using the same locator ID for 48 hours. After 48 hours, using that locator ID results in a 404 (Not Found) error.

## Giving Feedback

To give us your feedback, log in to [Trailhead](https://trailhead.salesforce.com/) and then join the [OpenAPI Specs for Salesforce REST APIs Trailblazer Community](https://trailhead.salesforce.com/trailblazer-community/groups/0F94S000000H1LF?tab=discussion).

Your feedback is valuable and can help us find existing problems and inspire future change. We’re looking for general impressions, improvement suggestions, bugs, and feedback about how well this OpenAPI document aligns with your OpenAPI use cases.
