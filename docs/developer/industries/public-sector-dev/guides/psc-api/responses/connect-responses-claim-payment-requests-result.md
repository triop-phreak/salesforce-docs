---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 659cc6714d04b28a239d8241fb5d6bb687f78eea75203592fa687a279858f268
title: Claim Submission Result
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries/public-sector-dev/guides/psc-api/responses/connect-responses-claim-payment-requests-result.md
canonical_url: https://developer.salesforce.com/docs/industries/public-sector-dev/guide/connect-responses-claim-payment-requests-result.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 8a8089eae6163d06b263fbb8ce7395c5fa8ecca7f08d510bd60583405f741901
products:
  - Public Sector
---

# Claim Submission Result

Use this response to review the per-claim result on success and failure.

|Property Name|Type|Description|Filter Group and Version|Available Version|
|-------------|----|-----------|------------------------|-----------------|
|`claimId`|String|The claim ID.|Small, 68.0|68.0|
|`errors`|ConnectApi.PaymentRequestError[]|Errors for this claim. This field is absent when `success` is true.|Small, 68.0|68.0|
|`paymentRequests`|ConnectApi.PaymentRequestResult[]|Payment requests generated from this claim. This field is absent when `success` is false.|Small, 68.0|68.0|
|`status`|String|The status the claim was set to on successful submit. This field is absent when `success` is false.|Small, 68.0|68.0|
|`success`|Boolean|True when payment requests were generated successfully for this claim.|Small, 68.0|68.0|

