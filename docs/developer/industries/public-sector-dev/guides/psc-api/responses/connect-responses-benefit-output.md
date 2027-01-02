---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: a1b9839cf91d6e3004effe2a2a0a97c375afd57954a7c45cce46ad977a5d7bcf
title: Benefit Output
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries/public-sector-dev/guides/psc-api/responses/connect-responses-benefit-output.md
canonical_url: https://developer.salesforce.com/docs/industries/public-sector-dev/guide/connect-responses-benefit-output.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 82c80a7872ebcf9ee9cd3c82ed86501b0de3a3e5ceb176bab89e63f4e9c21179
products:
  - Public Sector
---

# Benefit Output

Output representation of the benefit assignment details.

|Property Name|Type|Description|Filter Group and Version|Available Version|
|-------------|----|-----------|------------------------|-----------------|
|`associatedAction​PlanTemplates`|[Action Plan Template List](https://developer.salesforce.com/docs/industries/public-sector-dev/guide/connect-responses-action-plan-template-list.md)|Action plan templates associated with the benefit.|Small, 56.0|56.0|
|`benefitFrequency`|String|Frequency at which the benefit is applied.|Small, 55.0|55.0|
|`description`|String|Description of the benefit.|Small, 56.0|56.0|
|`enrollmentCount`|Integer|Number of times the benefit is applicable to an individual.|Small, 55.0|55.0|
|`id`|String|ID of the benefit record.|Small, 55.0|55.0|
|`isActive`|Boolean|Indicates whether the benefit record is active (`true`) or not (`false`).|Small, 55.0|55.0|
|`maximumAmount`|Double|Maximum amount that can be disbursed during an assignment period.|Small, 55.0|55.0|
|`name`|String|Name of the benefit record.|Small, 55.0|55.0|
|`programId`|String|ID of the program associated with the benefit.|Small, 57.0|57.0|
|`status`|String|Status of the benefit record.|Small, 55.0|55.0|

