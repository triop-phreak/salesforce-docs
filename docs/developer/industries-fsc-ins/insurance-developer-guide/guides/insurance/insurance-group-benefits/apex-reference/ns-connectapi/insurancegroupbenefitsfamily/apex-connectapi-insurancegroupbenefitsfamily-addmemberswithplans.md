---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: d1e21de2eab9aaaf89062b01bb2e6121305847f83fcc8e447f95149817eed737
title: addMembersWithPlans(membersWithPlansInputRepresentation, censusId)
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries-fsc-ins/insurance-developer-guide/guides/insurance/insurance-group-benefits/apex-reference/ns-connectapi/insurancegroupbenefitsfamily/apex-connectapi-insurancegroupbenefitsfamily-addmemberswithplans.md
canonical_url: https://developer.salesforce.com/docs/industries/insurance-developer-guide/guide/apex-connectapi-insurancegroupbenefitsfamily-addmemberswithplans.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 982b1b66aa9f8a0febf6050ea39bd0b6da4e9d1261bd71e0f62e5baace14e78b
products:
  - Insurance
---

# addMembersWithPlans(membersWithPlansInputRepresentation, censusId)

Add a family of group census members and their insurance plans to a group census in a single request.

## API Version

68.0

## Requires Chatter

No

## Signature

`public static ConnectApi.MembersWithPlansRepresentation addMembersWithPlans(ConnectApi.MembersWithPlansInputRepresentation membersWithPlansInputRepresentation, String censusId)`


## Parameters

**_membersWithPlansInputRepresentation_**

- Type: [ `ConnectApi.MembersWithPlansInputRepresentation`](https://developer.salesforce.com/docs/industries/insurance-developer-guide/input-classes/apex-connectapi-input-members-with-plans.md)
- Details of the members to add, the insurance plans to assign to each member, and the flow and duplicate detection settings to use while the members are processed.

**_censusId_**

- Type: String
- ID of the group census to add the members to.

## Return Value

Type: [ `ConnectApi.MembersWithPlansRepresentation` ](https://developer.salesforce.com/docs/industries/insurance-developer-guide/output-classes/apex-connectapi-output-members-with-plans.md)

## Usage

Use this method to add a family of group census members, along with the insurance plans for each member, to a group census in a single call. Specify the group census in `censusId` and the members in the `members` property of the input representation.

For each member, specify `name`. Specify the member's plans in `groupCensusMemberPlans`. The `addedPlans`, `upsertedPlans`, and `deletedPlans` properties apply only when you update members with [`updateMembersWithPlans(membersWithPlansInputRepresentation, censusId)`](https://developer.salesforce.com/docs/industries/insurance-developer-guide/guide/apex-connectapi-insurancegroupbenefitsfamily-updatememberswithplans.md).

To relate a dependent to a primary member, set the dependent's `primaryGroupCensusMemberId` and `associationWithPrimaryMbr` properties. For each plan, specify either `contractGroupPlanId` for a plan on the census's contract, or `productCode` and `rootProductCode` for an off-contract coverage.

Members are checked for duplicates by using the `FirstName`, `LastName`, `AssociationWithPrimaryMbr`, `Email`, and `GroupCensusId` fields. To include more fields in the duplicate check, specify their API names in `duplicateDetectionFields`.

Check the `isSuccess` property of the response to determine whether the operation succeeded. Request-level errors are in the top-level `errors` property, which is empty when `isSuccess` is `true`. Member-specific errors are in the `errors` property of each item in `members`.

## Example

Here's an example of how to add a primary group census member and a dependent, each with their insurance plans, from Apex code. When you add a member, don't set the `id` property, and specify the member's plans in `groupCensusMemberPlans`.



```apex
// Add group census members and their insurance plans in a single call.

final String CENSUS_ID = '0rfxx000000022IAAQ';
final String GROUP_CLASS_ID = '0rExx000000004uEAA';
final String CGP_1 = '0rgxx00000001W4AAI';
final String CGP_2 = '0rgxx00000001W3AAI';

// 1) Build the plans for the primary member.
ConnectApi.MemberPlanInputRepresentation primaryPlan1 = new ConnectApi.MemberPlanInputRepresentation();
primaryPlan1.contractGroupPlanId = CGP_1;

ConnectApi.MemberPlanInputRepresentation primaryPlan2 = new ConnectApi.MemberPlanInputRepresentation();
primaryPlan2.contractGroupPlanId = CGP_2;

// 2) Build the primary member.
ConnectApi.MemberWithPlansInputRepresentation primary = new ConnectApi.MemberWithPlansInputRepresentation();
primary.name = 'Apex AddTest Primary';
primary.firstName = 'ApexAdd';
primary.lastname = 'Primary';
primary.associationWithPrimaryMbr = 'Self';
primary.memberType = 'Primary';
primary.birthdate = '1988-03-10';
primary.gender = 'Male';
primary.email = 'apexadd.primary@example.com';
primary.groupClassId = GROUP_CLASS_ID;
primary.isOptOutAllPlans = false;
primary.isPortalUser = false;
primary.groupCensusMemberPlans = new List<ConnectApi.MemberPlanInputRepresentation>{ primaryPlan1, primaryPlan2 };

// 3) Build a dependent of the primary member.
ConnectApi.MemberPlanInputRepresentation dependentPlan = new ConnectApi.MemberPlanInputRepresentation();
dependentPlan.contractGroupPlanId = CGP_1;

ConnectApi.MemberWithPlansInputRepresentation dependent = new ConnectApi.MemberWithPlansInputRepresentation();
dependent.name = 'Apex AddTest Spouse';
dependent.firstName = 'ApexAdd';
dependent.lastname = 'Spouse';
dependent.associationWithPrimaryMbr = 'Spouse';
dependent.memberType = 'Dependent';
dependent.birthdate = '1990-07-22';
dependent.gender = 'Female';
dependent.groupClassId = GROUP_CLASS_ID;
dependent.isOptOutAllPlans = false;
dependent.isPortalUser = false;
dependent.groupCensusMemberPlans = new List<ConnectApi.MemberPlanInputRepresentation>{ dependentPlan };

// 4) Add both members to the group census.
ConnectApi.MembersWithPlansInputRepresentation input = new ConnectApi.MembersWithPlansInputRepresentation();
input.members = new List<ConnectApi.MemberWithPlansInputRepresentation>{ primary, dependent };

try {
    ConnectApi.MembersWithPlansRepresentation result =
        ConnectApi.GroupBenefitsApi.addMembersWithPlans(input, CENSUS_ID);

    System.debug('isSuccess: ' + result.isSuccess);
    for (ConnectApi.MemberWithPlansRepresentation member : result.members) {
        System.debug('memberId: ' + member.memberId
            + ', memberPlans: ' + member.memberPlans
            + ', errors: ' + member.errors);
    }
} catch (Exception e) {
    System.debug('Error while adding members with plans: ' + e.getMessage());
}

```
