---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 8ba52ea4f8081108247950eed3c72b6201a09bd9ef65533c5f65dc6af42ddf77
title: ConnectApi.CalculateAdjustmentsInputRepresentation
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries-fsc-ins/insurance-developer-guide/guides/insurance/insurance-claim/apex-reference/ns-connectapi/input-classes/apex-connectapi-input-calculate-adjustments.md
canonical_url: https://developer.salesforce.com/docs/industries/insurance-developer-guide/guide/apex-connectapi-input-calculate-adjustments.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 68937e9b0f81864e96f3d92abd477659943e794e757d48363c43d73daddb2354
products:
  - Insurance
---

# ConnectApi.CalculateAdjustmentsInputRepresentation

Input representation for calculating adjustments for claim loss items.

|Property|Type|Description|Required or Optional|Available Version|
|--------|----|-----------|--------------------|-----------------|
|`additionalFields`|String|Additional standard or custom fields to calculate the adjusted amount for a loss item.|Optional|67.0|
|`benefitName`|String|Name of the specific benefit or sub-coverage that's associated with the coverage, as defined in the product attribute mapping.|Optional|66.0|
|`claimedAmount`|Double|Amount that's requested by the claimant when submitting the loss.|Required|65.0|

