---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 2d052755286e6b8072e78e3adc390074e716ed1c9f4eca673b75e9870894a9be
title: ConnectApi.InsuranceCoverageRatingRepresentation
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries-fsc-ins/insurance-developer-guide/guides/insurance/insurance-group-benefits/apex-reference/ns-connectapi/output-classes/apex-connectapi-output-insurance-coverage-rating.md
canonical_url: https://developer.salesforce.com/docs/industries/insurance-developer-guide/guide/apex-connectapi-output-insurance-coverage-rating.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: a0ade7cb5b2250a4bc10a1cc5165587a7d4207f9d7fcd84029e2dc1784d884cb
products:
  - Insurance
---

# ConnectApi.InsuranceCoverageRatingRepresentation

Output representation of pricing results for an individual coverage.

|Property Name|Type|Description|Available Version|
|-------------|----|-----------|-----------------|
|`contributions`|[`ConnectApi.InsuranceContributionRepresentation`](https://developer.salesforce.com/docs/industries/insurance-developer-guide/guide/apex-connectapi-output-insurance-contribution.md)|Contribution details for the coverage, if applicable.|65.0|
|`coverageId`|String|ID of the coverage.|65.0|
|`errors`|List\<[`ConnectApi.InsuranceErrorRepresentation`](https://developer.salesforce.com/docs/industries/insurance-developer-guide/guide/apex-connectapi-output-insurance-error.md)>|Error details.|65.0|
|`proratedRates`|[`ConnectApi.InsuranceObjectMapRepresentation`](https://developer.salesforce.com/docs/industries/insurance-developer-guide/guide/apex-connectapi-output-insurance-object-map.md)|Prorated rates for the coverage.|65.0|
|`rates`|[`ConnectApi.InsuranceObjectMapRepresentation`](https://developer.salesforce.com/docs/industries/insurance-developer-guide/guide/apex-connectapi-output-insurance-object-map.md)|Rate details for the coverage.|65.0|

