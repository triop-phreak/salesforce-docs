---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: d40bfd35e2868eb65c7ede2229bf20189c14b9fdf9c090d51aa1879f2b9eef94
title: Template Match Input
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries-health/health-cloud-dev-guide/guides/healthcare-api/requests/connect-request-template-match-input.md
canonical_url: https://developer.salesforce.com/docs/industries/health-cloud-dev-guide/guide/connect-request-template-match-input.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: abca0368c7e27acd75d369ca122f9412234b3ea931b13145bed6c3ac1ac59cb1
products:
  - Health
---

# Template Match Input

Input configuration for template matching against an uploaded or hosted document.

## Properties

|Property Name|Type|Description|Required or Optional|
|-------------|----|-----------|--------------------|
|`sourceType`|String|The source type of the document. Valid values are ContentDocument, AmazonS3, or ContentHub.|Required|
|`contentDocumentId`|String|The native Salesforce ContentDocument ID.|Required when sourceType is set to ContentDocument.|
|`documentUrl`|String|The pre-signed Amazon S3 URL pointing to the document location.|Required when sourceType is set to AmazonS3.|
|`contentHubRepositoryId`|String|The Content Hub repository ID for the external connection.|Required when sourceType is set to ContentHub.|
|`externalId`|String|The external object key within the Content Hub repository.|Required when sourceType is set to ContentHub.|
|`templates`|List\<String>|A list of template IDs or developer names to match against. If omitted, the top 20 newest active templates are considered.|Optional|

