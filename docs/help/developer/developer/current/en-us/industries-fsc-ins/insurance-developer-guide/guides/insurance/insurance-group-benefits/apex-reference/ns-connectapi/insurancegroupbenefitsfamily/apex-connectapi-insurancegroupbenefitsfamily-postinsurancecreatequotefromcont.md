---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 4778df3db80ec44067abaa4cf334764f34bcb49b092140c660f9ca262063a59f
title: postInsuranceCreateQuoteFromContract(createQuoteFromContractInputParam, contractId)
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries-fsc-ins/insurance-developer-guide/guides/insurance/insurance-group-benefits/apex-reference/ns-connectapi/insurancegroupbenefitsfamily/apex-connectapi-insurancegroupbenefitsfamily-postinsurancecreatequotefromcont.md
canonical_url: https://developer.salesforce.com/docs/industries/insurance-developer-guide/guide/apex-connectapi-insurancegroupbenefitsfamily-postinsurancecreatequotefromcont.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 6bac8ee5a81cd1935774bb3f5616face3a26538f291c0b3f19cd60dc52efc562
products:
  - Insurance
---

# postInsuranceCreateQuoteFromContract(createQuoteFromContractInputParam, contractId)

Create a quote from an existing insurance contract, including the quote structure and line items.

## API Version

67.0

## Requires Chatter

No

## Signature

`public static ConnectApi.InsuranceCreateQuoteFromContractOutputRepresentation postInsuranceCreateQuoteFromContract(ConnectApi.InsuranceCreateQuoteFromContractInputRepresentation createQuoteFromContractInputParam, String contractId)`


## Parameters

**_createQuoteFromContractInputParam_**

- Type: [`ConnectApi.InsuranceCreateQuoteFromContractInputRepresentation`](https://developer.salesforce.com/docs/industries/insurance-developer-guide/input-classes/apex-connectapi-input-insurance-create-quote-from-contract.md)
- Input details used to create the quote from the contract, including effective dates, transaction type, census information, and optional configuration options.

**_contractId_**

- Type: String
- ID of the insurance contract used to create the quote.

## Return Value

Type: [`ConnectApi.InsuranceCreateQuoteFromContractOutputRepresentation`](https://developer.salesforce.com/docs/industries/insurance-developer-guide/output-classes/apex-connectapi-output-insurance-create-quote-from-contract-output.md)

## Usage

Use this method to create a quote from an existing insurance contract, including the quote structure and line items. Specify the contract in `contractId`. All properties on the input representation are optional.

Set `quoteName`, `transactionType` (such as GB Endorsement or GB Renewal), and `insuranceQuoteType` (such as Endorsement or Renewal) on the quote. Use `eventEffectiveFromDate` and `eventEffectiveToDate` in `yyyy-MM-dd` format. Associate a census with `groupCensusId`.

To apply field overrides to `Quote` or `QuoteLineItem`, add items to `additionalFields`. Each item identifies the `entity`, optional `productPath`, and `fields` as key-value pairs. Set `configOptions` to control whether configuration and qualification rules run.

Check `isSuccess` and `quoteId` on the response. Errors are in the `errors` property.

## Example

This example creates a quote from an existing contract. It sets quote name, transaction type, effective dates, and census, and it applies an optional line-item field override.



```apex
// Create a quote from an existing contract.

final String CONTRACT_ID = '800SB00001IhQijYAF';

// Optional: field overrides for Quote / QuoteLineItem.
ConnectApi.InsuranceApexStringRepresentation field =
    new ConnectApi.InsuranceApexStringRepresentation();
field.key = 'PlanAllocationType__std';
field.value = 'Restrictive';

ConnectApi.InsuranceQuoteItem quoteItem = new ConnectApi.InsuranceQuoteItem();
quoteItem.entity = 'QuoteLineItem';
quoteItem.productPath = 'ciBasic';
quoteItem.fields = new List<ConnectApi.InsuranceApexStringRepresentation>{ field };

// Optional: configuration and qualification rules.
ConnectApi.InsGBQuoteConfigOptions configOptions = new ConnectApi.InsGBQuoteConfigOptions();
configOptions.executeConfigurationRules = false;
configOptions.executeQualificationRules = false;

ConnectApi.InsuranceCreateQuoteFromContractInputRepresentation input =
    new ConnectApi.InsuranceCreateQuoteFromContractInputRepresentation();
input.quoteName = 'Apex Generated Quote';
input.transactionType = 'GB Endorsement';   // e.g. GB Endorsement, GB Renewal
input.insuranceQuoteType = 'GroupRenewal';  // e.g. Endorsement, Renewal
input.eventEffectiveFromDate = '2027-09-01';   // yyyy-MM-dd
input.eventEffectiveToDate = '2028-08-31';     // yyyy-MM-dd
input.groupCensusId = '0rfSB0000004eA9YAI';
// input.ratingDate = '2026-09-01';
// input.censusRatingType = 'Member Based';   // e.g. Member Based, Summary Based
input.configOptions = configOptions;
input.additionalFields = new List<ConnectApi.InsuranceQuoteItem>{ quoteItem };

try {
    ConnectApi.InsuranceCreateQuoteFromContractOutputRepresentation result =
        ConnectApi.InsuranceGroupBenefitsFamily.postInsuranceCreateQuoteFromContract(input, CONTRACT_ID);

    System.debug('isSuccess: ' + result.isSuccess);
    System.debug('quoteId: ' + result.quoteId);
    System.debug('message: ' + result.message);
    System.debug('errors: ' + result.errors);
} catch (Exception e) {
    System.debug('Error while creating a quote from the contract: ' + e.getMessage());
}

```
