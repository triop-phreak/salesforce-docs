---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 3a957e00b3ca6855352ab6f8e0abaf7f78483a4c32e01387ac5d63eb9a62e805
title: ConnectApi.InsPolicyLmtCalcStandingNode
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries-fsc-ins/insurance-developer-guide/guides/insurance/insurance-claim/apex-reference/ns-connectapi/output-classes/apex-connectapi-output-ins-policy-lmt-calc-standing-node.md
canonical_url: https://developer.salesforce.com/docs/industries/insurance-developer-guide/guide/apex-connectapi-output-ins-policy-lmt-calc-standing-node.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: ba47ad952abf54be893a67f042b0012a74021b3cf5b473a621f9b88b9524064a
products:
  - Insurance
---

# ConnectApi.InsPolicyLmtCalcStandingNode

Node representation for an insurance policy limit standing calculation.

|Property Name|Type|Description|Available Version|
|-------------|----|-----------|-----------------|
|`applicableActions`|[List](https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_methods_system_list.htm)\<String>|List of actions that initiate attribute processing.|65.0|
|`category`|String|Category of the limit.|65.0|
|`claimCoverageId`|String|ID of the related claim coverage.|65.0|
|`claimId`|String|ID of the related claim.|65.0|
|`durationType`|String|Duration type over which the attribute consumption is actively monitored during processing.|65.0|
|`initialAmount`|Double|Configured amount.|65.0|
|`initialValue`|Integer|Configured value of the limit.|65.0|
|`itemType`|String|Type of the item.|65.0|
|`parentMappedScopeId`|String|ID of the parent product attribute mapped scope that's associated with the product attribute to define a parent-child relationship between attribute mappings.|65.0|
|`parentPolicyCoverageId`|String|ID of the parent policy coverage that the `policyCoverageId` belongs to.|67.0|
|`pendingAmount`|Double|Amount that's pending.|65.0|
|`pendingValue`|Integer|Value that's pending.|65.0|
|`policyAssetId`|String|ID of the related policy asset.|65.0|
|`policyCoverageId`|String|ID of the related policy coverage.|65.0|
|`policyLimitId`|String|ID of the insurance policy limit record.|65.0|
|`policyLimitStandingKey`|String|Unique identifier for the insurance policy limit standing.|65.0|
|`policyParticipantId`|String|ID of the related policy participant.|65.0|
|`predictedRemainingAmount`|Double|Remaining amount to carry forward for the next payment after calculating the pending amount.|65.0|
|`predictedRemainingValue`|Integer|Remaining value to carry forward for the next payment after calculating the pending value.|65.0|
|`prodtAttrMappedScopeId`|String|ID of the product attribute mapped scope that defines how a product attribute is associated with a specific scope, such as a product type or category.|65.0|
|`remainingAmount`|Double|Remaining amount to carry forward for the next payment.|65.0|
|`remainingValue`|Integer|Remaining value to carry forward for the next payment.|65.0|
|`scope`|String|Scope where the limit is applied.|65.0|
|`subCoverageName`|String|Name of the sub-coverage.|65.0|
|`totalUsedAmount`|Double|Total amount that's used to date.|65.0|
|`totalUsedValue`|Integer|Total value that's used to date.|65.0|
|`trackingEndDate`|Date|End date of the duration period that’s used to calculate the current standing.|66.0|
|`trackingStartDate`|Date|Start date of the duration period that’s used to calculate the current standing.|66.0|

