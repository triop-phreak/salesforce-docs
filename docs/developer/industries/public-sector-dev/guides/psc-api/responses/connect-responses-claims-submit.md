---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: b88ef4ba6500ae67ea87629fbd26341b198ab4c36aad673b1a88f5936e74b64a
title: Claims Submit Output
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries/public-sector-dev/guides/psc-api/responses/connect-responses-claims-submit.md
canonical_url: https://developer.salesforce.com/docs/industries/public-sector-dev/guide/connect-responses-claims-submit.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: f8dcbfa7cf84c135f47b739a59021af601212dac223566a8b485c95cc2e91038
products:
  - Public Sector
---

# Claims Submit Output

Use this response to review the result of submitting claims.

|Property Name|Type|Description|Filter Group and Version|Available Version|
|-------------|----|-----------|------------------------|-----------------|
|`errors`|ConnectApi.PaymentRequestError[]|Request-level errors that aren't attributable to a single claim. This field is absent when not applicable.|Small, 68.0|68.0|
|`results`|ConnectApi.ClaimPaymentRequestsResult[]|Returns one result for each submitted claim on success and failure.|Small, 68.0|68.0|
|`success`|Boolean|True when all payment requests were generated successfully.|Small, 68.0|68.0|

