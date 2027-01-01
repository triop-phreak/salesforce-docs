---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 1f7807c77dbe433cae1a91ddc70ce6c228adacb263afe5d5d281c3c31973dee5
title: Changed Connect in Apex Input Classes in Group Benefits
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/release-notes/264-0-0/rn_insurance_group_benefits_connect_in_apex_input_classes.md
canonical_url: https://help.salesforce.com/s/articleView?id=release-notes.rn_insurance_group_benefits_connect_in_apex_input_classes.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 1aab496dff3a46fca83343ab8e91f859b1fabff50276b7f57b981aa432d2aebc
description: Use these new values to make off-contract changes to group census member plans.
products:
  - Cross Cloud
release: "264"
---
# Changed Connect in Apex Input Classes in Group Benefits

Use these new values to make off-contract changes to group census member plans.

ConnectApi.AttributeInputRepresentation

This input class has these new properties.

- `attributeCode`—Code of the attribute definition to override.
- `attributeValue`—Value to apply for the attribute.

ConnectApi.GroupCensusMemberPlanInputRepresentation

This input class has these new properties.

- `attributes`—List of attribute-level changes that you want to make for the specific off-contract plan or coverage.
- `productCode`—Product code of the `Product2` record for the off-contract coverage overrides. Use this parameter to add a coverage that doesn’t exist in the member’s assigned contract group plan.
- `rootProductCode`—Product code of the root product to which the off-contract coverage (defined by `productCode`) belongs.

ConnectApi.InsuranceGroupPlanInputRepresentation

This input class has these new properties.

- `attributes`—Attribute overrides for this plan or coverage.
- `productCode`—Product code used for coverages when the contract group plan ID isn’t known. This property is valid only within the `coverages` property.

ConnectApi.InsuranceUpdateMemberPlansInputRepresentation

This input class has this new property.

- `upsertedPlans`—List of existing member plans to update or add if they don’t exist, including attribute-level changes to plans the member already has.