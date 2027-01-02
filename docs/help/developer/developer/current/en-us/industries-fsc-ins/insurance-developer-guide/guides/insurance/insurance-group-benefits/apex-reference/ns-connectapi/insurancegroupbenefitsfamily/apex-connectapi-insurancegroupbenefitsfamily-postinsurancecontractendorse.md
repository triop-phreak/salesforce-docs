---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: a2acb3a94baab9a64ce933eae69707877b3cfc7c843259e77f703674b9616e78
title: postInsuranceContractEndorse(contractEndorseInputParam)
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries-fsc-ins/insurance-developer-guide/guides/insurance/insurance-group-benefits/apex-reference/ns-connectapi/insurancegroupbenefitsfamily/apex-connectapi-insurancegroupbenefitsfamily-postinsurancecontractendorse.md
canonical_url: https://developer.salesforce.com/docs/industries/insurance-developer-guide/guide/apex-connectapi-insurancegroupbenefitsfamily-postinsurancecontractendorse.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: fdd3555dc369b5e535517c5c541f0d0df534457fb95b8b1e2829bae91167128a
products:
  - Insurance
---

# postInsuranceContractEndorse(contractEndorseInputParam)

Create an endorsed contract version from a quote for a mid-term adjustment.

## API Version

68.0

## Requires Chatter

No

## Signature

`public static ConnectApi.InsuranceContractEndorseRepresentation postInsuranceContractEndorse(ConnectApi.InsuranceContractEndorseInputRepresentation contractEndorseInputParam)`


## Parameters

**_contractEndorseInputParam_**

- Type: [ `ConnectApi.InsuranceContractEndorseInputRepresentation`](https://developer.salesforce.com/docs/industries/insurance-developer-guide/input-classes/apex-connectapi-input-insurance-contract-endorse.md)
- Quote ID, endorsement effective date, optional date-copy behavior, and additional fields used to create the endorsed contract.

## Return Value

Type: [ `ConnectApi.InsuranceContractEndorseRepresentation` ](https://developer.salesforce.com/docs/industries/insurance-developer-guide/output-classes/apex-connectapi-output-insurance-contract-endorse.md)

## Usage

Use this method to create an endorsed contract version from a quote. The method carries forward existing contract and contract group plan details and links the new version to the previous contract. Specify the quote in `quoteId` and the endorsement start date in `effectiveDate` using `yyyy-MM-dd` format.

Set `updateExistingContractDates` to `true` or omit it to copy the source contract end date onto the endorsed contract. Set it to `false` to skip copying the end date.

To stamp additional fields on `Contract`, `InsuranceContract`, or `ContractGroupPlan`, add items to `additionalFields`. For a contract group plan, set `productPath` to identify where in the product hierarchy the fields apply.

This method runs synchronously. Check `isSuccess` and `contractId` on the response. Errors are in the `errors` property.

## Example

This example creates an endorsed contract from a quote, sets the endorsement effective date, and stamps enrollment dates on the insurance contract.



```apex
// Create an endorsed contract version from a quote.

final String SOURCE_QUOTE_ID = '0Q0SB000000w6zV0AQ';
final String EFFECTIVE_DATE = '2026-09-01';   // yyyy-MM-dd

// Optional: additional fields for Contract / InsuranceContract / ContractGroupPlan.
ConnectApi.InsuranceApexStringRepresentation enrollmentStart =
    new ConnectApi.InsuranceApexStringRepresentation();
enrollmentStart.key = 'EnrollmentStartDate';
enrollmentStart.value = '2026-09-01';

ConnectApi.InsuranceApexStringRepresentation enrollmentEnd =
    new ConnectApi.InsuranceApexStringRepresentation();
enrollmentEnd.key = 'EnrollmentEndDate';
enrollmentEnd.value = '2026-09-30';

ConnectApi.InsuranceContractItem insuranceContractItem = new ConnectApi.InsuranceContractItem();
insuranceContractItem.entity = 'InsuranceContract';
// insuranceContractItem.productPath = 'Health/Dental';
insuranceContractItem.fields = new List<ConnectApi.InsuranceApexStringRepresentation>{
    enrollmentStart, enrollmentEnd
};

ConnectApi.InsuranceContractEndorseInputRepresentation input =
    new ConnectApi.InsuranceContractEndorseInputRepresentation();
input.quoteId = SOURCE_QUOTE_ID;
input.effectiveDate = EFFECTIVE_DATE;
// input.updateExistingContractDates = true;  // optional; default true copies source contract end date
input.additionalFields = new List<ConnectApi.InsuranceContractItem>{ insuranceContractItem };

try {
    ConnectApi.InsuranceContractEndorseRepresentation result =
        ConnectApi.InsuranceGroupBenefitsFamily.postInsuranceContractEndorse(input);

    System.debug('isSuccess: ' + result.isSuccess);
    System.debug('contractId: ' + result.contractId);
    System.debug('message: ' + result.message);
    System.debug('errors: ' + result.errors);
} catch (Exception e) {
    System.debug('Error while endorsing the contract: ' + e.getMessage());
}

```
