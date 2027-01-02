---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 21b6bb33a7cf85a2c32e00bbd575a57d1d812988ce8f89401423b3140b48a85f
title: Build Eligibility and Benefit Verification (EBV) Request Action
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries-health/health-cloud-dev-guide/guides/healthcare-api/hc-actions-build-ebv-request.md
canonical_url: https://developer.salesforce.com/docs/industries/health-cloud-dev-guide/guide/hc-actions-build-ebv-request.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 30f051ce6f94b354667cecffcdf99a42540bcec9fb166de047b69bf731830377
products:
  - Health
---

# Build Eligibility and Benefit Verification (EBV) Request Action

Builds the request payload to initiate the eligibility and benefits verification process.

This action is categorized under Health Cloud and is used to construct the FHIR-compliant request payload required to verify patient eligibility and insurance benefits.

## Supported REST HTTP Methods

**URI**: `/services/data/vXX.X/actions/standard/buildEvbRequest`

Where `XX.X` is the latest API version.

**Formats**: JSON, XML

**HTTP Methods**: POST

**Authentication**: `Authorization: Bearer TOKEN`

Where `TOKEN` is your OAuth access token.

## Inputs

|Input|Type|Description|
|-----|----|-----------|
|`callbackExtensionUrl`|String|The FHIR extension type URL. Defaults to [`https://infinitus.ai/fhir/callback-url`](https://infinitus.ai/fhir/callback-url) if null or empty.|
|`callbackUrl`|String|The callback URL value to use for asynchronous responses. The extension is omitted if this value is null or empty.|
|`csrId`|ID|Required<br/>The clinical service request record ID for this eligibility and benefits verification run.|
|`memberPlanId`|ID|Required<br/>The member plan ID for the eligibility request.|
|`requestType`|String|Indicates which payload to build.|

## Outputs

|Output|Type|Description|
|------|----|-----------|
|`apiPath`|String|The API path to use with the Invoke Generic FHIR Client.|
|`requestPayload`|String|The FHIR Coverage Eligibility Request payload to send to the Invoke Generic FHIR Client.|

