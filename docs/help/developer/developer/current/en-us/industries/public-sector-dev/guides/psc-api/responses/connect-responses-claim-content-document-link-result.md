---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 747680b69079bbc1802c678476f0f68300849bdf5f1ca5e3f1010e790ca74b22
title: Content Document Link Result
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries/public-sector-dev/guides/psc-api/responses/connect-responses-claim-content-document-link-result.md
canonical_url: https://developer.salesforce.com/docs/industries/public-sector-dev/guide/connect-responses-claim-content-document-link-result.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: b1b6d75c39de1c978941fef615d5770eefc4e3e88cf9069daf721fbdf24a188c
products:
  - Public Sector
---

# Content Document Link Result

Use this response to review the per-document ContentDocumentLink creation result.

|Property Name|Type|Description|Filter Group and Version|Available Version|
|-------------|----|-----------|------------------------|-----------------|
|`contentDocumentId`|String|The ContentDocument ID echoed from the request, used to correlate this result with the submitted document. Not a field on the ContentDocumentLink record.|Small, 68.0|68.0|
|`contentDocumentLinkId`|String|The created ContentDocumentLink ID.|Small, 68.0|68.0|

