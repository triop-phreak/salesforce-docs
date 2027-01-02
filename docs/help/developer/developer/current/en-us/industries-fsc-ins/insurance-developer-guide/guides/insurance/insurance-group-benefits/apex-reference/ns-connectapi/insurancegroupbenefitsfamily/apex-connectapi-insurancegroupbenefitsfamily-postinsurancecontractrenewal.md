---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 66e2474c28b9f6332273ded2ba1bea6d0d50a759606498eb9ced6fdb54248200
title: postInsuranceContractRenewal(contractRenewalInputParam)
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries-fsc-ins/insurance-developer-guide/guides/insurance/insurance-group-benefits/apex-reference/ns-connectapi/insurancegroupbenefitsfamily/apex-connectapi-insurancegroupbenefitsfamily-postinsurancecontractrenewal.md
canonical_url: https://developer.salesforce.com/docs/industries/insurance-developer-guide/guide/apex-connectapi-insurancegroupbenefitsfamily-postinsurancecontractrenewal.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 69d305c0806d604a6493ae2c91707ba026a4ae406378cdbeff647bda8c7a0559
products:
  - Insurance
---

# postInsuranceContractRenewal(contractRenewalInputParam)

Create a renewed-term group benefits contract from a quote.

## API Version

68.0

## Requires Chatter

No

## Signature

`public static ConnectApi.InsuranceContractRenewalRepresentation postInsuranceContractRenewal(ConnectApi.InsuranceContractRenewalInputRepresentation contractRenewalInputParam)`


## Parameters

**_contractRenewalInputParam_**

- Type: [ `ConnectApi.InsuranceContractRenewalInputRepresentation`](https://developer.salesforce.com/docs/industries/insurance-developer-guide/input-classes/apex-connectapi-input-insurance-contract-renewal.md)
- Quote ID, renewal date, optional contract end date and term, and additional fields used to create the renewed contract.

## Return Value

Type: [ `ConnectApi.InsuranceContractRenewalRepresentation` ](https://developer.salesforce.com/docs/industries/insurance-developer-guide/output-classes/apex-connectapi-output-insurance-contract-renewal.md)

## Usage

Use this method to create a renewed insurance contract from a renewal quote. The method carries forward applicable contract details and line items for the next coverage term. Specify the quote in `quoteId` and the start of the renewed term in `renewalDate` using `yyyy-MM-dd` format.

To set the end of the renewed term, use `contractEndDate` in `yyyy-MM-dd` format, or set `contractTerm` in months. The default term is 12 months.

To stamp additional fields on `Contract`, `InsuranceContract`, or `ContractGroupPlan`, add items to `additionalFields`. For a contract group plan, set `productPath` to identify where in the product hierarchy the fields apply.

This method runs synchronously. Check `isSuccess` and `contractId` on the response. Errors are in the `errors` property.

## Example

This example creates a renewed-term contract from a quote, sets the renewal date, and stamps an enrollment start date on the insurance contract.



```apex
// Create a renewed-term contract from a quote.

final String SOURCE_QUOTE_ID = '0Q0xx0000004C92CAE';
final String RENEWAL_DATE = '2027-01-01';   // yyyy-MM-dd

// Optional: additional fields for Contract / InsuranceContract / ContractGroupPlan.
ConnectApi.InsuranceApexStringRepresentation enrollmentStart =
    new ConnectApi.InsuranceApexStringRepresentation();
enrollmentStart.key = 'EnrollmentStartDate';
enrollmentStart.value = '2027-01-01';

ConnectApi.InsuranceContractItem insuranceContractItem = new ConnectApi.InsuranceContractItem();
insuranceContractItem.entity = 'InsuranceContract';
// insuranceContractItem.productPath = 'Health/Dental';
insuranceContractItem.fields = new List<ConnectApi.InsuranceApexStringRepresentation>{
    enrollmentStart
};

ConnectApi.InsuranceContractRenewalInputRepresentation input =
    new ConnectApi.InsuranceContractRenewalInputRepresentation();
input.quoteId = SOURCE_QUOTE_ID;
input.renewalDate = RENEWAL_DATE;
// input.contractTerm = 12;                    // optional; term in months
// input.contractEndDate = '2027-12-31';       // optional; yyyy-MM-dd
input.additionalFields = new List<ConnectApi.InsuranceContractItem>{ insuranceContractItem };

try {
    ConnectApi.InsuranceContractRenewalRepresentation result =
        ConnectApi.InsuranceGroupBenefitsFamily.postInsuranceContractRenewal(input);

    System.debug('isSuccess: ' + result.isSuccess);
    System.debug('contractId: ' + result.contractId);
    System.debug('message: ' + result.message);
    System.debug('errors: ' + result.errors);
} catch (Exception e) {
    System.debug('Error while renewing the contract: ' + e.getMessage());
}

```
