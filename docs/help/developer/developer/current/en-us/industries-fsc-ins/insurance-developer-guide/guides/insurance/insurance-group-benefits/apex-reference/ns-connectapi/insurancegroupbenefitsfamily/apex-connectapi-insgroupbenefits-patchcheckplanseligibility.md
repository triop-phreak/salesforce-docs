---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 1147dc2984a63f0ba6f6e56836552fa0292b03e7004e9062382d7d15896183e0
title: patchInsuranceCheckPlansEligibility(plansEligibilityInputParamWithContextId, memberId)
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries-fsc-ins/insurance-developer-guide/guides/insurance/insurance-group-benefits/apex-reference/ns-connectapi/insurancegroupbenefitsfamily/apex-connectapi-insgroupbenefits-patchcheckplanseligibility.md
canonical_url: https://developer.salesforce.com/docs/industries/insurance-developer-guide/guide/apex-connectapi-insgroupbenefits-patchcheckplanseligibility.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 6badf82528400490cd39dd7795fa002239254733d5749f6d9f9c366641c10b14
products:
  - Insurance
---

# patchInsuranceCheckPlansEligibility(plansEligibilityInputParamWithContextId, memberId)

Check the eligibility of a group census member for a set of added and deleted plans within an existing context.

## API Version

65.0

## Requires Chatter

No

## Signature

`public static ConnectApi.InsurancePlansEligibilityOutputRepresentation patchInsuranceCheckPlansEligibility(ConnectApi.InsurancePlansEligibilityPatchInputRepresentation plansEligibilityInputParamWithContextId, String memberId)`

## Parameters

**_plansEligibilityInputParamWithContextId_**

- Type: [ `ConnectApi.InsurancePlansEligibilityPatchInputRepresentation`](https://developer.salesforce.com/docs/industries/insurance-developer-guide/input-classes/apex-connectapi-input-insurance-plans-eligibility-patch.md)
- Input representation that contains the context ID and the plans that must be added or removed.

**_memberId_**

- Type: String
- ID of the group census member whose eligibility must be checked.

## Return Value

Type: [ `ConnectApi.InsurancePlansEligibilityOutputRepresentation` ](https://developer.salesforce.com/docs/industries/insurance-developer-guide/output-classes/apex-connectapi-output-insurance-plans-eligibility.md)

## Example



```apex
// Plans Eligibility (PATCH) via Connect API

// 1) Build the patch input
ConnectApi.InsurancePlansEligibilityPatchInputRepresentation input =
    new ConnectApi.InsurancePlansEligibilityPatchInputRepresentation();

// Required: contextId from a prior eligibility session (POST response)
input.contextId = '0000000i14tq18g00291764218838971ecb8e4a0905c434cbe3f9beeb9f0739e';

// Plans to add
ConnectApi.InsuranceGroupPlanInputRepresentation addPlan =
    new ConnectApi.InsuranceGroupPlanInputRepresentation();
addPlan.planId = '0rgIU0000002WZIYA2';
input.addedPlans = new List<ConnectApi.InsuranceGroupPlanInputRepresentation>{ addPlan };

// Plans to remove
ConnectApi.InsuranceGroupPlanInputRepresentation removePlan =
    new ConnectApi.InsuranceGroupPlanInputRepresentation();
removePlan.planId = '0rgIU0000002WZIYA2';
input.deletedPlans = new List<ConnectApi.InsuranceGroupPlanInputRepresentation>{ removePlan };

// 2) Execute the PATCH with the same Group Census Member Id
String memberId = '0r6SG00000091EbYAI';

try {
    ConnectApi.InsurancePlansEligibilityOutputRepresentation result =
        ConnectApi.InsuranceGroupBenefitsFamily.patchInsuranceCheckPlansEligibility(
            input,
            memberId
        );

    System.debug('Eligibility (PATCH) result: ' + JSON.serializePretty(result));
} catch (Exception e) {
    System.debug('Eligibility (PATCH) error: ' + e.getMessage());
}

```
