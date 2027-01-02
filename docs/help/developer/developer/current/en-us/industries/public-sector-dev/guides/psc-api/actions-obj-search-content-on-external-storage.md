---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 33066f6382cc1a9bf684ae95213b28ffa7b850115a2bc799593413cacf61ec5d
title: Search Content on External Storage Action
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries/public-sector-dev/guides/psc-api/actions-obj-search-content-on-external-storage.md
canonical_url: https://developer.salesforce.com/docs/industries/public-sector-dev/guide/actions-obj-search-content-on-external-storage.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 300135d0ca96c56ca99485e37856693696f242108177ecf34d773f47b52844d0
products:
  - Public Sector
---

# Search Content on External Storage Action

Searches content stored in files, including images, audio recordings, video footage, and PDF documents that are stored in external storage systems, and returns matching files with specific citations.

This action is available in API version 68.0 and later.

This action searches files by meaning, not just exact keywords. For example, a query for "fled" can also return files that mention "absconded" or a video where someone says "ran away." Use it from a flow, an Agentforce agent, or REST API. The Search Files agent action calls this invocable action. For the related Connect REST API, see [Search External Storage (POST)](https://developer.salesforce.com/docs/industries/public-sector-dev/guide/resources/connect-resources-content-hub-external-search.md).

## Special Access Rules

To access the Search Content on External Storage action, External Storage Search must be enabled in your org, and the user must have the **Search Files in Amazon S3** system permission. For details, see [External Storage Search Prerequisites](https://help.salesforce.com/s/articleView?id=ind.aps_external_storage_search_prereq.htm).

## Supported REST HTTP Methods

**URI**: `/services/data/vXX.X/actions/standard/invocableCallContentSearch`

Where `XX.X` is the latest API version.

**Formats**: JSON

**HTTP Methods**: GET, POST

**Authentication**: `Authorization: Bearer TOKEN`

Where `TOKEN` is a variable.

## Inputs

|Input|Type|Description|
|-----|----|-----------|
|`recordId`|ID|Required.<br/>The ID of the Salesforce record that scopes the search to associated files, such as a case, complaint, or inspection.|
|`relevanceScore`|Double|The minimum relevance score used to filter results, from 0.0 to 1.0, where 1.0 is the most relevant.|
|`searchQuery`|String|Required.<br/>The natural-language search query to run against files stored in Amazon S3. Must contain 1 to 4,096 characters and can't be empty.|

## Outputs

|Output|Type|Description|
|------|----|-----------|
|`hasMore`|Boolean|Indicates whether more pages of results are available beyond the current page.|
|`nextSearchHandle`|String|Opaque pagination token from the current page of results. Use this value to retrieve the next page of results.|
|`results`|String|JSON string that contains the matching files for the current page, ordered by relevance. Each result can include the document title, excerpt, relevance score, source URL, content type, associated ContentDocument IDs, page number, and media timestamps. For the result structure, see [External Storage Search Result](https://developer.salesforce.com/docs/industries/public-sector-dev/guide/responses/connect-responses-external-storage-search-result.md).|
|`totalResults`|Integer|Total number of matching documents across all pages.|

## Example

**GET**

This example shows how to get the details of the Search Content on External Storage action type.


```nolang
curl --include --request GET \
--header 'Authorization: Bearer 00DR...xyz' \
--header 'Content-Type: application/json' \
"https://instance.salesforce.com/services/data/v68.0/actions/standard/invocableCallContentSearch"

```

**POST**

Here’s a request for the Search Content on External Storage action.


```nolang
{
  "inputs": [
    {
      "recordId": "500xx000000bo1JAAQ",
      "searchQuery": "suspect fled the scene",
      "relevanceScore": 0.3
    }
  ]
}

```

Here’s a response for the Search Content on External Storage action.


```nolang
[
    {
        "actionName": "invocableCallContentSearch",
        "errors": null,
        "invocationId": null,
        "isSuccess": true,
        "outcome": null,
        "outputValues": {
            "results": "[{\"externalDocumentInfo2\":\"s3://bucket/__sfdcroot__/Case/500xx000000bo1JAAQ/evidence.pdf\",\"contentDocumentIds\":[\"069xx0000004CQm\"],\"title\":\"evidence.pdf\",\"excerpt\":\"the suspect fled the scene\",\"relevanceScore\":0.3502548,\"sourceUrl\":\"s3://bucket/__sfdcroot__/Case/500xx000000bo1JAAQ/evidence.pdf\",\"contentType\":\"PDF\",\"pageNumber\":1,\"startTimeMs\":null,\"endTimeMs\":null}]",
            "totalResults": 1,
            "hasMore": false,
            "nextSearchHandle": null
        },
        "sortOrder": -1,
        "version": 1
    }
]

```

**See Also**  


-   [*Salesforce Help*: Search Amazon S3 Files by Meaning](https://help.salesforce.com/s/articleView?id=ind.aps_external_storage_search_overview.htm)

