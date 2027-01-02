---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 28d27f8d3507e8e6026a6d856fefe3b90838ba2ce7e450d76533010fb6ec210a
title: postInsuranceIndividualEnrollment(insuranceIndividualEnrollmentInputParam, memberId)
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries-fsc-ins/insurance-developer-guide/guides/insurance/insurance-group-benefits/apex-reference/ns-connectapi/insurancegroupbenefitsfamily/apex-connectapi-insgroupbenefits-postindividualenrollment.md
canonical_url: https://developer.salesforce.com/docs/industries/insurance-developer-guide/guide/apex-connectapi-insgroupbenefits-postindividualenrollment.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: aba15d6aab587e8ec0444d553319cf60564397c74af0bec3653492b441f3d8b4
products:
  - Insurance
---

# postInsuranceIndividualEnrollment(insuranceIndividualEnrollmentInputParam, memberId)

Enroll a group census member in one or more insurance plans, creating the necessary policy records.

## API Version

65.0

## Requires Chatter

No

## Signature

`public static ConnectApi.InsuranceIndividualEnrollmentOutputRepresentation postInsuranceIndividualEnrollment(ConnectApi.InsuranceIndividualEnrollmentInputRepresentation insuranceIndividualEnrollmentInputParam, String memberId)`

## Parameters

**_insuranceIndividualEnrollmentInputParam_**

- Type: [`ConnectApi.InsuranceIndividualEnrollmentInputRepresentation`](https://developer.salesforce.com/docs/industries/insurance-developer-guide/input-classes/apex-connectapi-input-insurance-individual-enrollment.md)
- Details of the plans to enroll the member in.

**_memberId_**

- Type: String
- ID of the Group Census Member to enroll.

## Return Value

Type: [`ConnectApi.InsuranceIndividualEnrollmentOutputRepresentation`](https://developer.salesforce.com/docs/industries/insurance-developer-guide/output-classes/apex-connectapi-output-insurance-individual-enrollment.md)

## Example

Here's an example of how to invoke the Individual Enrollment API from Apex code.



```apex
// Individual Enrollment via Connect API (simple version)

// 1) Create the top-level input
ConnectApi.InsuranceIndividualEnrollmentInputRepresentation input =
    new ConnectApi.InsuranceIndividualEnrollmentInputRepresentation();

// Required: target plan (Contract Group Plan Id)
input.plan = '0rgxx00000000CcAAI';

// Optional: specify a processing flow if your org uses one
// input.flowName = 'DefaultEnrollmentFlow';

// Optional: recalculate premiums (default true). Set to false to reuse
// premiums from existing GroupCensusMemberPlan records.
input.shouldReprice = true;

// 2) Execute the POST API with the Group Census Member Id
String memberId = '0r6xx00000007G2AAI';

try {
    ConnectApi.InsuranceIndividualEnrollmentOutputRepresentation result =
        ConnectApi.InsuranceGroupBenefitsFamily.postInsuranceIndividualEnrollment(input, memberId);

    System.debug('Individual Enrollment result: ' + JSON.serializePretty(result));
} catch (Exception e) {
    System.debug('Error during individual enrollment: ' + e.getMessage());
}
```
