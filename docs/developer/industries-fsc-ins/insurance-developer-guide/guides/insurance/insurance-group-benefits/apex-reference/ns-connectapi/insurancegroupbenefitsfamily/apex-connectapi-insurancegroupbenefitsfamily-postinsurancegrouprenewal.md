---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 85af7bd369e9d2cf3e1b2bc0979873cf675c59b4c2cb929765932376629f7ad2
title: postInsuranceGroupRenewal(censusId, insuranceGroupRenewalInputRepresentation)
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries-fsc-ins/insurance-developer-guide/guides/insurance/insurance-group-benefits/apex-reference/ns-connectapi/insurancegroupbenefitsfamily/apex-connectapi-insurancegroupbenefitsfamily-postinsurancegrouprenewal.md
canonical_url: https://developer.salesforce.com/docs/industries/insurance-developer-guide/guide/apex-connectapi-insurancegroupbenefitsfamily-postinsurancegrouprenewal.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: ff944a4521d3ee9be90ef13648f77001a060f7c0efda8de9ee34eca8c0501cd6
products:
  - Insurance
---

# postInsuranceGroupRenewal(censusId, insuranceGroupRenewalInputRepresentation)

Renew insurance policies of group census members for a contract renewal. Use this method to create insurance policies under the renewed contract for each primary census member, link the new policies to their previous policies, and record renewal transactions.

## API Version

68.0

## Requires Chatter

No

## Signature

`public static ConnectApi.InsuranceGroupRenewalRepresentation postInsuranceGroupRenewal(String censusId, ConnectApi.InsuranceGroupRenewalInputRepresentation insuranceGroupRenewalInputRepresentation)`


## Parameters

**_censusId_**

- Type: String
- ID of the group census whose primary members' policies must be renewed.

**_insuranceGroupRenewalInputRepresentation_**

- Type: [ `ConnectApi.InsuranceGroupRenewalInputRepresentation`](https://developer.salesforce.com/docs/industries/insurance-developer-guide/input-classes/apex-connectapi-input-insurance-group-renewal.md)
- Optional flow and repricing settings that are used to renew member policies.

## Return Value

Type: [ `ConnectApi.InsuranceGroupRenewalRepresentation` ](https://developer.salesforce.com/docs/industries/insurance-developer-guide/output-classes/apex-connectapi-output-insurance-group-renewal.md)

## Usage

Use this method to renew insurance policies of group census members for a contract renewal. Specify a group census whose type is Renewal in `censusId`. All properties on the input representation are optional.

To use a custom flow, set `flowName` to the flow's API name. If you omit `flowName`, the method uses the default `RenewMemberPolicies` flow. Set `shouldReprice` to `false` to keep the premiums from the existing `GroupCensusMemberPlan` records instead of recalculating them. The default value is `true`.

The method runs asynchronously. It creates insurance policies under the renewed contract for each primary census member, links the new policies to their previous policies, and records renewal transactions. Use the `requestId` in the response to track the job. Errors that occur while validating or scheduling the job are in the `errors` property.

## Example

This example renews member policies for a group census whose type is Renewal. It uses the `RenewMemberPolicies` flow and reuses existing `GroupCensusMemberPlan` premiums instead of recalculating them. Provide only the input properties that you want to override.



```apex
// Renew member policies for a contract renewal.
// The group census type must be Renewal.

final String CENSUS_ID = '0rfxx000000022IAAQ';
final String RENEWAL_FLOW = 'RenewMemberPolicies';   // optional; default flow when omitted

ConnectApi.InsuranceGroupRenewalInputRepresentation input =
    new ConnectApi.InsuranceGroupRenewalInputRepresentation();
input.flowName = RENEWAL_FLOW;   // optional — omit to use the default RenewMemberPolicies flow
input.shouldReprice = false;     // optional — default true; false reuses existing GCMP premiums

try {
    ConnectApi.InsuranceGroupRenewalRepresentation result =
        ConnectApi.GroupBenefitsApi.postInsuranceGroupRenewal(CENSUS_ID, input);

    System.debug('requestId: ' + result.requestId);
    System.debug('errors: ' + result.errors);
} catch (Exception e) {
    System.debug('Error while renewing member policies: ' + e.getMessage());
}

```

This example renews with the default `RenewMemberPolicies` flow and repricing on (`shouldReprice` is `true`). The entire input is optional in this example.



```apex
// Renew member policies with defaults: RenewMemberPolicies flow, shouldReprice = true.

final String CENSUS_ID = '0rfxx000000022IAAQ';

ConnectApi.InsuranceGroupRenewalInputRepresentation input =
    new ConnectApi.InsuranceGroupRenewalInputRepresentation();

try {
    ConnectApi.InsuranceGroupRenewalRepresentation result =
        ConnectApi.GroupBenefitsApi.postInsuranceGroupRenewal(CENSUS_ID, input);

    System.debug('requestId: ' + result.requestId);
    System.debug('errors: ' + result.errors);
} catch (Exception e) {
    System.debug('Error while renewing member policies: ' + e.getMessage());
}

```
