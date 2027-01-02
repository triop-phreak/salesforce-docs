---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 8f5636e0da6d607f21aa93360816dd2c12ad8c5a84bac6c8a5430d1640b5153f
title: ConnectApi.EligiblePlanDetailsOutputRepresentation
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries-fsc-ins/insurance-developer-guide/guides/insurance/insurance-group-benefits/apex-reference/ns-connectapi/output-classes/apex-connectapi-output-eligible-plan-details.md
canonical_url: https://developer.salesforce.com/docs/industries/insurance-developer-guide/guide/apex-connectapi-output-eligible-plan-details.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 4392e68d0cd7e6fc67608d4d7b8b74c56ae13ea7177ad70a33d7d070e8c31bbd
products:
  - Insurance
---

# ConnectApi.EligiblePlanDetailsOutputRepresentation

Output representation containing the details of eligible plans.

|Property Name|Type|Description|Available Version|
|-------------|----|-----------|-----------------|
|`messages`|List\<[`ConnectApi.InsuranceMessageOutputRepresentation`](https://developer.salesforce.com/docs/industries/insurance-developer-guide/guide/apex-connectapi-output-insurance-message-output.md)>|List of informational or warning messages related to the eligibility results.|65.0|
|`plans`|List\<[`ConnectApi.InsuranceGroupPlanOutputRepresentation`](https://developer.salesforce.com/docs/industries/insurance-developer-guide/guide/apex-connectapi-output-insurance-group-plan.md)>|List of the contract group plans that the member is eligible for.|65.0|

