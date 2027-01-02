---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: aa90f058b33e250271c924f8265e4fa6e27e376c0ad635a9b79c3da1d94fd34e
title: getCommissionProcessing(commissionProcessingInput)
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries-fsc-ins/insurance-developer-guide/guides/insurance/insurance-brokerage/apex-reference/ns-connectapi/insurancebrokeragefamily/apex-connectapi-insurancebrokeragefamily-getcommissionprocessing-1.md
canonical_url: https://developer.salesforce.com/docs/industries/insurance-developer-guide/guide/apex-connectapi-insurancebrokeragefamily-getcommissionprocessing-1.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: d34d375bf29c86e23aea7ac52a089cf3143ba5e0c5daf6a059b8e38b644ff195
products:
  - Insurance
---

# getCommissionProcessing(commissionProcessingInput)

Process commission statements in an asynchronous manner by using the preconfigured batch job.

## API Version

63.0

## Requires Chatter

No

## Signature

`public static ConnectApi.InsuranceCommissionProcessingOutputRepresentation getCommissionProcessing(ConnectApi.InsuranceCommissionProcessingInputRepresentation commissionProcessingInput)`


## Parameters

**_commissionProcessingInput_**

- Type: [`ConnectApi.InsuranceCommissionProcessingInputRepresentation`](https://developer.salesforce.com/docs/industries/insurance-developer-guide/input-classes/apex-connectapi-input-insurance-commission-processing.md)
- Input representation details of the insurance commission processing API.

## Return Value

Type: [`ConnectApi.InsuranceCommissionProcessingOutputRepresentation`](https://developer.salesforce.com/docs/industries/insurance-developer-guide/output-classes/apex-connectapi-output-insurance-commission-processing-output.md)

## Usage

Commission Statement Processing API uses a JSON input that contains a list of `commissionStatementIds`. The service processes the commission statement asynchronously by using a batch job. The batch job calls the processing flow to process each commission statement line item. When the processing is complete, the service updates the commission statement and sends a notification to the user.
