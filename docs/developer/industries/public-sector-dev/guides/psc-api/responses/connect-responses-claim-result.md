---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: e87526769fe96efd18095a463a1882843dd22ea7032acb006b29025becb8feb2
title: Claim Result
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries/public-sector-dev/guides/psc-api/responses/connect-responses-claim-result.md
canonical_url: https://developer.salesforce.com/docs/industries/public-sector-dev/guide/connect-responses-claim-result.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: aaab32445b78ef9fcbf1744a999e6d507565be8084633a4119bea0994819a41b
products:
  - Public Sector
---

# Claim Result

Use this response to review the claim creation result on success and failure.

|Property Name|Type|Description|Filter Group and Version|Available Version|
|-------------|----|-----------|------------------------|-----------------|
|`claimId`|String|The created claim ID. This field is absent when `success` is false.|Small, 68.0|68.0|
|`claimItems`|ConnectApi.ClaimItemResult[]|Claim item results, with one entry for each submitted claim item. This field is absent when `success` is false.|Small, 68.0|68.0|
|`contentDocumentLinks`|ConnectApi.ContentDocumentLinkResult[]|ContentDocumentLink results, with one entry for each submitted document. This field is absent when `success` is false or when no documents were submitted.|Small, 68.0|68.0|
|`documents`|ConnectApi.DocumentResult[]|DocumentChecklistItem results, with one entry for each submitted document. This field is absent when `success` is false or when no documents were submitted.|Small, 68.0|68.0|
|`errors`|ConnectApi.ClaimError[]|Errors for this claim entry. This field is absent when `success` is true.|Small, 68.0|68.0|
|`referenceIndex`|Integer|The zero-based index of this claim in the request. Use this index to correlate results with input.|Small, 68.0|68.0|
|`success`|Boolean|True when the claim was created successfully.|Small, 68.0|68.0|

