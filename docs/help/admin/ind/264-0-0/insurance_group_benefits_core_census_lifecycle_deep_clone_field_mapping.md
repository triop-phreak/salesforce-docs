---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 99729f01577b8ae9d800466257e703e3e649dfb5fcf253f0e49d955a66424761
title: "Census Lifecycle: Where Deep Clone and Field Mapping Apply"
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/insurance_group_benefits_core_census_lifecycle_deep_clone_field_mapping.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.insurance_group_benefits_core_census_lifecycle_deep_clone_field_mapping.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: eceaf314240e0e154f18b063f757448b9c87e93460c07b17797532c53ae70f20
description: Deep Clone and Field Mapping apply at different points in the census lifecycle, depending on whether the group is moving from quote to enrollment or starting an endorsement or renewal.
products:
  - Insurance
release: "264"
---
# Census Lifecycle: Where Deep Clone and Field Mapping Apply

Deep Clone and Field Mapping apply at different points in the census lifecycle, depending on whether the group is moving from quote to enrollment or starting an endorsement or renewal.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col style="width:100%"></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong class="uicontrol">Professional</strong>, <strong class="uicontrol">Enterprise</strong>, and<strong class="uicontrol"> Unlimited</strong> Editions of Digital Insurance with Digital Insurance Product Admin Add On, Digital Insurance Group Benefits AddOn, Digital Insurance Group Enrollment AddOn,Digital Insurance Group Benefits Customer Community AddOn, and Digital Insurance Group Benefits Partner Community AddOn licenses</td></tr></tbody></table>

The census lifecycle describes how a group census moves between quote and contract stages, and which census operation applies at each stage. New group business and endorsement or renewal follow different sequences.

## New group business (quote to enrollment)

When the quoting phase is complete and a contract is created:

1. Use Deep Clone with a forward reference mapping to clone the quoting census into a new enrollment census linked to the contract.
2. The clone re-stamps each member plan reference from the quote line item to the corresponding contract group plan under the contract.
3. The enrollment census is ready for the enrollment workflow.

## Endorsement and renewal

Endorsements and renewals start with a census generated from active policies rather than a copy of a prior census. Three APIs work in sequence:

1. Generate Census builds the starting census from active insurance policies, with member plans stamped to contract group plans.
2. Field Mapping (reverse) re-points those existing member plans from contract group plans to the endorsement or renewal quote line items, so the census is rateable and editable on the quote side.
3. After the quote is finalized, Deep Clone (forward) clones the quote census into the endorsement or renewal contract census, re-stamping member plans back to contract group plans.

## Clone a group census

The Deep Clone API clones the census hierarchy and can re-point member plan references in the same operation. For the request parameters, response, and error codes, see [APIs for Insurance Group Benefits Management](https://help.salesforce.com/s/articleView?id=ind.insurance_group_benefits_core_apis.htm&release=264.0.0&type=5 "Enhance your insurance group benefits management with APIs.").

## Remap plans on a group census

The Field Mapping API re-stamps plan references on existing member plans in place without creating a new census. For the request parameters, response, and error codes, see [APIs for Insurance Group Benefits Management](https://help.salesforce.com/s/articleView?id=ind.insurance_group_benefits_core_apis.htm&release=264.0.0&type=5 "Enhance your insurance group benefits management with APIs.").

## Group census operation errors

| Error | What it means | How to resolve |
| --- | --- | --- |
| Contract mismatch | The contract in targetGroupCensusOverrides and the contract in the reference mapping are different. | Set both to the same contract ID. |
| Both contractId and quoteId specified | The reference mapping contains both fields. Only one direction is allowed per request. | Remove one. Use contractId for a forward mapping or quoteId for a reverse mapping. |
| Deep clone job already in progress | A clone job for this census is already running. | Wait for the current job to complete before submitting another. |
| Field mapping job already in progress | A Field Mapping job for this census is already running. | Wait for the current job to complete before submitting another. |
| Contract not found | The contract in the reference mapping or the target override doesn't exist or isn't accessible. | Confirm the contract ID is correct and the running user has access. |
| Source census not found | The census ID in the request doesn't resolve to an accessible census. | Confirm the census ID is correct and the running user has access. |
| Quote/contract mismatch | The filter quoteId doesn't match the contract's source quote. Applies to both Deep Clone and Field Mapping. For example, the filter says quoteX but the contract was created from quote1. | Update the filter to match the contract's source quote, or remove the filter and let the service derive it automatically. |
| Reference mapping missing (Field Mapping only) | A Field Mapping request was submitted without a reference mapping. The reference mapping is required and specifies whether to re-stamp to a contract or a quote. | Add a reference mapping to the request body with either contractId (forward) or quoteId (reverse). |
| Stale-CGP guard (Deep Clone only) | A target ContractId override was set without a reference mapping. The system blocks the clone to prevent member plans from being stamped to the wrong contract. | Include a reference mapping with a contractId that matches the target contract override. |