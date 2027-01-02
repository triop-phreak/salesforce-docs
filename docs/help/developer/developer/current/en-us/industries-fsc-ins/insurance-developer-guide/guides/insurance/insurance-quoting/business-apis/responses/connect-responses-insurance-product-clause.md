---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: cc6a309a74681510b4974d718eef6964786bcb781b3697faa618556633f30daa
title: Insurance Product Clause Details
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries-fsc-ins/insurance-developer-guide/guides/insurance/insurance-quoting/business-apis/responses/connect-responses-insurance-product-clause.md
canonical_url: https://developer.salesforce.com/docs/industries/insurance-developer-guide/guide/connect-responses-insurance-product-clause.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: accc6cb713ed836ede8efac4b6d21cc534e687f08222768ddf673b4c2e2d6a6c
products:
  - Insurance
---

# Insurance Product Clause Details

Output representation for insurance product clause.

## JSON Example


```nolang
{
    "category": "Manual",
    "clauseName": "Manual Clause 1",
    "description": "This is a manually added clause.",
    "effectiveDate": "2025-10-01T12:00:00.000Z",
    "expirationDate": "2026-10-01T12:00:00.000Z",
    "insuranceProductClauseId": "a4Lxx000000Cde1EAC",
    "type": "Clause"
}
```

|Property Name|Type|Description|Filter Group and Version|Available Version|
|-------------|----|-----------|------------------------|-----------------|
|`category`|String|Category of the insurance clause, such as manual or auto-added.|Big, 65.0|65.0|
|`clauseName`|String|Name of the insurance product clause.|Big, 65.0|65.0|
|`description`|String|Description of the insurance product clause.|Big, 65.0|65.0|
|`effective​Date`|String|Date from which the product clause is valid.|Big, 65.0|65.0|
|`expiration​Date`|String|Date from when the product clause is no longer valid.|Big, 65.0|65.0|
|`insurance​Product​ClauseId`|String|ID of the insurance product clause.|Big, 65.0|65.0|
|`type`|String|Type of insurance product provision, such as clause or exclusion.|Big, 65.0|65.0|

