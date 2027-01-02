---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 7a69cef12471b76a6ade50f5b8119caa66591e4883b751cc6292f23c57fb5230
title: validateApiRequest(insRequestValidationInputRepresentation)
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries-fsc-ins/insurance-developer-guide/guides/insurance/insurance-design-advisor/apex-reference/ns-connectapi/insurancedesignadvisorfamily/apex-connectapi-insurancedesignadvisorfamily-validateapirequest-1.md
canonical_url: https://developer.salesforce.com/docs/industries/insurance-developer-guide/guide/apex-connectapi-insurancedesignadvisorfamily-validateapirequest-1.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: c2bdf28011a864fd155344e122a5b2f4d707acc334e4754c741d26c7fdec99c9
products:
  - Insurance
---

# validateApiRequest(insRequestValidationInputRepresentation)

Validate a JSON request body for the Insurance Quote or Insurance Product Rating API by checking product codes, attributes, instance keys, and required fields against the configured product model.

## API Version

68.0

## Requires Chatter

No

## Signature

`public static ConnectApi.InsRequestValidationRepresentation validateApiRequest(ConnectApi.InsRequestValidationInputRepresentation insRequestValidationInputRepresentation)`


## Parameters

- _insRequestValidationInputRepresentation_

  - : Type: [`ConnectApi.InsRequest​Validation​InputRepresentation`](https://developer.salesforce.com/docs/industries/insurance-developer-guide/input-classes/apex-connectapi-input-ins-request-validation.md)

    Required. Input that specifies the insurance Connect API path and the serialized JSON request body to validate.

## Return Value

Type: [`ConnectApi.InsRequest​Validation​Representation`](https://developer.salesforce.com/docs/industries/insurance-developer-guide/output-classes/apex-connectapi-output-ins-request-validation.md)

## Usage

Use this method at design time to pre-validate an Insurance Connect API request body before submission. Provide an API path such as `insurance/quotes` or `insurance/product-rating`, and a serialized JSON request body. The method verifies product references, hierarchy relationships, instance keys, attribute definitions, and JSON structure, and returns actionable findings for any detected issues.

Validation includes these checks:

- Product code existence and active status
- Parent-child hierarchy structure in `quoteLineItems` / `salesTransactionItems` and nested `childProducts`
- Non-empty `instanceKey` arrays in `instanceKeys` entries
- Attribute code existence and active status against registered `AttributeDefinition` records
- JSON parse validation for the request body string

For unsupported API paths, the method returns a valid result with an informational message rather than an error. Supported paths are `insurance/quotes` and `insurance/product-rating`.

When validation succeeds, `isValid` is `true` and `results` is empty or contains only informational findings. When validation finds issues, `isValid` is `false` and `results` lists the findings. When required input is missing, `errors` can include request-level failures such as:

- `SF-INS-DSAV-00041` — the request payload is required. Provide a valid JSON payload and API path.

## Example

This sample validates an API request payload from Apex.



```apex
ConnectApi.InsRequestValidationInputRepresentation input =
    new ConnectApi.InsRequestValidationInputRepresentation();
input.apiPath     = 'insurance/product-rating';
input.requestBody = '{"ratingInputs":[{"productCode":"autoSilver"}]}';

ConnectApi.InsRequestValidationRepresentation result =
    ConnectApi.InsuranceDesignAdvisorFamily.validateApiRequest(input);

System.debug('isValid=' + result.isValid);
System.debug('results=' + result.results);
System.debug('errors=' + result.errors);
```
