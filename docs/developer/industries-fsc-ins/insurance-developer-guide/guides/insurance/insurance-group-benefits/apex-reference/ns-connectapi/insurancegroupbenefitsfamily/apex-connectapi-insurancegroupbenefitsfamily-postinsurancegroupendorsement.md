---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: b1d479d87c9463fb848b13062807cced303b7f0580d0a82485e474077ca3d3af
title: postInsuranceGroupEndorsement(censusId, insuranceGroupEndorsementInputRepresentation)
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries-fsc-ins/insurance-developer-guide/guides/insurance/insurance-group-benefits/apex-reference/ns-connectapi/insurancegroupbenefitsfamily/apex-connectapi-insurancegroupbenefitsfamily-postinsurancegroupendorsement.md
canonical_url: https://developer.salesforce.com/docs/industries/insurance-developer-guide/guide/apex-connectapi-insurancegroupbenefitsfamily-postinsurancegroupendorsement.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: bfbb5a6c794c5d3b7fd9be135bc9969faa1f0820f5511b01ff3f2ad7b79ea196
products:
  - Insurance
---

# postInsuranceGroupEndorsement(censusId, insuranceGroupEndorsementInputRepresentation)

Apply mid-term contract adjustments to the eligible member policies in a group census. Use this method after an endorsed contract version is created so that member policies reflect the contract changes.

## API Version

68.0

## Requires Chatter

No

## Signature

`public static ConnectApi.InsuranceGroupEndorsementRepresentation postInsuranceGroupEndorsement(String censusId, ConnectApi.InsuranceGroupEndorsementInputRepresentation insuranceGroupEndorsementInputRepresentation)`


## Parameters

**_censusId_**

- Type: String
- ID of the group census whose eligible member policies are updated based on the contract mid-term adjustment.

**_insuranceGroupEndorsementInputRepresentation_**

- Type: [ `ConnectApi.InsuranceGroupEndorsementInputRepresentation`](https://developer.salesforce.com/docs/industries/insurance-developer-guide/input-classes/apex-connectapi-input-insurance-group-endorsement.md)
- Optional flow and repricing settings that are used to apply the contract adjustments to member policies.

## Return Value

Type: [ `ConnectApi.InsuranceGroupEndorsementRepresentation` ](https://developer.salesforce.com/docs/industries/insurance-developer-guide/output-classes/apex-connectapi-output-insurance-group-endorsement.md)

## Usage

Use this method to apply mid-term contract adjustments to the eligible member policies in a group census. Specify the census in `censusId`. All properties on the input representation are optional.

To use a custom flow, set `flowName` to the flow's API name. If you omit `flowName`, the method uses `ind_ins_grpben__ApplyCntrAdjMbrPlcy`. Set `shouldReprice` to `false` to keep the premiums from the existing `GroupCensusMemberPlan` records instead of recalculating them. The default value is `true`.

The census upload must be finished before you apply the adjustment. The method runs asynchronously. Use the `requestId` in the response to track the job. Errors that occur while validating or scheduling the job are in the `errors` property.

## Example

This example applies mid-term contract adjustments to the eligible member policies in a group census and recalculates premiums. Complete the census upload before you run this method.



```apex
// Apply mid-term contract adjustments to eligible member policies.
// The census upload must be finished before adjusting.

final String CENSUS_ID = '0rfxx000000022IAAQ';

ConnectApi.InsuranceGroupEndorsementInputRepresentation input =
    new ConnectApi.InsuranceGroupEndorsementInputRepresentation();
input.shouldReprice = true;
// input.flowName = 'ind_ins_grpben__ApplyCntrAdjMbrPlcy';   // optional; omit to use the default flow

try {
    ConnectApi.InsuranceGroupEndorsementRepresentation result =
        ConnectApi.GroupBenefitsApi.postInsuranceGroupEndorsement(CENSUS_ID, input);

    System.debug('requestId: ' + result.requestId);
    System.debug('errors: ' + result.errors);
} catch (Exception e) {
    System.debug('Error while applying contract adjustments: ' + e.getMessage());
}

```

This example uses the default flow and the default repricing behavior (`shouldReprice` is `true`).



```apex
// Apply mid-term contract adjustments with defaults: default flow, shouldReprice = true.

final String CENSUS_ID = '0rfxx000000022IAAQ';

ConnectApi.InsuranceGroupEndorsementInputRepresentation input =
    new ConnectApi.InsuranceGroupEndorsementInputRepresentation();

try {
    ConnectApi.InsuranceGroupEndorsementRepresentation result =
        ConnectApi.GroupBenefitsApi.postInsuranceGroupEndorsement(CENSUS_ID, input);

    System.debug('requestId: ' + result.requestId);
    System.debug('errors: ' + result.errors);
} catch (Exception e) {
    System.debug('Error while applying contract adjustments: ' + e.getMessage());
}

```
