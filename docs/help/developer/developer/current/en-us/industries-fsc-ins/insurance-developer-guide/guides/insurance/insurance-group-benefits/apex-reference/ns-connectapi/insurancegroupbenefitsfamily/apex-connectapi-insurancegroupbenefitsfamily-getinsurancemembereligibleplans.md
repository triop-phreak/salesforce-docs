---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: b081e70538e546289011e58cfc13c609257363a3dba69c1ae64a9ed2e34bc3b5
title: getInsuranceMemberEligiblePlans(memberId, shouldIncludeDependents)
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries-fsc-ins/insurance-developer-guide/guides/insurance/insurance-group-benefits/apex-reference/ns-connectapi/insurancegroupbenefitsfamily/apex-connectapi-insurancegroupbenefitsfamily-getinsurancemembereligibleplans.md
canonical_url: https://developer.salesforce.com/docs/industries/insurance-developer-guide/guide/apex-connectapi-insurancegroupbenefitsfamily-getinsurancemembereligibleplans.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 5039439dbf0466a86b12a1b4772238075635b3dedc97f0a58b0346a99f34c4c7
products:
  - Insurance
---

# getInsuranceMemberEligiblePlans(memberId, shouldIncludeDependents)

Get the enrollment plans for which a group census member and their dependents are eligible.

## API Version

65.0

## Requires Chatter

No

## Signature

`public static ConnectApi.InsuranceGetMembersPlans getInsuranceMemberEligiblePlans(String memberId, Boolean shouldIncludeDependents)`

## Parameters

**_memberId_**

- Type: String
- ID of the group census member.

**_shouldIncludeDependents_**

- Type: Boolean
- Indicates whether to include eligible plans for the member's dependents in the response (`true`) or not (`false`).

## Return Value

Type: [ `ConnectApi.InsuranceGetMembersPlans`](https://developer.salesforce.com/docs/industries/insurance-developer-guide/output-classes/apex-connectapi-output-insurance-get-members-plans.md)

## Example

Here's an example of how to invoke the Insurance Get Member Eligible Plans API from Apex code.



```apex
// Get Member Eligible Plans via Connect API (simple version)

// Replace with an existing Group Census Member Id
String memberId = '0r6xx00000007BrAAI';

// Optional: include dependents’ plans (requires API version >= 258)
Boolean includeDependents = true;

try {
    ConnectApi.InsuranceGetMembersPlans result =
        ConnectApi.InsuranceGroupBenefitsFamily.getInsuranceMemberEligiblePlans(memberId, includeDependents);

    System.debug('Eligible Plans response: ' + JSON.serializePretty(result));
} catch (Exception e) {
    System.debug('Error while fetching eligible plans: ' + e.getMessage());
}

```
