---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: e0421f282684ce8d864b2bae40046f5efbedf568ca46b9b880a712325534ca6e
title: postInsuranceGroupRating(gbGroupRatingInputParam, quoteId)
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries-fsc-ins/insurance-developer-guide/guides/insurance/insurance-group-benefits/apex-reference/ns-connectapi/insurancegroupbenefitsfamily/apex-connectapi-insurancegroupbenefitsfamily-postinsurancegrouprating.md
canonical_url: https://developer.salesforce.com/docs/industries/insurance-developer-guide/guide/apex-connectapi-insurancegroupbenefitsfamily-postinsurancegrouprating.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: bd2bc8c5828e4aec5b928a93760e7bb7bbeae843f4b5cf40b54415103ceb712f
products:
  - Insurance
---

# postInsuranceGroupRating(gbGroupRatingInputParam, quoteId)

Rate a group benefits quote to calculate premiums for all quote line items.

## API Version

65.0

## Requires Chatter

No

## Signature

`public static ConnectApi.InsuranceGroupRatingOutputRepresentation postInsuranceGroupRating(ConnectApi.InsuranceGroupRatingInputRepresentation gbGroupRatingInputParam, String quoteId)`

## Parameters

**_gbGroupRatingInputParam_**

- Type: [`ConnectApi.InsuranceGroupRatingInputRepresentation`](https://developer.salesforce.com/docs/industries/insurance-developer-guide/input-classes/apex-connectapi-input-insurance-group-rating.md)
- The details required for the group rating process.

**_quoteId_**

- Type: String
- ID of the quote to perform the group rating on.

## Return Value

Type: [`ConnectApi.InsuranceGroupRatingOutputRepresentation`](https://developer.salesforce.com/docs/industries/insurance-developer-guide/output-classes/apex-connectapi-output-insurance-group-rating.md)

## Example

Here's an example of how to invoke the Insurance Group Rating API from Apex code.



```apex
// Group Rating via Connect API (simple version)

// 1) Build the input
ConnectApi.InsuranceGroupRatingInputRepresentation input =
    new ConnectApi.InsuranceGroupRatingInputRepresentation();

// Required: Quote Line Item Ids to rate
// input.quoteLineItemIds = new List<String>{
//     '0QLxx00000001A1AAY', '0QLxx00000001A2AAY'
// };

// Optional: Rating date (ISO-8601, e.g., 2025-11-26)
input.ratingDate = '2025-11-26T14:19:30.000';

// Optional: Batch size (process quote line items in batches)
// input.batchSize = 100;

// 2) Execute the POST API with the Quote Id
String quoteId = '0Q0SG000000PcEz0AK'; // Quote Id (type 0Q0)

try {
    ConnectApi.InsuranceGroupRatingOutputRepresentation result =
        ConnectApi.InsuranceGroupBenefitsFamily.postInsuranceGroupRating(
            input,
            quoteId
        );

    System.debug('Group Rating success: ' + result.isSuccess);
    System.debug('Errors: ' + JSON.serializePretty(result.errors));
} catch (Exception e) {
    System.debug('Group Rating error: ' + e.getMessage());
}
```
