---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: e6290ae5d5b1ac063d994fc2f2451dcc85f287b6775600780c1357994c14cfff
title: postInsuranceIssueContract(issueContractInputParam)
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries-fsc-ins/insurance-developer-guide/guides/insurance/insurance-group-benefits/apex-reference/ns-connectapi/insurancegroupbenefitsfamily/apex-connectapi-insurancegroupbenefitsfamily-postinsuranceissuecontract.md
canonical_url: https://developer.salesforce.com/docs/industries/insurance-developer-guide/guide/apex-connectapi-insurancegroupbenefitsfamily-postinsuranceissuecontract.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 65b4b10550faff6a03557b2b3e44ac80ab48c2763e4fd4594a2017366d2f21d8
products:
  - Insurance
---

# postInsuranceIssueContract(issueContractInputParam)

Issue a group benefits contract from a quote synchronously to activate coverage.

## API Version

68.0

## Requires Chatter

No

## Signature

`public static ConnectApi.InsuranceIssueContractRepresentation postInsuranceIssueContract(ConnectApi.InsuranceIssueContractInputRepresentation issueContractInputParam)`


## Parameters

**_issueContractInputParam_**

- Type: [ `ConnectApi.InsuranceIssueContractInputRepresentation`](https://developer.salesforce.com/docs/industries/insurance-developer-guide/input-classes/apex-connectapi-input-insurance-issue-contract.md)
- Quote ID and optional contract dates, term, transaction detail level, and additional fields used to issue the contract.

## Return Value

Type: [ `ConnectApi.InsuranceIssueContractRepresentation` ](https://developer.salesforce.com/docs/industries/insurance-developer-guide/output-classes/apex-connectapi-output-insurance-issue-contract.md)

## Usage

Use this method to issue a group benefits contract from a quote synchronously. Specify the quote in `quoteId`.

To override dates derived from the quote, set `contractStartDate` and `contractEndDate` in `yyyy-MM-dd` format, or set `contractTerm` in months. Set `transactionDetailLevel` to `PLAN_LEVEL`, `COVERAGE_LEVEL`, or `CHARGE_LEVEL`. The default value is `PLAN_LEVEL`.

To stamp additional fields on `Contract`, `InsuranceContract`, or `ContractGroupPlan`, add items to `additionalFields`. For a contract group plan, set `productPath` to identify where in the product hierarchy the fields apply.

This method runs synchronously. Check `isSuccess` and `contractId` on the response. Errors are in the `errors` property.

## Example

This is a sample example that shows how to issue a contract from a quote, overrides the contract dates, sets plan-level transaction detail, and applies an enrollment start date on the insurance contract from Apex code.



```apex
// Issue a group benefits contract from a quote.

final String SOURCE_QUOTE_ID = '0Q0SB000000w6zV0AQ';

// Optional: additional fields for Contract / InsuranceContract / ContractGroupPlan.
ConnectApi.InsuranceApexStringRepresentation enrollmentStart =
    new ConnectApi.InsuranceApexStringRepresentation();
enrollmentStart.key = 'EnrollmentStartDate';
enrollmentStart.value = '2026-09-01';

ConnectApi.InsuranceContractItem insuranceContractItem = new ConnectApi.InsuranceContractItem();
insuranceContractItem.entity = 'InsuranceContract';
// insuranceContractItem.productPath = 'Health/Dental';
insuranceContractItem.fields = new List<ConnectApi.InsuranceApexStringRepresentation>{
    enrollmentStart
};

ConnectApi.InsuranceIssueContractInputRepresentation input =
    new ConnectApi.InsuranceIssueContractInputRepresentation();
input.quoteId = SOURCE_QUOTE_ID;
input.contractStartDate = '2026-09-01';       // optional; yyyy-MM-dd
input.contractEndDate = '2027-08-31';         // optional; yyyy-MM-dd
// input.contractTerm = 12;                   // optional
input.transactionDetailLevel = 'PLAN_LEVEL';  // optional; PLAN_LEVEL | COVERAGE_LEVEL | CHARGE_LEVEL
input.additionalFields = new List<ConnectApi.InsuranceContractItem>{ insuranceContractItem };

try {
    ConnectApi.InsuranceIssueContractRepresentation result =
        ConnectApi.InsuranceGroupBenefitsFamily.postInsuranceIssueContract(input);

    System.debug('isSuccess: ' + result.isSuccess);
    System.debug('contractId: ' + result.contractId);
    System.debug('message: ' + result.message);
    System.debug('errors: ' + result.errors);
} catch (Exception e) {
    System.debug('Error while issuing the contract: ' + e.getMessage());
}

```
