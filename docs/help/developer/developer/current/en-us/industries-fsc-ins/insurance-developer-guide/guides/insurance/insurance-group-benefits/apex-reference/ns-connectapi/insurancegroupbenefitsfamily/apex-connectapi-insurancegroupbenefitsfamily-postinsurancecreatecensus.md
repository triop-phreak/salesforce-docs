---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 35227f8cceb2cc2e08569637b68d6b1ca78939d359bcf370954d3024fe681a9d
title: postInsuranceCreateCensus(createCensusInputParam, contractId)
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries-fsc-ins/insurance-developer-guide/guides/insurance/insurance-group-benefits/apex-reference/ns-connectapi/insurancegroupbenefitsfamily/apex-connectapi-insurancegroupbenefitsfamily-postinsurancecreatecensus.md
canonical_url: https://developer.salesforce.com/docs/industries/insurance-developer-guide/guide/apex-connectapi-insurancegroupbenefitsfamily-postinsurancecreatecensus.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: def67d6d509a3f96d386b17cee6e4675a3cdf6074901b27676e6fc471c0415d4
products:
  - Insurance
---

# postInsuranceCreateCensus(createCensusInputParam, contractId)

Generate a group census from the policies on an existing group benefits contract.

## API Version

67.0

## Requires Chatter

No

## Signature

`public static ConnectApi.InsuranceGenerateCensusRepresentation postInsuranceCreateCensus(ConnectApi.InsuranceGenerateCensusInputRepresentation createCensusInputParam, String contractId)`


## Parameters

**_createCensusInputParam_**

- Type: [ `ConnectApi.InsuranceGenerateCensusInputRepresentation`](https://developer.salesforce.com/docs/industries/insurance-developer-guide/input-classes/apex-connectapi-input-insurance-generate-census.md)
- Census name and type, optional policy date, filters, and generation options used to create the group census.

**_contractId_**

- Type: String
- ID of the insurance contract whose policies are used to generate the group census.

## Return Value

Type: [ `ConnectApi.InsuranceGenerateCensusRepresentation` ](https://developer.salesforce.com/docs/industries/insurance-developer-guide/output-classes/apex-connectapi-output-insurance-generate-census.md)

## Usage

Use this method to generate a group census from the policies on an existing group benefits contract. Specify the contract in `contractId` and the census type in `censusType`, such as Enrollment or Quote. Optionally set `censusName`.

This method runs asynchronously and returns a `requestId` that you can use to track the job. To retry a failed run, pass that `requestId` on the next call.

Set `policyEffectiveDate` in `yyyy-MM-dd` format to select the policy version. The date must fall between the version's `effectiveFromDate` and `effectiveToDate`. Use `filter` to limit the census to root contract group plans, contacts, or person accounts. Set `shouldGenerateCsv` to create a CSV file of the census details. Set `shouldIncludeMemberPlans` to include insurance plan details for each member.

Check `isSuccess`, `groupCensusId`, and `requestId` on the response. Errors are in the `errors` property.

## Example

This example starts generating an enrollment census from a contract, filters by person account, and includes member plan details and a CSV file.



```apex
// Generate a group census from the policies on a contract.

final String CONTRACT_ID = '800SB00001I80hWYAR';

// Optional: filter by members and/or root contract group plans.
ConnectApi.InsuranceCensusFilterInputRepresentation filter =
    new ConnectApi.InsuranceCensusFilterInputRepresentation();
filter.objectName = 'PersonAccount';   // Contact or PersonAccount
filter.recordIds = new List<String>{ '001SB00001xuR1RYAU' };
// filter.contractGroupPlanIds = new List<String>{ /* CGP ids */ };

ConnectApi.InsuranceGenerateCensusInputRepresentation input =
    new ConnectApi.InsuranceGenerateCensusInputRepresentation();
input.censusName = 'apex_Census';
input.censusType = 'Enrollment';  // e.g. System, Quote, Enrollment, Lead, Renewal
// input.policyEffectiveDate = '2027-09-01';  // yyyy-MM-dd
input.shouldGenerateCsv = true;
input.shouldIncludeMemberPlans = true;
input.filter = filter;
// input.requestId = '08Pxx0000000001EAA';  // only to retry a previously failed job

try {
    ConnectApi.InsuranceGenerateCensusRepresentation result =
        ConnectApi.InsuranceGroupBenefitsFamily.postInsuranceCreateCensus(input, CONTRACT_ID);

    System.debug('isSuccess: ' + result.isSuccess);
    System.debug('groupCensusId: ' + result.groupCensusId);
    System.debug('requestId: ' + result.requestId);
    System.debug('message: ' + result.message);
    System.debug('errors: ' + result.errors);
} catch (Exception e) {
    System.debug('Error while generating the census: ' + e.getMessage());
}

```
