---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 792d84db1fe9df724adc21ffaf14c6d69d2ea43d443ca6f0a636714138ca17f5
title: Improve Performance with the Composite Resource
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-obj-meta-tool/api-tooling/guides/tooling-resources-composite-composite.md
canonical_url: https://developer.salesforce.com/docs/platform/api-tooling/guide/tooling-resources-composite-composite.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 243cd60f12a0c9cc670c700d9188842fb1674f8bf7610296009d434d10cc8bea
products:
  - Salesforce Platform
---

# Improve Performance with the Composite Resource

Use the `/composite` resource to improve the performance of a development tool or app built with Tooling API. This resource executes a series of Tooling API requests in a single call, minimizing the number of round trips needed between the client and server. You can use the output of one request as the input to a subsequent request. The requests’ response bodies and HTTP statuses are returned in a single response body. The entire request counts as a single call toward your API limits. Available in API version 40.0 and later.

For the most current API limit information, see the _Salesforce Developer Limits Quick Reference_. Contractual limits may also apply, as per your Salesforce contract.

The requests in a composite call are called _subrequests_. The subrequests are executed in the context of the same user.

In a subrequest’s body, you specify a reference ID that maps to the subrequest’s response. You can then refer to the ID in the `url` or `body` fields of later subrequests by using a JavaScript-like reference notation.

You can specify whether an error in a subrequest causes the entire composite request to roll back or just the subrequests that depend on it. You can also specify headers for each subrequest.

The following resources support composite.

- All sObject resources (`vXX.X/tooling/sobjects/`)
- The Query resource (`vXX.X/tooling/query/?q=soql`)

**note:** You can have up to 25 subrequests in a single call. Up to five of these subrequests can be query operations.

## Syntax

**URI**: `/vXX.X/composite`

**Formats**: JSON

**HTTP method**: GET (lists other available composite resources), POST

**Authentication**: `Authorization: Bearer token`

**Parameters**: None required

**Request body**: [Composite Request Body](https://developer.salesforce.com/docs/platform/api-tooling/guide/tooling-requests-composite-composite.md)

**Response body**: [Composite Response Body](https://developer.salesforce.com/docs/platform/api-tooling/guide/tooling-responses-composite-composite.md)

## Example

The following composite request body includes five subrequests.

- The first subrequest creates a MetadataContainer.
- The second subrequest creates an ApexClassMember.
- The third subrequest creates a ContainerAsyncRequest and starts the asynchronous deployment process.
- The fourth subrequest gets the created ContainerAsyncRequest.
- The fifth subrequest gets the created MetadataContainer.

The five subrequests count as a single call toward the API limit.



```nolang
{
  "allOrNone":false,
  "compositeRequest":
  [
    {
     "method":"POST",
     "body":{
       "Name":"MetadataContainer Unique Name"
     },
     “url":"/services/data/v40.0/tooling/sobjects/metadatacontainer/",
     "referenceId":"metadatacontainer_reference_id"
    },
    {
     "method":"POST",
     "body":{
       "contententityid":"<ID of an ApexClass you want to update>" ,
       "fullname":"ApexClassMemberUniqueFullName",
       "body":"public class Classtest2test {}",
       "MetadataContainerId":"@{metadatacontainer_reference_id.id}"
     },
     "url":"/services/data/v40.0/tooling/sobjects/apexclassmember/",
     "referenceId":"apexclassmember_reference_id"
    },
    {
     "method":"POST",
     "body":{
       "IsCheckOnly":"false",
       "MetadataContainerId":"@{metadatacontainer_reference_id.id}"
     },
     "url":"/services/data/v40.0/tooling/sobjects/containerasyncrequest/",
     "referenceId":"containerasyncrequest_reference_id"
    },
    {
     "method":"GET",
   "url":"/services/data/v40.0/tooling/sobjects/containerasyncrequest/@{containerasyncrequest_reference_id.id}",
     "referenceId":"containerasyncrequest_GET_reference_id"
    },
    {
     "method":"GET",
     "url":"/services/data/v40.0/tooling/sobjects/metadatacontainer/@{metadatacontainer_reference_id.id}",
     "referenceId":"metadatacontainer_GET_reference_id"
    }
  ]
}
```

- **[Composite Request Body](https://developer.salesforce.com/docs/platform/api-tooling/guide/tooling-requests-composite-composite.md)**


    Describes a collection of subrequests to execute with the `/composite` resource.

- **[Composite Response Body](https://developer.salesforce.com/docs/platform/api-tooling/guide/tooling-responses-composite-composite.md)**


    Describes the result of a `/composite` request.

**See Also**

- [REST API Developer Guide](https://developer.salesforce.com/docs/atlas.en-us.api_rest.meta/api_rest/resources_composite.htm)
