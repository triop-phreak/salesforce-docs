---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 94e811c9391a36abfa6a02525664e716e3c769521f6c6055b77de2d09578d3bb
title: patchInsuranceUpdateMemberPlans(insuranceUpdateMemberPlansInput, memberId)
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries-fsc-ins/insurance-developer-guide/guides/insurance/insurance-group-benefits/apex-reference/ns-connectapi/insurancegroupbenefitsfamily/apex-connectapi-insurancegroupbenefitsfamily-patchinsuranceupdatememberplans.md
canonical_url: https://developer.salesforce.com/docs/industries/insurance-developer-guide/guide/apex-connectapi-insurancegroupbenefitsfamily-patchinsuranceupdatememberplans.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 84b91f674158e00d2ae13db239fc1960dcf8b508e02a94b825ba6c58bb6c17c6
products:
  - Insurance
---

# patchInsuranceUpdateMemberPlans(insuranceUpdateMemberPlansInput, memberId)

Update the plans that are associated with a group census member.

## API Version

65.0

## Requires Chatter

No

## Signature

`public static ConnectApi.InsuranceUpdateMemberPlansOutputRepresentation patchInsuranceUpdateMemberPlans(ConnectApi.InsuranceUpdateMemberPlansInputRepresentation insuranceUpdateMemberPlansInput, String memberId)`

## Parameters

**_insuranceUpdateMemberPlansInput_**

- Type: [ `ConnectApi.InsuranceUpdateMemberPlansInputRepresentation`](https://developer.salesforce.com/docs/industries/insurance-developer-guide/input-classes/apex-connectapi-input-insurance-update-member-plans.md)
- Details to update the insurance plans for the census member.

**_memberId_**

- Type: String
- ID of the group census member whose plans must be updated.

## Return Value

Type: [ `ConnectApi.InsuranceUpdateMemberPlansOutputRepresentation` ](https://developer.salesforce.com/docs/industries/insurance-developer-guide/output-classes/apex-connectapi-output-insurance-update-member-plans.md)

## Example

Here's an example of how to invoke the Insurance Update Member Plans API from Apex code.



```apex
// Update Member Plan(s) for a Group Census Member via Connect API (simple version)

// 1) Create the top-level input
ConnectApi.InsuranceUpdateMemberPlansInputRepresentation input = new ConnectApi.InsuranceUpdateMemberPlansInputRepresentation();

// 2) Plans to ADD (provide Contract Group Plan Ids to add)
List<ConnectApi.GroupCensusMemberPlanInputRepresentation> added = new List<ConnectApi.GroupCensusMemberPlanInputRepresentation>();

ConnectApi.GroupCensusMemberPlanInputRepresentation addPlan1 = new ConnectApi.GroupCensusMemberPlanInputRepresentation();
addPlan1.contractGroupPlanId = '0rgxx000000003UAAQ'; // e.g., a2Cxx0000001234AAA
added.add(addPlan1);

// Assign added plans
input.addedPlans = added;

// 3) Plans to DELETE (provide existing Group Census Member Plan record Ids)
input.deletedPlans = new List<String>{
    // 'REPLACE_WITH_MEMBER_PLAN_ID_1',
    // 'REPLACE_WITH_MEMBER_PLAN_ID_2'
};

// 4) Execute the PATCH API with the Group Census Member Id
String memberId = '0r6xx00000004LGAAY';

try {
    ConnectApi.InsuranceUpdateMemberPlansOutputRepresentation result =
        ConnectApi.InsuranceGroupBenefitsFamily.patchInsuranceUpdateMemberPlans(input, memberId);

    System.debug('Update Member Plans result: ' + JSON.serializePretty(result));
} catch (Exception e) {
    System.debug('Error while updating member plans: ' + e.getMessage());
}

```
