---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 419816efa8d611dcf21a01d3a6bb7eba31e600ced49e96380ec99f9feebd8262
title: New Metadata Types in Insurance
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/release-notes/260-0-0/rn_insurance_policy_new_metadata_types.md
canonical_url: https://help.salesforce.com/s/articleView?id=release-notes.rn_insurance_policy_new_metadata_types.htm&release=260&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: e99023f3e8cf1cbeab6860d0c0b311691c15265ce67c4fbc8c7176b825439d1b
description: Learn more about the new metadata types in Insurance.
products:
  - Cross Cloud Packages Solutions
release: "260"
---
# New Metadata Types in Insurance

Learn more about the new metadata types in Insurance.

## Salesforce Flow in Insurance Claims Management

Modify a claim coverage payment detail record

Use the new `editClaimCvrPaymentDetail` value in the existing actionType field, which is on the FlowActionCall subtype of the Flow metadata type.

Recalculate the adjusted amount for a claim loss item

Use the new `recalculateAdjustments` value in the existing actionType field, which is on the FlowActionCall subtype of the Flow metadata type.

Pay ex gratia for a claim coverage payment detail record

Use the new `payExGratiaClaimCvrPymtDetail` value in the existing actionType field, which is on the FlowActionCall subtype of the Flow metadata type.

## Salesforce Flow in Insurance Group Benefits

Get the group census member details from a CSV file

Use the new `getGroupCensusMembers` value in the existing actionType field, which is on the FlowActionCall subtype of the Flow metadata type.

Validate the specified group census member plans

Use the new `validateGrpCensusMembersPlans` value in the existing actionType field, which is on the FlowActionCall subtype of the Flow metadata type.

Save group census member plans for the new members and update plans for the existing members

Use the new `saveGrpCensusMbrPlansData` value in the existing actionType field, which is on the FlowActionCall subtype of the Flow metadata type.

## Salesforce Flow in Insurance Policy Administration

Create an endorsement for a multi-root insurance policy

Use the new `endorseMultiRootInsPolicy` value in the existing actionType field, which is on the FlowActionCall subtype of the Flow metadata type.

Create a new multi-root insurance policy

Use the new `issueMultiRootInsurancePolicy` value in the existing actionType field, which is on the FlowActionCall subtype of the Flow metadata type.

Renew a multi-root insurance policy and its associated child policies

Use the new `renewMultiRootInsurancePolicy` value in the existing actionType field, which is on the FlowActionCall subtype of the Flow metadata type.

## Salesforce Flow in Insurance Quoting

Create a runtime context that contains the details to create a quote

Use the new `createInsuranceRating` value in the existing actionType field, which is on the FlowActionCall subtype of the Flow metadata type.

Get the rating input data for the insurance products

Use the new `getInsuranceRatingInput` value in the existing actionType field, which is on the FlowActionCall subtype of the Flow metadata type.

Recalculate the price of insurance products

Use the new `repriceInsuranceProduct` value in the existing actionType field, which is on the FlowActionCall subtype of the Flow metadata type.

Update an insurance quote

Use the new `updateInsuranceQuote` value in the existing actionType field, which is on the FlowActionCall subtype of the Flow metadata type.