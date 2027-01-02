---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 381169070e6df18b6125706a74388acbbbde3f6015f41171d9c2eb01983320b4
title: Insurance Coverage Rating
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries-fsc-ins/insurance-developer-guide/guides/insurance/insurance-group-benefits/business-apis/responses/connect-responses-insurance-coverage-rating-output.md
canonical_url: https://developer.salesforce.com/docs/industries/insurance-developer-guide/guide/connect-responses-insurance-coverage-rating-output.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 834207f4a53defdef74fad78b390ca160840b81a2756837cf4a6caa5e510f4eb
products:
  - Insurance
---

# Insurance Coverage Rating

Output representation of an individual coverage's pricing result.

|Property Name|Type|Description|Filter Group and Version|Available Version|
|-------------|----|-----------|------------------------|-----------------|
|`contributions`|[Insurance Contribution](https://developer.salesforce.com/docs/industries/insurance-developer-guide/guide/connect-responses-insurance-contribution-output.md)|Contribution details for the coverage, if applicable.|Small, 65.0|65.0|
|`coverageId`|String|ID of the coverage.|Small, 65.0|65.0|
|`errors`|[Insurance Error[]](connect-responses-insurance-error-output.md)|Error details.|Small, 65.0|65.0|
|`proratedRates`|[Insurance Object Map](https://developer.salesforce.com/docs/industries/insurance-developer-guide/guide/connect-responses-insurance-object-map-output.md)|Prorated rates for the coverage.|Small, 65.0|65.0|
|`rates`|[Insurance Object Map](https://developer.salesforce.com/docs/industries/insurance-developer-guide/guide/connect-responses-insurance-object-map-output.md)|Rate details for the coverage.|Small, 65.0|65.0|

