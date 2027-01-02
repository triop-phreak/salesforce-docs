---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: afdedac5a5c0ed26239f213d5ed6755f0472f5ed16d9b643b36c9df290b81a4a
title: Send Multiple Requests Using Composite
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform/api-rest/guides/resources/resources-composite-composite-post.md
canonical_url: https://developer.salesforce.com/docs/platform/api-rest/guide/resources-composite-composite-post.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: d82619380d84595087a47f0d5846e6ded727bf832f8ce9ea736ff292e6619818
products:
  - Salesforce Platform
---

# Send Multiple Requests Using Composite

Executes a series of REST API requests in a single call. You can use the output of one request as the input to a subsequent request. The response bodies and HTTP statuses of the requests are returned in a single response body. The entire series of requests counts as a single call toward your API limits.

**note:** The sObject Blob Get and sObject Rich Text Image Get APIs return binary data. These APIs aren’t supported in a Composite API request.

The requests in a composite call are called subrequests. All subrequests are executed in the context of the same user. In a subrequest’s body, you specify a reference ID that maps to the subrequest’s response. You can then refer to the ID in the `url` or `body` fields of later subrequests by using a JavaScript-like reference notation.

For example, the following composite request body includes two subrequests. The first creates an account and designates the output as `refAccount`. The second creates a contact parented under the new account by referencing `refAccount` in the subrequest body.

```nolang
{
"compositeRequest" : [{
  "method" : "POST",
  "url" : "/services/data/v68.0/sobjects/Account",
  "referenceId" : "refAccount",
  "body" : { "Name" : "Sample Account" }
  },{
  "method" : "POST",
  "url" : "/services/data/v68.0/sobjects/Contact",
  "referenceId" : "refContact",
  "body" : { 
    "LastName" : "Sample Contact",
    "AccountId" : "@{refAccount.id}"
    }
  }]
}
```

You can specify whether an error in a subrequest causes the whole composite request to roll back or just the subrequests that depend on it. You can also specify headers for each subrequest.

Composite is supported for the following resources.

-   All sObject resources (`/services/data/vXX.X/sobjects/`), including [sObject Rows by External ID](https://developer.salesforce.com/docs/platform/api-rest/guide/resources-sobject-upsert.md) and excluding [sObject Blob Get](https://developer.salesforce.com/docs/platform/api-rest/guide/resources-sobject-blob-retrieve.md)
-   The Query resource (`/services/data/vXX.X/query/?q=soql`)
-   The QueryAll resource (`/services/data/vXX.X/queryAll/?q=soql`)
-   The sObject Collections resource (`/services/data/vXX.X/composite/sobjects`). Available in API version 43.0 and later.

**note:** You can have up to 25 subrequests in a single call. Up to 5 of these subrequests can be sObject Collections or query operations, including Query and QueryAll requests.

## Syntax

**URI:** `/services/data/vXX.X/composite`

**Formats:** JSON

**HTTP method:** POST

**Authentication:** `Authorization: Bearer token`

**Parameters:** None required

**Request body:** [Composite Request Body](https://developer.salesforce.com/docs/platform/api-rest/guide/requests-composite.md)

**Response body:** [Composite Response Body](https://developer.salesforce.com/docs/platform/api-rest/guide/responses-composite.md)

## Example

For examples of using the Composite resource, see [Execute Dependent Requests in a Single API Call](https://developer.salesforce.com/docs/platform/api-rest/do-me/dome-composite-record-manipulation.md) and [Update an Account, Create a Contact, and Link Them with a Junction Object](https://developer.salesforce.com/docs/platform/api-rest/do-me/dome-composite-junction-object.md).

-   **[Composite Subrequest Result](https://developer.salesforce.com/docs/platform/api-rest/guide/resources-composite-subrequest-result.md)**  


    The composite subrequest result describes the result for a subrequest.


