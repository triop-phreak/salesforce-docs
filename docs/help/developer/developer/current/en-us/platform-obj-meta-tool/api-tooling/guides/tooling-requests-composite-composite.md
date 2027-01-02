---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 423032f9cfa0424433add92039a5a274f7ced68799c14d27ca370bfc2e2d7477
title: Composite Request Body
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-obj-meta-tool/api-tooling/guides/tooling-requests-composite-composite.md
canonical_url: https://developer.salesforce.com/docs/platform/api-tooling/guide/tooling-requests-composite-composite.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 53466036dfa04e721e1090c6c9d0c8e63bde0581b041012880b15f73c9c7876c
products:
  - Salesforce Platform
---

# Composite Request Body

Describes a collection of subrequests to execute with the `/composite` resource.

## Composite Collection Input

The request body contains an `allOrNone` flag that specifies how to roll back errors and a `compositeRequest` collection that includes subrequests to execute.

### allOrNone

- **Type**: Boolean
- **Description**: Specifies what to do when an error occurs while processing a subrequest. If the value is `true`, the entire composite request is rolled back.

  If the value is `false`, the remaining subrequests that don’t depend on the failed subrequest are executed. Dependent subrequests aren’t executed.

  In either case, the top-level request returns HTTP 200 and includes responses for each subrequest.

- **Required or Optional**: Optional

### compositeRequest

- **Type**: [Composite Subrequest](#composite-subrequest)[]
- **Description**: Collection of subrequests to execute.
- **Required or Optional**: Required

### JSON Example



```nolang
{
   "allOrNone" : true,
   "compositeRequest" : [{
      Composite Subrequest
      },{
      Composite Subrequest
      },{
      Composite Subrequest
   }]
}
```

## Composite Subrequest

Contains the resource, method, headers, body, and reference ID for the subrequest.

### body

- **Type**: The type depends on the request specified in the `url` property.
- **Description**: The input body for the subrequest.
- **Required or Optional**: Optional

### httpHeaders

- **Type**: Map\<String, String\>
- **Description**: Request headers and their values to include with the subrequest. You can include any header supported by the requested resource, except for the following headers because the subrequests inherit their values from the top-level request.


    -   Accept
    -   Authorization
    -   Content-Type
    If you specify these headers in a subrequest, the top-level request fails and returns an HTTP 400 response.

- **Required or Optional**: Optional

### method

- **Type**: String
- **Description**: The method to use with the requested resource. Possible values are `POST`, `PUT`, `PATCH`, `GET`, and `DELETE` (case sensitive). For a list of valid methods, see the documentation for the requested resource.
- **Required or Optional**: Required

### referenceId

- **Type**: String
- **Description**: Reference ID that maps to the subrequest’s response and can be used to reference the response in later subrequests.

  You can include the `referenceId` in either the body or URL of a subrequest. Use this syntax to include a reference: `@{referenceId.FieldName}`.

  The `referenceId` is case sensitive.

  You can use two operators with the reference ID.

  The `.` operator references a field on a JSON object in the response. The `[]` operator indexes a JSON collection in the response. You can use each operator recursively as long as it makes sense in the context of the response.

- **Required or Optional**: Required

### url

- **Type**: String
- **Description**: The resource to request.

  - The URL can include any query string parameters that the subrequest supports. The query string must be URL-encoded.
  - The URL must start with `/services/data/vXX.X/tooling`.
  - You can use parameters to filter response bodies.

- **Required or Optional**: Required

## Usage

Because `referenceId` is case sensitive, make sure that the case of the field that you’re referring to is correct. The same field can use different cases in different contexts.

**note:** You can have up to 25 subrequests in a single call. Up to five of these subrequests can be query operations.
