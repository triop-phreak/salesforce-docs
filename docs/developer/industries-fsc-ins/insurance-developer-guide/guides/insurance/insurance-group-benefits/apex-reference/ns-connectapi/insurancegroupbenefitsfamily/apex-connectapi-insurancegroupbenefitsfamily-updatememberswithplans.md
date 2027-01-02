---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 6fdb48e92c2d8dc4c523ed19e786637f7ac870aa19fce0fddce670af279f2f98
title: updateMembersWithPlans(membersWithPlansInputRepresentation, censusId)
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries-fsc-ins/insurance-developer-guide/guides/insurance/insurance-group-benefits/apex-reference/ns-connectapi/insurancegroupbenefitsfamily/apex-connectapi-insurancegroupbenefitsfamily-updatememberswithplans.md
canonical_url: https://developer.salesforce.com/docs/industries/insurance-developer-guide/guide/apex-connectapi-insurancegroupbenefitsfamily-updatememberswithplans.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: c0cf6eafa64762b923309eb38aa9a3652450c68d72c2aefb34b2e547ae9515c1
products:
  - Insurance
---

# updateMembersWithPlans(membersWithPlansInputRepresentation, censusId)

Update a family of group census members and their insurance plans in a group census in a single request.

## API Version

68.0

## Requires Chatter

No

## Signature

`public static ConnectApi.MembersWithPlansRepresentation updateMembersWithPlans(ConnectApi.MembersWithPlansInputRepresentation membersWithPlansInputRepresentation, String censusId)`


## Parameters

**_membersWithPlansInputRepresentation_**

- Type: [ `ConnectApi.MembersWithPlansInputRepresentation`](https://developer.salesforce.com/docs/industries/insurance-developer-guide/input-classes/apex-connectapi-input-members-with-plans.md)
- Details of the members to update, identified by the `id` property of each member, along with the insurance plans to add, update, or remove for each member.

**_censusId_**

- Type: String
- ID of the group census that the members belong to.

## Return Value

Type: [ `ConnectApi.MembersWithPlansRepresentation` ](https://developer.salesforce.com/docs/industries/insurance-developer-guide/output-classes/apex-connectapi-output-members-with-plans.md)

## Usage

Use this method to update a family of group census members, along with the insurance plans for each member, in a single call. Specify the group census in `censusId` and the members in the `members` property of the input representation.

Each member must specify the `id` of an existing `GroupCensusMember` record. Specify plan changes in `addedPlans` to add plans, in `upsertedPlans` to add or update plans, and in `deletedPlans` to remove plans by `GroupCensusMemberPlan` ID. The `groupCensusMemberPlans` property applies only when you add members with [`addMembersWithPlans(membersWithPlansInputRepresentation, censusId)`](https://developer.salesforce.com/docs/industries/insurance-developer-guide/guide/apex-connectapi-insurancegroupbenefitsfamily-addmemberswithplans.md).

For each plan that you add or update, specify either `contractGroupPlanId` for a plan on the census's contract, or `productCode` and `rootProductCode` for an off-contract coverage.

Check the `isSuccess` property of the response to determine whether the operation succeeded. Request-level errors are in the top-level `errors` property, which is empty when `isSuccess` is `true`. Member-specific errors are in the `errors` property of each item in `members`.

## Example

Here's an example of how to update a group census member and the member's insurance plans from Apex code. Identify each member by its `id` property, and specify plan changes in `addedPlans`, `upsertedPlans`, and `deletedPlans` rather than in `groupCensusMemberPlans`.



```apex
// Update group census members and their insurance plans in a single request.

final String CENSUS_ID = '0rfxx000000022IAAQ';
final String CGP_TO_UPSERT = '0rgxx00000001W3AAI';
final String CGP_TO_ADD = '0rgxx00000001W4AAI';

// 1) Locate the member to update.
List<GroupCensusMember> found = [
    SELECT Id FROM GroupCensusMember
    WHERE GroupCensusId = :CENSUS_ID
      AND FirstName = 'ApexAdd' AND Lastname = 'Primary'
    ORDER BY CreatedDate DESC LIMIT 1
];
if (found.isEmpty()) {
    System.debug('No matching group census member found.');
    return;
}
String memberId = found[0].Id;

// 2) Collect the member plans to remove.
List<String> plansToDelete = new List<String>();
for (GroupCensusMemberPlan plan : [
    SELECT Id FROM GroupCensusMemberPlan
    WHERE GroupCensusMemberId = :memberId LIMIT 1
]) {
    plansToDelete.add(plan.Id);
}

// 3) Build the plans to add or update.
ConnectApi.MemberPlanInputRepresentation upsertedPlan = new ConnectApi.MemberPlanInputRepresentation();
upsertedPlan.contractGroupPlanId = CGP_TO_UPSERT;

ConnectApi.MemberPlanInputRepresentation addedPlan = new ConnectApi.MemberPlanInputRepresentation();
addedPlan.contractGroupPlanId = CGP_TO_ADD;

// 4) Update the member details and the member's plans.
ConnectApi.MemberWithPlansInputRepresentation member = new ConnectApi.MemberWithPlansInputRepresentation();
member.id = memberId;
member.email = 'apexupdate.primary@example.com';
member.city = 'San Francisco';
member.state = 'CA';
member.postalCode = '94105';
member.annualEligibleSalary = 125000.00;
member.smokerStatus = 'Non-Smoker';
member.upsertedPlans = new List<ConnectApi.MemberPlanInputRepresentation>{ upsertedPlan };
member.addedPlans = new List<ConnectApi.MemberPlanInputRepresentation>{ addedPlan };
member.deletedPlans = plansToDelete;

ConnectApi.MembersWithPlansInputRepresentation input = new ConnectApi.MembersWithPlansInputRepresentation();
input.members = new List<ConnectApi.MemberWithPlansInputRepresentation>{ member };

try {
    ConnectApi.MembersWithPlansRepresentation result =
        ConnectApi.GroupBenefitsApi.updateMembersWithPlans(input, CENSUS_ID);

    System.debug('isSuccess: ' + result.isSuccess);
    for (ConnectApi.MemberWithPlansRepresentation updated : result.members) {
        System.debug('memberId: ' + updated.memberId
            + ', memberPlans: ' + updated.memberPlans
            + ', errors: ' + updated.errors);
    }
} catch (Exception e) {
    System.debug('Error while updating members with plans: ' + e.getMessage());
}

```
