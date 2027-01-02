---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: b77e0048c3abceb5c571fdcd05731bd583f7223794b065a4110e2e19ecc12ba0
title: Claim Collection Output
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries/public-sector-dev/guides/psc-api/responses/connect-responses-claim-collection.md
canonical_url: https://developer.salesforce.com/docs/industries/public-sector-dev/guide/connect-responses-claim-collection.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 23dd9bd103c01a3d5401b72876f7bf8ce28e6ab51299b4555743ca92c76ac846
products:
  - Public Sector
---

# Claim Collection Output

Use this response to review the aggregate result of a bulk claim create request.

|Property Name|Type|Description|Filter Group and Version|Available Version|
|-------------|----|-----------|------------------------|-----------------|
|`results`|ConnectApi.ClaimResult[]|Returns one entry for each submitted claim on success and failure.|Small, 68.0|68.0|

