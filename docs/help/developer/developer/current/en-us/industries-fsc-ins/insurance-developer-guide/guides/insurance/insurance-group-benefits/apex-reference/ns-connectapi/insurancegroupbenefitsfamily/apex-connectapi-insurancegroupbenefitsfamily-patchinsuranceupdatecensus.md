---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 48269e2efa7b200c06516c777ddf2e0828857d8bb36e0038ed459acef3d230cf
title: patchInsuranceUpdateCensus(updateCensusInputParam, contractId)
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries-fsc-ins/insurance-developer-guide/guides/insurance/insurance-group-benefits/apex-reference/ns-connectapi/insurancegroupbenefitsfamily/apex-connectapi-insurancegroupbenefitsfamily-patchinsuranceupdatecensus.md
canonical_url: https://developer.salesforce.com/docs/industries/insurance-developer-guide/guide/apex-connectapi-insurancegroupbenefitsfamily-patchinsuranceupdatecensus.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: e92096742b4f2facbd229fe00cfc1e7c9b8f653a0b7a789f2660e1409578d881
products:
  - Insurance
---

# patchInsuranceUpdateCensus(updateCensusInputParam, contractId)

Update a group census from policy enrollments and endorsements on an existing group benefits contract.

## API Version

68.0

## Requires Chatter

No

## Signature

`public static ConnectApi.InsuranceRefreshCensusRepresentation patchInsuranceUpdateCensus(ConnectApi.InsuranceRefreshCensusInputRepresentation updateCensusInputParam, String contractId)`


## Parameters

**_updateCensusInputParam_**

- Type: [ `ConnectApi.InsuranceRefreshCensusInputRepresentation`](https://developer.salesforce.com/docs/industries/insurance-developer-guide/input-classes/apex-connectapi-input-insurance-refresh-census.md)
- Group census ID, date range, optional filters, and update options used to refresh the group census.

**_contractId_**

- Type: String
- ID of the insurance contract whose policy enrollments and endorsements are used to update the group census.

## Return Value

Type: [ `ConnectApi.InsuranceRefreshCensusRepresentation` ](https://developer.salesforce.com/docs/industries/insurance-developer-guide/output-classes/apex-connectapi-output-insurance-refresh-census.md)

## Usage

Use this method to update a group census from policy enrollments and endorsements on an existing group benefits contract. Specify the contract in `contractId` and the census in `groupCensusId`. Set `startDate` and `endDate` in `yyyy-MM-dd` format to define the enrollment and endorsement window. Set `policyEffectiveDate` in the same format to select the policy version. The date must fall between the version's `effectiveFromDate` and `effectiveToDate`.

This method runs asynchronously and returns a `requestId` that you can use to track the job. To retry a failed run, pass that `requestId` with the same `groupCensusId`.

Use `filter` to limit the update to root contract group plans, contacts, or person accounts. Set `shouldGenerateCSV` to create a CSV file of the updated census details. Set `shouldIncludeMemberPlans` to include insurance plan details for each member. To stamp additional field values on group census members, add items to `groupCensusAdditionalFields`.

Check `isSuccess`, `groupCensusId`, and `requestId` on the response. Errors are in the `errors` property.

## Example

This example starts updating a group census from a contract for a date range, filters by person account, stamps an additional census field, and includes member plan details and a CSV file.



```apex
// Update a group census from policy enrollments and endorsements on a contract.

final String CONTRACT_ID = '800SB00001HNnddYAD';

// Optional: filter by members and/or root contract group plans.
ConnectApi.InsuranceCensusFilterInputRepresentation filter =
    new ConnectApi.InsuranceCensusFilterInputRepresentation();
filter.objectName = 'PersonAccount';
filter.recordIds = new List<String>{ '001SB00001wg2zZYAQ' };
// filter.contractGroupPlanIds = new List<String>{ /* optional: root contract group plan IDs */ };

ConnectApi.InsuranceApexStringRepresentation sourceSystem =
    new ConnectApi.InsuranceApexStringRepresentation();
sourceSystem.key = 'SourceSystemName';
sourceSystem.value = 'new';

ConnectApi.InsuranceRefreshCensusInputRepresentation input =
    new ConnectApi.InsuranceRefreshCensusInputRepresentation();
input.groupCensusId = '0rfSB000000505pYAA';
input.startDate = '2026-07-04';
input.endDate = '2026-08-10';
input.policyEffectiveDate = '2026-12-12';
input.shouldIncludeMemberPlans = true;
input.shouldGenerateCSV = true;
input.filter = filter;
input.groupCensusAdditionalFields = new List<ConnectApi.InsuranceApexStringRepresentation>{
    sourceSystem
};
// input.requestId = '08Pxx0000000001EAA';  // only to retry records that failed in a previous run

try {
    ConnectApi.InsuranceRefreshCensusRepresentation result =
        ConnectApi.InsuranceGroupBenefitsFamily.patchInsuranceUpdateCensus(input, CONTRACT_ID);

    System.debug('isSuccess: ' + result.isSuccess);
    System.debug('groupCensusId: ' + result.groupCensusId);
    System.debug('requestId: ' + result.requestId);
    System.debug('message: ' + result.message);
    System.debug('errors: ' + result.errors);
} catch (Exception e) {
    System.debug('Error while updating the census: ' + e.getMessage());
}

```
