---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: d2086479b11479ab02788f86d0bba4d8b8aaab015d1986b19cf14209a4318e4e
title: getRatingInput(insGetRatingInputInputRepresentation)
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries-fsc-ins/insurance-developer-guide/guides/insurance/insurance-design-advisor/apex-reference/ns-connectapi/insurancedesignadvisorfamily/apex-connectapi-insurancedesignadvisorfamily-getratinginput-1.md
canonical_url: https://developer.salesforce.com/docs/industries/insurance-developer-guide/guide/apex-connectapi-insurancedesignadvisorfamily-getratinginput-1.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: edd4b1d6522c3f7ba5b49476ee0a11fab48f9877455aa27cacce5babe03eaf46
products:
  - Insurance
---

# getRatingInput(insGetRatingInputInputRepresentation)

Generate a sample rating input for the specified insurance product, and use the generated rating input as the request body in the Insurance Product Rating API after replacing sample values with real data.

## API Version

68.0

## Requires Chatter

No

## Signature

`public static ConnectApi.InsGetRatingInputRepresentation getRatingInput(ConnectApi.InsGetRatingInputInputRepresentation insGetRatingInputInputRepresentation)`


## Parameters

- _insGetRatingInputInputRepresentation_

  - : Type: [`ConnectApi.InsGet​Rating​Input​InputRepresentation`](https://developer.salesforce.com/docs/industries/insurance-developer-guide/input-classes/apex-connectapi-input-ins-get-rating-input.md)

    Required. Input that identifies the root Product2 record for which to generate a sample rating input payload.

## Return Value

Type: [`ConnectApi.InsGet​Rating​Input​Representation`](https://developer.salesforce.com/docs/industries/insurance-developer-guide/output-classes/apex-connectapi-output-ins-get-rating-input.md)

## Usage

Use this method at design time to generate a sample rating input payload for a root insurance product. Provide a Product2 ID. The method traverses the product hierarchy, including bundles, components, and attributes, builds a fully populated sample request body suitable for the Insurance Product Rating API, and returns it as a JSON string in `ratingInput`.

The generated payload includes product codes, instance keys, and attribute codes with sample values. Parse the `ratingInput` string, replace sample values with real data, and then submit the result to the product-rating API. Review `additionalDetails` for guidance about fields the sample may omit, such as `transactionType`.

When generation succeeds, `ratingInput` contains the sample payload and `errors` is empty or null. When generation fails, `errors` lists the failures. Examples include:

- `SF-INS-DSAV-00013` — a product ID is required. Specify a valid product ID.
- `SF-INS-DSAV-00014` — the specified product ID doesn’t exist or isn’t accessible.

## Example

This sample generates a rating input payload from Apex.



```apex
ConnectApi.InsGetRatingInputInputRepresentation input =
    new ConnectApi.InsGetRatingInputInputRepresentation();
input.productId = '01txx0000006i3DAAQ';

ConnectApi.InsGetRatingInputRepresentation result =
    ConnectApi.InsuranceDesignAdvisorFamily.getRatingInput(input);

System.debug('ratingInput=' + result.ratingInput);
System.debug('additionalDetails=' + result.additionalDetails);
System.debug('errors=' + result.errors);
```
