---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: feb798335d94c949544738053fb019a9137f5d972072fc180215ff2a36f34065
title: Composite Batch
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform/api-rest/guides/resources/resources-composite-batch.md
canonical_url: https://developer.salesforce.com/docs/platform/api-rest/guide/resources-composite-batch.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 078f7493a04a530d54aa5ee5f7c0796ace86f798078760a2eb75889b010a337f
products:
  - Salesforce Platform
---

# Composite Batch

Executes up to 25 subrequests in a single request. The response bodies and HTTP statuses of the subrequests in the batch are returned in a single response body. Each subrequest counts against rate limits.

The requests in a batch are called subrequests. All subrequests are executed in the context of the same user. Subrequests are independent, and you can’t pass information between them. Subrequests execute serially in their order in the request body. When a subrequest executes successfully, it commits its data. Commits are reflected in the output of later subrequests. If a subrequest fails, commits made by previous subrequests aren’t rolled back. If a batch request doesn’t complete within 10 minutes, the batch times out and the remaining subrequests aren’t executed.

Batching for the following resources and resource groups is available in API version 34.0 and later.

-   Limits—`/services/data/vXX.X/limits`
-   sObject resources (except sObject Blob Retrieve and sObject Rich Text Image Retrieve)—`/services/data/vXX.X/sobjects/`
-   Query—`/services/data/vXX.X/query/?q=soql`
-   QueryAll—`/services/data/vXX.X/queryAll/?q=soql`
-   Search—`/services/data/vXX.X/search/?q=sosl`
-   Connect resources—`/services/data/vXX.X/connect/`
-   Chatter resources—`/services/data/vXX.X/chatter/`

Batching for the following resources and resource groups is available in API version 35.0 and later.

-   Actions—`vXX.X/actions`

The API version of the resource accessed in each subrequest must be no earlier than 34.0 and no later than the Batch version in the top-level request. For example, if you post a Batch request to `/services/data/v35.0/composite/batch`, you can include subrequests that access version 34.0 or 35.0 resources. But if you post a Batch request to `/services/data/v34.0/composite/batch`, you can only include subrequests that access version 34.0 resources.

## Syntax

**URI:** `/services/data/vXX.X/composite/batch`

**Formats:** JSON, XML

**HTTP method:** POST

**Authentication:** `Authorization: Bearer token`

**Parameters:** None required

**Request body:** [Batch Request Body](https://developer.salesforce.com/docs/platform/api-rest/guide/requests-composite-batch.md)

**Response body:** [Batch Response Body](https://developer.salesforce.com/docs/platform/api-rest/guide/responses-composite-batch.md)

## Example

For an example of using the Composite Batch resource, see [Update a Record and Get Its Field Values in a Single Request](https://developer.salesforce.com/docs/platform/api-rest/do-me/dome-composite-batch.md).

