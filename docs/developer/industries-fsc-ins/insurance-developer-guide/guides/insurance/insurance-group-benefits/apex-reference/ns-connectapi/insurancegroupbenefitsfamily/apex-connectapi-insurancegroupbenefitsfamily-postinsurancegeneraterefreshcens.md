---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 6362b40d9cc6e966fcfd68c3607ff1eabaf03fb320a2ecffed5c2c5ccb67f44a
title: postInsuranceGenerateRefreshCensusMembers(generateRefreshCensusMembersInputParam, contractId)
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries-fsc-ins/insurance-developer-guide/guides/insurance/insurance-group-benefits/apex-reference/ns-connectapi/insurancegroupbenefitsfamily/apex-connectapi-insurancegroupbenefitsfamily-postinsurancegeneraterefreshcens.md
canonical_url: https://developer.salesforce.com/docs/industries/insurance-developer-guide/guide/apex-connectapi-insurancegroupbenefitsfamily-postinsurancegeneraterefreshcens.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 410a3c73993196edc69d6d687ffccfbf592ae41b13f62012eaf475b465b1dee3
products:
  - Insurance
---

# postInsuranceGenerateRefreshCensusMembers(generateRefreshCensusMembersInputParam, contractId)

Generate or update group census members from policy information on an existing group benefits contract.

## API Version

68.0

## Requires Chatter

No

## Signature

`public static ConnectApi.InsuranceGenerateRefreshCensusMembersRep postInsuranceGenerateRefreshCensusMembers(ConnectApi.InsuranceGenerateRefreshCensusMembersInputRep generateRefreshCensusMembersInputParam, String contractId)`


## Parameters

**_generateRefreshCensusMembersInputParam_**

- Type: [ `ConnectApi.InsuranceGenerateRefreshCensusMembersInputRep`](https://developer.salesforce.com/docs/industries/insurance-developer-guide/input-classes/apex-connectapi-input-insurance-generate-refresh-census-members.md)
- Census details, member identifiers, optional policy date, and additional fields used to generate or update group census members.

**_contractId_**

- Type: String
- ID of the insurance contract whose policy data is used to generate or update group census member information.

## Return Value

Type: [ `ConnectApi.InsuranceGenerateRefreshCensusMembersRep` ](https://developer.salesforce.com/docs/industries/insurance-developer-guide/output-classes/apex-connectapi-output-insurance-generate-refresh-census-members.md)

## Usage

Use this method to generate or update group census members and their plan configuration details from policy information on an existing group benefits contract. Specify the contract in `contractId`. Identify members with `personAccountIds` or `contactIds`. If you specify contact IDs, also set `policyIds`.

To update members on an existing census, set `groupCensusId`. To create a census, set `censusName` and `censusType`, such as Enrollment or Quote. Set `policyEffectiveDate` in `yyyy-MM-dd` format to select the policy version. The date must fall between the version's `effectiveFromDate` and `effectiveToDate`.

Set `shouldGenerateCsv` to create a CSV file of the census data. Set `shouldIncludeMemberPlans` to include insurance plan details for each member. To stamp additional field values on members, set `additionalFields` with a list of members and their fields.

Check `isSuccess` and `groupCensusId` on the response. Errors are in the `errors` property.

## Example

This example generates census members from a contract for a person account, includes member plan details, and stamps an additional field on the member.



```apex
// Generate or update group census members from policy information on a contract.

final String CONTRACT_ID = '800SB00001HNnddYAD';

// Optional: additional field values per member.
ConnectApi.InsuranceApexStringRepresentation sourceSystem =
    new ConnectApi.InsuranceApexStringRepresentation();
sourceSystem.key = 'SourceSystemIdentifier';
sourceSystem.value = 'new';

ConnectApi.InsuranceUpsertMemberRep member = new ConnectApi.InsuranceUpsertMemberRep();
member.memberId = '001SB00001wg2zZYAQ';
member.fields = new List<ConnectApi.InsuranceApexStringRepresentation>{ sourceSystem };

ConnectApi.InsuranceGenerateRefreshCensusMembersAdditionalFieldsRep additionalFields =
    new ConnectApi.InsuranceGenerateRefreshCensusMembersAdditionalFieldsRep();
additionalFields.members = new List<ConnectApi.InsuranceUpsertMemberRep>{ member };

ConnectApi.InsuranceGenerateRefreshCensusMembersInputRep input =
    new ConnectApi.InsuranceGenerateRefreshCensusMembersInputRep();
input.censusName = 'sync_censuS_apex';
input.censusType = 'Enrollment';  // e.g. System, Quote, Enrollment, Lead, Renewal
// input.groupCensusId = '0rfSB000000505pYAA';  // set to refresh members on an existing census
input.personAccountIds = new List<String>{ '001SB00001wg2zZYAQ' };
// input.contactIds = new List<String>{ /* Contact IDs — require policyIds to resolve */ };
// input.policyIds = new List<String>{ /* Policy IDs to source member info for the contacts */ };
input.policyEffectiveDate = '2026-12-12';
input.shouldIncludeMemberPlans = true;
input.additionalFields = additionalFields;

try {
    ConnectApi.InsuranceGenerateRefreshCensusMembersRep result =
        ConnectApi.InsuranceGroupBenefitsFamily.postInsuranceGenerateRefreshCensusMembers(input, CONTRACT_ID);

    System.debug('isSuccess: ' + result.isSuccess);
    System.debug('groupCensusId: ' + result.groupCensusId);
    System.debug('errors: ' + result.errors);
} catch (Exception e) {
    System.debug('Error while generating or updating census members: ' + e.getMessage());
}

```
