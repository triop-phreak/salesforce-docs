---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 122d5e15f58c83e33be9334e290366b5b9c747d8233573d6a6e5e1df9dc56d65
title: Claim Payment Request Result
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries/public-sector-dev/guides/psc-api/responses/connect-responses-claim-payment-request-result.md
canonical_url: https://developer.salesforce.com/docs/industries/public-sector-dev/guide/connect-responses-claim-payment-request-result.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: bbc06dc8ee6b2c424866cf3e724daa41f3b93b48784a8eaf7c9b074b412ae8a2
products:
  - Public Sector
---

# Claim Payment Request Result

Use this response to review a generated payment request and its line IDs.

|Property Name|Type|Description|Filter Group and Version|Available Version|
|-------------|----|-----------|------------------------|-----------------|
|`paymentRequestId`|String|The ID of the created payment request.|Small, 68.0|68.0|
|`paymentRequestLineIds`|String[]|The IDs of the created payment request lines.|Small, 68.0|68.0|

