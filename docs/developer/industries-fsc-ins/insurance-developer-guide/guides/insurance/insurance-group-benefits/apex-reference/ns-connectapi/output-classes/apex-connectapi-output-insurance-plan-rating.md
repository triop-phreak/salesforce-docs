---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 699054449358a8f047e6eed27df3fbc74fa57d9d9911dee000b18e4fc96d4c0a
title: ConnectApi.InsurancePlanRatingRepresentation
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries-fsc-ins/insurance-developer-guide/guides/insurance/insurance-group-benefits/apex-reference/ns-connectapi/output-classes/apex-connectapi-output-insurance-plan-rating.md
canonical_url: https://developer.salesforce.com/docs/industries/insurance-developer-guide/guide/apex-connectapi-output-insurance-plan-rating.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 25c90e650e57f056ad3ee7344da218f0ea57bed63f8c9315b47fad5b18ddb806
products:
  - Insurance
---

# ConnectApi.InsurancePlanRatingRepresentation

Output representation of pricing results for an individual plan.

|Property Name|Type|Description|Available Version|
|-------------|----|-----------|-----------------|
|`contributions`|[`ConnectApi.InsuranceContributionRepresentation`](https://developer.salesforce.com/docs/industries/insurance-developer-guide/guide/apex-connectapi-output-insurance-contribution.md)|Contribution details for the plan, if applicable.|65.0|
|`coverages`|List\<[`ConnectApi.InsuranceCoverageRatingRepresentation`](https://developer.salesforce.com/docs/industries/insurance-developer-guide/guide/apex-connectapi-output-insurance-coverage-rating.md)>|Coverage details for the plan.|65.0|
|`errors`|List\<[`ConnectApi.InsuranceErrorRepresentation`](https://developer.salesforce.com/docs/industries/insurance-developer-guide/guide/apex-connectapi-output-insurance-error.md)>|Error details.|65.0|
|`id`|String|ID of the plan.|65.0|
|`proratedRates`|[`ConnectApi.InsuranceObjectMapRepresentation`](https://developer.salesforce.com/docs/industries/insurance-developer-guide/guide/apex-connectapi-output-insurance-object-map.md)|Prorated rates for the plan.|65.0|
|`rates`|[`ConnectApi.InsuranceObjectMapRepresentation`](https://developer.salesforce.com/docs/industries/insurance-developer-guide/guide/apex-connectapi-output-insurance-object-map.md)|Rate details for the plan.|65.0|

