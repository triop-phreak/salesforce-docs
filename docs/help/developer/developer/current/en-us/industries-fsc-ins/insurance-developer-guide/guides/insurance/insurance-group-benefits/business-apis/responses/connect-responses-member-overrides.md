---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: b5c4e72087e73b00d9fd8ddaee7e422d5a234cc5e845bcaebe17d5c6c4829426
title: Member Overrides Response
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries-fsc-ins/insurance-developer-guide/guides/insurance/insurance-group-benefits/business-apis/responses/connect-responses-member-overrides.md
canonical_url: https://developer.salesforce.com/docs/industries/insurance-developer-guide/guide/connect-responses-member-overrides.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 3a8d71312299d121f6cfdf04aba9256c1c1a6ebf3417ee6c9a3b1f6145d2c38b
products:
  - Insurance
---

# Member Overrides Response

Output representation of the details that are returned after member overrides are upserted or cloned on a root quote line item. The response includes a success parameter to indicate if the operation is successful and any errors that occurred during processing if the operation didn't succeed.

## JSON Example


```nolang
{
  "errors": [],
  "isSuccess": true
}
```

|Property Name|Type|Description|Filter Group and Version|Available Version|
|-------------|----|-----------|------------------------|-----------------|
|`errors`|[Error Details](https://developer.salesforce.com/docs/industries/insurance-developer-guide/guide/connect-responses-insurance-error-output.md)[]|List of errors that occurred while processing the member override request.|Big, 68.0|68.0|
|`isSuccess`|Boolean|Indicates whether the process completed successfully (`true`) or not (`false`).|Big, 68.0|68.0|

