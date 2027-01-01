---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 66a2ac03b7a97d4761586bf39a3ae9519867dbb4e8ce8b9f660ae2099abedca4
title: New and Changed Invocable Actions in Insurance Claims Management
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/release-notes/264-0-0/rn_insurance_claims_management_changed_invocable_actions.md
canonical_url: https://help.salesforce.com/s/articleView?id=release-notes.rn_insurance_claims_management_changed_invocable_actions.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 65844522dc55e3e24055d9a9a2c5e567cff8cc370c53751e58ef739469b7eb2d
description: Check whether the user has sufficient financial authority to pay a payment detail record. Set loss and expense reserves when you create or update a claim, retrieve the current reserve amounts when you get a claim, and control pre-payment checks and retrieve remaining reserve amounts when you pay or make an ex gratia payment for a claim coverage payment detail, by using the updated standard invocable actions.
products:
  - Cross Cloud
release: "264"
---
# New and Changed Invocable Actions in Insurance Claims Management

Check whether the user has sufficient financial authority to pay a payment detail record. Set loss and expense reserves when you create or update a claim, retrieve the current reserve amounts when you get a claim, and control pre-payment checks and retrieve remaining reserve amounts when you pay or make an ex gratia payment for a claim coverage payment detail, by using the updated standard invocable actions.

## New Invocable Action

Check whether the currently authenticated user has sufficient financial authority to approve a claim coverage payment detail record

Use the new checkFinancialAuthority action.

## Changed Invocable Actions

Set loss and expense reserve amounts and adjustment reasons when you create a claim

Use the updated createClaim action.

Set loss and expense reserve amounts and adjustment reasons when you update a claim

Use the updated updateClaim action.

Get the loss and expense reserve amounts for a claim in the response

Use the updated getClaim action.

Run financial authority and reserve-limit checks before payment, and get financial authority details and remaining reserve amounts in the response

Use the updated payClaimCvrPaymentDetail action.

Run financial authority and reserve-limit checks before an ex gratia payment, and get financial authority details, remaining reserve amounts, and warnings in the response

Use the updated payExGratiaClaimCvrPymtDetail action.

#### See Also

- [_Insurance Developer Guide_: Insurance Claims Standard Invocable Actions](https://developer.salesforce.com/docs/atlas.en-us.insurance_developer_guide.meta/insurance_developer_guide/insurance_claim_invocable_actions_parent.htm)
- [_Insurance Developer Guide_: Create Claim Action](https://developer.salesforce.com/docs/atlas.en-us.insurance_developer_guide.meta/insurance_developer_guide/actions_obj_create_claim.htm)
- [_Insurance Developer Guide_: Update Claim Action](https://developer.salesforce.com/docs/atlas.en-us.insurance_developer_guide.meta/insurance_developer_guide/actions_obj_update_claim.htm)
- [_Insurance Developer Guide_: Get Claim Action](https://developer.salesforce.com/docs/atlas.en-us.insurance_developer_guide.meta/insurance_developer_guide/actions_obj_get_claim.htm)
- [_Insurance Developer Guide_: Pay Claim Coverage Payment Detail Action](https://developer.salesforce.com/docs/atlas.en-us.insurance_developer_guide.meta/insurance_developer_guide/actions_obj_pay_claim_coverage_payment_detail.htm)
- [_Insurance Developer Guide_: Pay Ex Gratia Claim Coverage Payment Detail Action](https://developer.salesforce.com/docs/atlas.en-us.insurance_developer_guide.meta/insurance_developer_guide/actions_obj_pay_ex_gratia_claim_cvr_payment_detail.htm)