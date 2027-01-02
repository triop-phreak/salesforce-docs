---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 221103183d73d8fe0f2f872569b54ab223af468a87614c372ad482a144ffbbd8
title: Summary
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/marketing-cloud/loyalty-api/guides/loyalty/responses/connect-responses-summary.md
canonical_url: https://developer.salesforce.com/docs/marketing/loyalty-api/guide/connect-responses-summary.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: a03f6b7bda9f1a451c42a4e0e3aa183463fdd9cb9aeec66e503a70c8f046eaf5
products:
  - Loyalty Management
---

# Summary

Output representation of the execution summary of the transaction journals.

|Property Name|Type|Description|Filter Group and Version|Available Version|
|-------------|----|-----------|------------------------|-----------------|
|`pointsSummary`|[Points Summary](https://developer.salesforce.com/docs/marketing/loyalty-api/guide/connect-responses-points-summary.md)[]|A summary of points that are debited from or credited to the points balance or the escrow points balance of the loyalty program member associated with the transaction journal.|Small, 55.0|55.0|
|`vouchersIssued​Count`|Integer|The number of vouchers that are issued to the loyalty program member associated with the transaction journal.|Small, 55.0|55.0|

