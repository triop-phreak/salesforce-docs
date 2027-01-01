---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 398875627ebe31c0590cd5f6492749590d873a910bd52040e5c47de60ec69b8b
title: APIs and Invocable Actions in Insurance Policy Administration
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/insurance_admin_policies_apis_ia.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.insurance_admin_policies_apis_ia.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 77762a4d737aeafe063da415f70f17b2eebaf5a69c45526230937a8bde2c000b
description: Enhance your insurance policy administration with policy APIs and invocable actions. These APIs integrate seamlessly with Omniscripts to help you efficiently manage policy data. Use the invocable actions in Salesforce flows to manage policies. An Insurance Policy Transaction record is created, categorizing the transaction for the insurance policy. Premium amounts and taxes are prorated based on the effective dates, if applicable. Tax details are stored in the InsurancePolicySurcharge object.
products:
  - Insurance
release: "264"
---
# APIs and Invocable Actions in Insurance Policy Administration

Enhance your insurance policy administration with policy APIs and invocable actions. These APIs integrate seamlessly with Omniscripts to help you efficiently manage policy data. Use the invocable actions in Salesforce flows to manage policies. An Insurance Policy Transaction record is created, categorizing the transaction for the insurance policy. Premium amounts and taxes are prorated based on the effective dates, if applicable. Tax details are stored in the InsurancePolicySurcharge object.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions with the DigitalInsuranceProductAdministrationAddOn, DigitalInsurancePolicyAdministrationAddOn, DigitalInsuranceProductRuntimeCCAddOn, and DigitalInsuranceProductRuntimePCAddOn licenses.</td></tr></tbody></table>

Policy APIs and invocable actions support multi-level coverages for both single-root and multi-root policies.

## APIs

Issue Insurance Policy

This API takes the context ID provided in the input JSON to generate a new insurance policy. You can also include optional fields and additional information in the input JSON. The API then returns the new policy ID in the output JSON.

Endorse Insurance Policy

This API takes the context ID and effective date of endorsement from the input JSON to endorse the latest version of the insurance policy. You can also include other optional fields and additional details in the input JSON. The API then returns the ID of the endorsed policy version in the output JSON.

Renew Insurance Policy

This API uses the context ID of an existing policy to generate a renewal policy. You can modify the renewal date and also add optional fields and additional information in the input JSON. The API then returns the renewed policy ID in the output JSON.

Cancel Insurance Policy

This API takes the effective date of cancellation from the input JSON to cancel the insurance policy versions. You can advance the cancellation date within the policy term, but you can’t postpone the cancellation.

Get Insurance Policy Details

This API returns the ID of the context or JSON with Insurance Policy details. This includes related assets, participants, and coverages. You can use query parameters to request additional information.

## Invocable Actions

Issue Insurance Policy

This action issues an insurance policy by using a set of user inputs that represent policy details.

Endorse Insurance Policy

This action endorses the latest version of the insurance policy by using a set of user inputs that represent policy details.

Renew Insurance Policy

This action renews an insurance policy by using a set of user inputs that represent policy details.

Cancel Insurance Policy

This action cancels an insurance policy by using a set of user inputs that represent policy details.

Get Insurance Policy

This action gets the details of an insurance policy.

#### See Also

- [Insurance Policy Connect APIs](https://developer.salesforce.com/docs/atlas.en-us.insurance_developer_guide.meta/insurance_developer_guide/insurance_policy_business_api_overview.htm)
- [Insurance Policy Invocable Actions](https://developer.salesforce.com/docs/atlas.en-us.insurance_developer_guide.meta/insurance_developer_guide/insurance_policy_invocable_actions_parent.htm)