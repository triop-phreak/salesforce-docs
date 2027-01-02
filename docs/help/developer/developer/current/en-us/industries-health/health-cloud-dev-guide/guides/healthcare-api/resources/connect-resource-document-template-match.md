---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 62da3f4e167d4452fffab0f098f9872c45ce091fc0d5ac21eedcaf17367d08a0
title: Document Template Match
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries-health/health-cloud-dev-guide/guides/healthcare-api/resources/connect-resource-document-template-match.md
canonical_url: https://developer.salesforce.com/docs/industries/health-cloud-dev-guide/guide/connect-resource-document-template-match.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: d126819aa057448b8a4c6c29d955a60f0958f89e6820908415ed5f9edf2928b8
products:
  - Health
---

# Document Template Match

Automatically identifies the Document AI Automation template for a specified document.

## Resource


```nolang
/connect/document-ai-automation/actions/match-template
```

## Available Version

67.0

## HTTP Methods

POST

## Properties

|Property Name|Type|Description|Required or Optional|
|-------------|----|-----------|--------------------|
|`sourceType`|String|The source type of the document. Valid values are ContentDocument, AmazonS3, or ContentHub.|Required|
|`contentDocumentId`|String|The native Salesforce ContentDocument ID.|Required when sourceType is set to ContentDocument.|
|`documentUrl`|String|The pre-signed Amazon S3 URL pointing to the document location.|Required when sourceType is set to AmazonS3.|
|`contentHubRepositoryId`|String|The Content Hub repository ID for the external connection.|Required when sourceType is set to ContentHub.|
|`externalId`|String|The external object key within the Content Hub repository.|Required when sourceType is set to ContentHub.|
|`templates`|List\<String>|A list of template IDs or developer names to match against. If omitted, the top 20 newest active templates are considered.|Optional|

## Response Body for POST

[Template Match Output](https://developer.salesforce.com/docs/industries/health-cloud-dev-guide/responses/connect-response-template-match-output.md)

