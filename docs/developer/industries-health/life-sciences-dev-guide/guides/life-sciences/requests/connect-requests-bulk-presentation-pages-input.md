---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 1e65a3fc2274b1870a036b7a9e7fdf22e6e17645928051e249f1d9c3db26c4f6
title: Bulk Presentation Pages Input
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries-health/life-sciences-dev-guide/guides/life-sciences/requests/connect-requests-bulk-presentation-pages-input.md
canonical_url: https://developer.salesforce.com/docs/industries/life-sciences-dev-guide/guide/connect-requests-bulk-presentation-pages-input.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: ce06a381ff017b866a5a33d77d24fe2ea4752dd0d70dd86a6ff512771b759ef5
products:
  - Life Sciences
---

# Bulk Presentation Pages Input

Input representation for a presentation page.

## Properties

|Property Name|Type|Description|Required|Available version|
|-------------|----|-----------|--------|-----------------|
|`activation​Date`|Datetime|Date and time when the page becomes active.|Optional|65.0|
|`content​DocumentId`|String|ID of a file that already exists in Salesforce. This ID is generated when the file is uploaded to the Salesforce platform. You cannot provide this paramter when you pass the `fileId`as only one of the two parameters are allowed. For the `PRESENTATION_PDF` content type, provide the file input (`contentDocumentId` or `fileId`) within the `metadata` only for the first page (`pageNumber 1`) in the `pages` list.|Required when `content​Type` is `PRESENTATION_ZIP`, `PRESENTATION_PAGE`, `PRESENTATION_PDF`.|65.0|
|`custom​Fields`|Object|Map of custom field names and their values for the page.|Optional|65.0|
|`deactivation​Date`|Datetime|Date and time when the page becomes inactive.|Optional|65.0|
|`fileId`|String|The key used in the multipart form data of the REST API request. The value corresponds to the file path on the user’s machine that will be uploaded to Salesforce during the request. You can pass this parameter if you wish to process a new file that you will include in the request. You cannot provide this parameter when you pass the `content​DocumentId` as only one of the two are allowed. For the `PRESENTATION_PDF` content type, provide the file input (`contentDocumentId` or `fileId`) within the `metadata` only for the first page (`pageNumber 1`) in the `pages` list.|Required when `content​Type` is `PRESENTATION_ZIP`.|65.0|
|`id`|String|ID of the presentation page. This is either the source system ID or the Salesforce ID.|Required|65.0|
|`isAdditional​Content`|Boolean|Indicates whether the page contains additional content (`true`) or not (`false`). The default value is `false`.|Optional|65.0|
|`mandatory`|Boolean|Indicates if the page is mandatory for the presentation (`true`) or not (`false`). The default value is `false`.|Optional|65.0|
|`name`|String|Name of the presentation page.|Required only if the `content​Type` is `PRESENTATION_PAGE`or `PRESENTATION_ZIP`|65.0|
|`page​Number`|Integer|Page number for the presentation page. This value must be unique and within the range of 1 to 200.|Required only when `contentType` is `PRESENTATION_PDF`. This field is not required when the `contentType` is `PRESENTATION_ZIP`or `PRESENTATION_PAGE`.|65.0|
|`products`|List\<[Products Input](https://developer.salesforce.com/docs/industries/life-sciences-dev-guide/guide/connect-requests-page-products-array-input.md)>|List of products and their associated guidance IDs for the page.|Optional|65.0|
|`speaker​Notes`|String|The speaker notes for the presentation page. If you provide notes here and also include a speaker notes file inside the ZIP package, this value takes precedence.|Optional|68.0|

