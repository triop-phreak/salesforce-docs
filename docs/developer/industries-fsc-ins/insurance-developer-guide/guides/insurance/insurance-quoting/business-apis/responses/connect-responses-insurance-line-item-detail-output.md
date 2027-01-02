---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 05a00bdfccd73cd286dd8d7d24422eaf79893627f47e0859ca1bd116ac9ff605
title: Insurance Line Item Details
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries-fsc-ins/insurance-developer-guide/guides/insurance/insurance-quoting/business-apis/responses/connect-responses-insurance-line-item-detail-output.md
canonical_url: https://developer.salesforce.com/docs/industries/insurance-developer-guide/guide/connect-responses-insurance-line-item-detail-output.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 78bb23ce2f6de5bd0ec77c98fe2bd78dd2ab4996e85c30431f8f45bdeab183b1
products:
  - Insurance
---

# Insurance Line Item Details

Output representation of the enriched line item details for an underwriting rule result.

## JSON Example


```nolang
{
  "customProductName": "Premier Health Plan",
  "id": "0YT8M0000004C9YAY",
  "productId": "01t8M0000001VpYQAI",
  "productInstanceIdentifier": "PH-99201"
}
```

## Properties

|Property Name|Type|Description|Filter Group and Version|Available Version|
|-------------|----|-----------|------------------------|-----------------|
|`customProductName`|String|Custom name that's assigned to the product within the insurance policy context.|Small, 67.0|67.0|
|`id`|String|ID of the insurance policy line item record.|Small, 67.0|67.0|
|`productId`|String|ID of the associated Product2 record.|Small, 67.0|67.0|
|`productInstanceIdentifier`|String|Unique identifier for the specific instance of the product that's used in the transaction.|Small, 67.0|67.0|

