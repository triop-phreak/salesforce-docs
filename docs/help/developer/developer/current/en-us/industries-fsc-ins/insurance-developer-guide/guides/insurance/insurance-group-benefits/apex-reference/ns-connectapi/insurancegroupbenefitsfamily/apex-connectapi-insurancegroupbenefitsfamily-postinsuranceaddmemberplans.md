---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: b3a1f970f1fc2a9082e5c3ce3001adbe90cf731a02e3fb7596a254a313df628b
title: postInsuranceAddMemberPlans(insuranceAddMemberPlansInputRepresentation, memberId)
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries-fsc-ins/insurance-developer-guide/guides/insurance/insurance-group-benefits/apex-reference/ns-connectapi/insurancegroupbenefitsfamily/apex-connectapi-insurancegroupbenefitsfamily-postinsuranceaddmemberplans.md
canonical_url: https://developer.salesforce.com/docs/industries/insurance-developer-guide/guide/apex-connectapi-insurancegroupbenefitsfamily-postinsuranceaddmemberplans.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 8a12ff1b44d94b4a2ed1915e0d566bb5b77397d3142aded5e93ec4bf623ce96c
products:
  - Insurance
---

# postInsuranceAddMemberPlans(insuranceAddMemberPlansInputRepresentation, memberId)

Add plans for a group census member.

## API Version

65.0

## Requires Chatter

No

## Signature

`public static ConnectApi.InsuranceAddMemberPlansOutputRepresentation postInsuranceAddMemberPlans(ConnectApi.InsuranceAddMemberPlansInputRepresentation insuranceAddMemberPlansInputRepresentation, String memberId)`

## Parameters

**_insuranceAddMemberPlansInputRepresentation_**

- Type: [ `ConnectApi.InsuranceAddMemberPlansInputRepresentation`](https://developer.salesforce.com/docs/industries/insurance-developer-guide/input-classes/apex-connectapi-input-insurance-add-member-plans.md)
- Details to add plans.

**_memberId_**

- Type: String
- ID of the group census member to add plans for.

## Return Value

Type: [ `ConnectApi.InsuranceAddMemberPlansOutputRepresentation` ](https://developer.salesforce.com/docs/industries/insurance-developer-guide/output-classes/apex-connectapi-output-insurance-add-member-plans.md)

## Example

Here's an example of how to invoke the Insurance Add Member Plans API from Apex code.



```apex
// Add Member Plan(s) for a Group Census Member via Connect API (simple version)

// 1) Create the top-level input
ConnectApi.InsuranceAddMemberPlansInputRepresentation input = new ConnectApi.InsuranceAddMemberPlansInputRepresentation();

// 2) Build one or more member plan entries
//    Required: contractGroupPlanId (the plan you want to add for the member)
//    Tip: You don't need to set groupCensusMemberId on each plan here because it's passed as a separate argument.
List<ConnectApi.GroupCensusMemberPlanInputRepresentation> plans = new List<ConnectApi.GroupCensusMemberPlanInputRepresentation>();

ConnectApi.GroupCensusMemberPlanInputRepresentation plan1 = new ConnectApi.GroupCensusMemberPlanInputRepresentation();
plan1.contractGroupPlanId = '0rgxx000000003kAAA'; // e.g., a2Cxx0000001234AAA
// Optional fields:
// plan1.name = 'Employee Medical Gold';
// plan1.id = 'existingMemberPlanIdIfUpdating'; // not used for add
plans.add(plan1);

ConnectApi.GroupCensusMemberPlanInputRepresentation plan2 = new ConnectApi.GroupCensusMemberPlanInputRepresentation();
plan2.contractGroupPlanId = '0rgxx000000003jAAA';
// If adding more plans, repeat and add to the list
plans.add(plan2);

// 3) Wrap plans list into the input
//    The wrapper expects a list container object
input.groupCensusMemberPlans = plans;

// 4) Execute the POST API
//    URL param is the Group Census Member Id the plans will be added to
String memberId = '0r6xx00000009CzAAI';

try {
    ConnectApi.InsuranceAddMemberPlansOutputRepresentation result =
        ConnectApi.InsuranceGroupBenefitsFamily.postInsuranceAddMemberPlans(input, memberId);

    System.debug('Add Member Plans result: ' + JSON.serializePretty(result));
} catch (Exception e) {
    System.debug('Error while adding member plans: ' + e.getMessage());
}

```
