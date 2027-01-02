---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: fb0af189be5d1cf81b1b63fdb7e1ec07fd3d322d15be2e1858f967b03b7a2c50
title: Document Result
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries/public-sector-dev/guides/psc-api/responses/connect-responses-claim-document-result.md
canonical_url: https://developer.salesforce.com/docs/industries/public-sector-dev/guide/connect-responses-claim-document-result.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: e73f071e7bd695e6cb6862711071bd5894814d7c3b6cc7d170db4cff7a90f838
products:
  - Public Sector
---

# Document Result

Use this response to review the per-document DocumentChecklistItem creation result.

|Property Name|Type|Description|Filter Group and Version|Available Version|
|-------------|----|-----------|------------------------|-----------------|
|`contentDocumentId`|String|The ContentDocument ID from the request. Use this ID to correlate the result with the submitted document. This value isn’t a field on the DocumentChecklistItem record.|Small, 68.0|68.0|
|`documentChecklistItemId`|String|The created DocumentChecklistItem ID.|Small, 68.0|68.0|

