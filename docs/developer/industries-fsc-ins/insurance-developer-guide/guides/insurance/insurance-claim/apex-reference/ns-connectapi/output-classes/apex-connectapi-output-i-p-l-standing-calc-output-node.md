---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: a0255174e4a3f5cf3187cff0f303f2e12477e1d9d1f191e0e01b778ce549dd57
title: ConnectApi.IPLStandingCalcOutputNode
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries-fsc-ins/insurance-developer-guide/guides/insurance/insurance-claim/apex-reference/ns-connectapi/output-classes/apex-connectapi-output-i-p-l-standing-calc-output-node.md
canonical_url: https://developer.salesforce.com/docs/industries/insurance-developer-guide/guide/apex-connectapi-output-i-p-l-standing-calc-output-node.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: bf33cbdcff504b2c927c9cb491a384718b38f3705c2f45be6163e61d380e4052
products:
  - Insurance
---

# ConnectApi.IPLStandingCalcOutputNode

Node representation for the Insurance Policy Term Current Standing invocable action node.

|Property Name|Type|Description|Available Version|
|-------------|----|-----------|-----------------|
|`amounts`|[`ConnectApi.IPLStandingCalcAmounts`](https://developer.salesforce.com/docs/industries/insurance-developer-guide/guide/apex-connectapi-output-i-p-l-standing-calc-amount.md)|Details of the calculation amounts.|65.0|
|`coverageInfo`|[`ConnectApi.IPLStandingCalcCoverageInfo`](https://developer.salesforce.com/docs/industries/insurance-developer-guide/guide/apex-connectapi-output-i-p-l-standing-calc-coverage-inf.md)|Details of the claim coverage.|65.0|
|`limitAttributes`|[`ConnectApi.IPLStandingCalcLimitAttributes`](https://developer.salesforce.com/docs/industries/insurance-developer-guide/guide/apex-connectapi-output-i-p-l-standing-calc-limit-attribute.md)|Attribute details of the insurance policy limit.|65.0|
|`mappedScopes`|[Map](https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_methods_system_map.htm)\<String, >[`ConnectApi.IPLStandingMappedScopes`](https://developer.salesforce.com/docs/industries/insurance-developer-guide/guide/apex-connectapi-output-i-p-l-standing-mapped-scope.md)|Details of the mapped scopes.|65.0|
|`values`|[`ConnectApi.IPLStandingCalcValues`](https://developer.salesforce.com/docs/industries/insurance-developer-guide/guide/apex-connectapi-output-i-p-l-standing-calc-value.md)|Calculation values.|65.0|

