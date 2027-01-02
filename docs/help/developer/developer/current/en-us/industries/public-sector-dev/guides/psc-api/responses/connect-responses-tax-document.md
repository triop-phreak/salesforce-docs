---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 2e85baefd6c8ce451972c580abafa846304fbdb6cafe90c8e83fdf2b87a819fb
title: Tax Document
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries/public-sector-dev/guides/psc-api/responses/connect-responses-tax-document.md
canonical_url: https://developer.salesforce.com/docs/industries/public-sector-dev/guide/connect-responses-tax-document.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 79b42377552e68f8f32d30f8b901ec1c7999ad12d6b8c0ecd9f7702b2a7236c2
products:
  - Public Sector
---

# Tax Document

A tax document on file for the taxpayer (W-2, 1099, filed form, notice, or attachment).

|Property Name|Type|Description|Filter Group and Version|Available Version|
|-------------|----|-----------|------------------------|-----------------|
|`contentDocumentId`|String|Salesforce Files reference for Salesforce-generated and taxpayer-uploaded documents.|Big, 68.0|68.0|
|`documentName`|String|Display name of the document.|Big, 68.0|68.0|
|`documentType`|String|Document type (W-2, 1099-INT, 1099-DIV, Form 1040, Schedule A, Notice, etc.).|Big, 68.0|68.0|
|`endDate`|Date|The end date of the document.|Big, 68.0|68.0|
|`grossEarningAmt`|Double|Total income earned before taxes and deductions reported on the document.|Big, 68.0|68.0|
|`id`|String|Unique identifier of the document.|Big, 68.0|68.0|
|`isCorrected`|Boolean|Whether this document has been corrected or superseded.|Big, 68.0|68.0|
|`issueDate`|Date|Date the document was issued by its source, YYYY-MM-DD.|Big, 68.0|68.0|
|`items`|[Tax Activity Section](https://developer.salesforce.com/docs/industries/public-sector-dev/guide/connect-responses-tax-activity-section.md)|Section object, returned when this sub-view is expanded. Line-level detail rows for this document.|Big, 68.0|68.0|
|`originalDocumentId`|String|The original document this corrected document supersedes.|Big, 68.0|68.0|
|`resolvedFilePath`|String|External file path for third-party issued documents stored outside Salesforce.|Big, 68.0|68.0|
|`startDate`|Date|The start date of the document.|Big, 68.0|68.0|
|`status`|String|Lifecycle state of the document (e.g., Draft, Final).|Big, 68.0|68.0|
|`taxWithheldAmt`|Double|Total tax withheld and remitted on behalf of the taxpayer.|Big, 68.0|68.0|

