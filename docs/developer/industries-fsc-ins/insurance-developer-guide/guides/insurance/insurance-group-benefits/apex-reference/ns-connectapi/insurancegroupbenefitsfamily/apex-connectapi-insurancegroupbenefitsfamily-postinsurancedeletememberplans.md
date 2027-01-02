---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 94761f183e591bb416c80b984f40ddbcd39880e199102567231f95d7384540e4
title: postInsuranceDeleteMemberPlans(insuranceDeleteMemberPlansInputRepresentation, memberId)
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries-fsc-ins/insurance-developer-guide/guides/insurance/insurance-group-benefits/apex-reference/ns-connectapi/insurancegroupbenefitsfamily/apex-connectapi-insurancegroupbenefitsfamily-postinsurancedeletememberplans.md
canonical_url: https://developer.salesforce.com/docs/industries/insurance-developer-guide/guide/apex-connectapi-insurancegroupbenefitsfamily-postinsurancedeletememberplans.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 13dfa980c471fb8ddbd78e935103f21a3b4945dad8e0bf113b4297b75fd96268
products:
  - Insurance
---

# postInsuranceDeleteMemberPlans(insuranceDeleteMemberPlansInputRepresentation, memberId)

Delete the specified plans for a group census member.

## API Version

65.0

## Requires Chatter

No

## Signature

`public static ConnectApi.InsuranceDeleteMemberPlansOutputRepresentation postInsuranceDeleteMemberPlans(ConnectApi.InsuranceDeleteMemberPlansInputRepresentation insuranceDeleteMemberPlansInputRepresentation, String memberId)`

## Parameters

**_insuranceDeleteMemberPlansInputRepresentation_**

- Type: [ `ConnectApi.InsuranceDeleteMemberPlansInputRepresentation`](https://developer.salesforce.com/docs/industries/insurance-developer-guide/input-classes/apex-connectapi-input-insurance-delete-member-plans.md)
- The input representation containing the list of plans to delete.

**_memberId_**

- Type: String
- ID of the group census member whose plans are being deleted.

## Return Value

Type: [ `ConnectApi.InsuranceDeleteMemberPlansOutputRepresentation` ](https://developer.salesforce.com/docs/industries/insurance-developer-guide/output-classes/apex-connectapi-output-insurance-delete-member-plans.md)

## Example

Here's an example of how to invoke the Insurance Delete Member Plans API from Apex code.



```apex
// Delete Member Plan(s) for a Group Census Member via Connect API (simple version)

// 1) Create the top-level input
ConnectApi.InsuranceDeleteMemberPlansInputRepresentation input = new ConnectApi.InsuranceDeleteMemberPlansInputRepresentation();
// 2) Provide the list of existing Group Census Member Plan record Ids to delete
//    Uses a simple string list wrapper
List<String> planIdsToDelete = new List<String>{
    '0rgxx000000003LAAQ',
    '0rgxx000000003UAAQ'
};
input.plans = planIdsToDelete;
// 3) Execute the POST Delete Member Plans API
//  URL param is the Group Census Member Id whose plans you want to delete
String memberId = '0r6xx00000004LGAAY';
try {
    ConnectApi.InsuranceDeleteMemberPlansOutputRepresentation result =
        ConnectApi.InsuranceGroupBenefitsFamily.postInsuranceDeleteMemberPlans(input, memberId);
    System.debug('Delete Member Plans result: ' + JSON.serializePretty(result));
} catch (Exception e) {
    System.debug('Error while deleting member plans: ' + e.getMessage());
}

```
