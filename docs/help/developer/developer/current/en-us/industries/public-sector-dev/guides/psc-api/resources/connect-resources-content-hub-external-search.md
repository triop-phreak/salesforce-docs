---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 001a4adbe22a00d5f40af33c51228b46ff79243545416b2211160edaef24cb2d
title: Search External Storage (POST)
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries/public-sector-dev/guides/psc-api/resources/connect-resources-content-hub-external-search.md
canonical_url: https://developer.salesforce.com/docs/industries/public-sector-dev/guide/connect-resources-content-hub-external-search.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: b1e0db93b88e353b08f97e5c8f98fce37cb84f7f58f0a0495a5df5b3dea90941
products:
  - Public Sector
---

# Search External Storage (POST)

Search content stored in external storage providers, such as Amazon Bedrock or Kendra, through the Lambda middleware, and return matching documents with pagination.

## Resource


```nolang
/connect/contenthub-externalsearch/search
```

## Available Version

68.0

## HTTP Methods

POST

## Usage

Run a full-text search against an external storage provider and get back the documents that match, ranked by relevance. Each result includes an `externalDocumentInfo2` S3 URI that maps to a Salesforce `ContentVersion` record, so clients can link matches back to Salesforce content. Use `maxResults` and the returned `searchHandle` to page through large result sets.

## Request Body for POST

[External Storage Search Input](https://developer.salesforce.com/docs/industries/public-sector-dev/requests/connect-requests-external-storage-search-input.md)

## Response Body for POST

[External Storage Search Response](https://developer.salesforce.com/docs/industries/public-sector-dev/responses/connect-responses-external-storage-search-output.md)

### Properties

|Status Code|Description|
|-----------|-----------|
|200|The search completed successfully and results are returned.|
|400|The request failed validation or the search query is invalid.|
|403|The user doesn't have access to this resource.|

