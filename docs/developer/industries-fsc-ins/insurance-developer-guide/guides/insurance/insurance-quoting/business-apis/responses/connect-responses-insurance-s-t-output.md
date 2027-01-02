---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 4509a2fa23b2cab2646e2dca477d3a1db672b1908490fcf06f383699544898d1
title: Insurance Sales Transaction
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries-fsc-ins/insurance-developer-guide/guides/insurance/insurance-quoting/business-apis/responses/connect-responses-insurance-s-t-output.md
canonical_url: https://developer.salesforce.com/docs/industries/insurance-developer-guide/guide/connect-responses-insurance-s-t-output.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: e35260ab55cb9f317ec5c2c9603c61f6112edcf0f3f7bd7045b8c0e7a0c278c6
products:
  - Insurance
---

# Insurance Sales Transaction

Output representation for the insurance sales transaction.

|Property Name|Type|Description|Filter Group and Version|Available Version|
|-------------|----|-----------|------------------------|-----------------|
|`appUsageAssignments`|[Insurance App Usage Assignment](https://developer.salesforce.com/docs/industries/insurance-developer-guide/guide/connect-responses-insurance-app-usage-assignment-output.md)[]|Application context for a sales transaction record.|Small, 66.0|66.0|
|`fields`|Map\<String, Object>|A key-value map that represents sales transaction record.|Small, 66.0|66.0|
|`salesTransactionItems`|[Insurance Sales Transaction Items](https://developer.salesforce.com/docs/industries/insurance-developer-guide/guide/connect-responses-insurance-s-t-i-output.md)[]|List of individual line items that are associated with the sales transaction. In the default context definition, a sales transaction item represents a quote line item.|Small, 66.0|66.0|

