---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 2d91e58747d154e1666061ee71123cd613b3c1d96d10f58f2ec800c9afbc72bb
title: Tax Imposition
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/revenue-cloud/revenue-management/guides/rev-lifecycle-mgmt/billing/business-apis/responses/connect-responses-tax-imposition-output.md
canonical_url: https://developer.salesforce.com/docs/revenue/revenue-management/guide/connect-responses-tax-imposition-output.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 29281723e5b0125b220ff4c607db0f6e148a16ed743e6962715e20c660fde776
products:
  - Revenue Cloud
---

# Tax Imposition

Output representation of the details of the imposed tax.

## JSON Example


```nolang
{
  "type": "Parish",
  "name": "Burbank"
}
```

|Property Name|Type|Description|Filter Group and Version|Available Version|
|-------------|----|-----------|------------------------|-----------------|
|`name`|String|Name of the tax imposition.|Big, 62.0|62.0|
|`type`|String|Type of the tax imposition.|Big, 62.0|62.0|

