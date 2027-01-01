---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: d1331cfd7e1136c45732eb885c816af8db29e04760ba0b9bcbc5c78302580748
title: New Invocable Actions in Insurance
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/release-notes/260-0-0/rn_insurance_new_invocable_actions.md
canonical_url: https://help.salesforce.com/s/articleView?id=release-notes.rn_insurance_new_invocable_actions.htm&release=260&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 80ae06277708cddc44fb43d332def8c22dff85d40134c417361ae91b815ce684
description: Use the new invocable actions in Insurance to create and manage multi-root insurance policies, claims, and group census members and their associated insurance plans.
products:
  - Cross Cloud Packages Solutions
release: "260"
---
# New Invocable Actions in Insurance

Use the new invocable actions in Insurance to create and manage multi-root insurance policies, claims, and group census members and their associated insurance plans.

## Insurance Claims Management

Modify a claim coverage payment detail record

Use the new editClaimCvrPaymentDetail action.

Recalculate the adjusted amount for a claim loss item

Use the new recalculateAdjustments action.

Pay ex gratia amount for a claim coverage payment detail record

Use the new payExGratiaClaimCvrPymtDetail action.

## Insurance Group Benefits

Get the group census member details from a CSV file

Use the new getGroupCensusMembers action.

Validate the specified group census member plans

Use the new validateGrpCensusMembersPlans action.

Validate and save group census member plans for the new members and update plans for the existing members

Use the new saveGrpCensusMbrPlansData action.

## Insurance Policy Administration

Create an endorsement for a multi-root insurance policy and its associated child policies

Use the new endorseMultiRootInsPolicy action.

Create a new multi-root insurance policy along with its associated child policies

Use the new issueMultiRootInsurancePolicy action.

Renew a multi-root insurance policy and its associated child policies

Use the new renewMultiRootInsurancePolicy action.

## Insurance Quoting

Create a runtime context that contains the details to create a quote

Use the new createInsuranceRating action.

Get the rating input data for the insurance products

Use the new getInsuranceRatingInput action.

Recalculate the price of insurance products

Use the new repriceInsuranceProduct action.

Update an insurance quote

Use the new updateInsuranceQuote action.

#### See Also

- [_Insurance Developer Guide_: Insurance Policy Standard Invocable Actions](https://developer.salesforce.com/docs/atlas.en-us.insurance_developer_guide.meta/insurance_developer_guide/insurance_policy_invocable_actions_parent.htm)
- [_Insurance Developer Guide_: Insurance Claims Standard Invocable Actions](https://developer.salesforce.com/docs/atlas.en-us.insurance_developer_guide.meta/insurance_developer_guide/insurance_claim_invocable_actions_parent.htm)
- [_Insurance Developer Guide_: Insurance Group Benefits Standard Invocable Actions](https://developer.salesforce.com/docs/atlas.en-us.insurance_developer_guide.meta/insurance_developer_guide/insurance_group_benefits_invocable_actions_parent.htm)
- [_Insurance Developer Guide_: Insurance Quoting Standard Invocable Actions](https://developer.salesforce.com/docs/atlas.en-us.insurance_developer_guide.meta/insurance_developer_guide/quote_invocable_actions_parent.htm)