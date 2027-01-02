---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 029dc1dae36b4ac59f8dc444c35c025734d8af26a3b0ce094912c1d6b79eb67f
title: Claim Item Input
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries-fsc-ins/insurance-developer-guide/guides/insurance/insurance-claim/business-apis/requests/connect-requests-claim-item-input.md
canonical_url: https://developer.salesforce.com/docs/industries/insurance-developer-guide/guide/connect-requests-claim-item-input.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: c0ad123088b119f4cbf0445273d1d8abb2a882f974832de084a2fdd0b2be1786
products:
  - Insurance
---

# Claim Item Input

Input representation for a claim item.

## Properties

|Name|Type|Description|Required or Optional|Available Version|
|----|----|-----------|--------------------|-----------------|
|`action`|String|Action to perform on the record, such as create, update, and delete.<br/>Supported only for Claims (PATCH) requests that add, update, or remove a claim item.|Required to update claim item|65.0|
|`additional​Fields`|Object|Additional standard or custom fields for the claim item.|Optional|65.0|
|`attributes`|[Claim Attribute Input[]](connect-requests-claim-attribute-input.md)|Attributes of the claim item.|Optional|65.0|
|`category`|String|Category of the claim item.|Required|65.0|
|`instanceKey`|String|Unique identifier of the claim item.|Optional|65.0|
|`insurancePolicy​CoverageId`|String|ID of the insurance policy coverage that applies to the claim item.|Optional|65.0|
|`insuredItemId`|String|ID of the insured item that's involved in the claim.|Optional|65.0|
|`name`|String|Name of the claim item.|Optional|65.0|
|`participant​InstanceKey`|String|Unique identifier that's used to link a claim item to a specific participant.|Optional|65.0|
|`productCode`|String|Product code of the claim item product.|Required|65.0|
|`relatedObjects`|[Claim Related Object Input[]](connect-requests-claim-related-object-input.md)|Related claim item records.|Optional|65.0|

