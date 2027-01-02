---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 3df0a1b744cc1992904578c98f172a07e92a0dd7f4386105f62469e19417af28
title: Parse Eligibility and Benefit Verification (EBV) FHIR Response Action
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries-health/health-cloud-dev-guide/guides/healthcare-api/hc-actions-parse-ebv-fhir-response.md
canonical_url: https://developer.salesforce.com/docs/industries/health-cloud-dev-guide/guide/hc-actions-parse-ebv-fhir-response.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 37fa3cdcc6ca9fdbb6237396bf746afca52694a0302dcbffbd1bdccf7122ff5d
products:
  - Health
---

# Parse Eligibility and Benefit Verification (EBV) FHIR Response Action

Parses the first FHIR coverage eligibility response call and creates coverage benefit records.

This action is categorized under Health Cloud and is used to process raw FHIR JSON data from a patient eligibility and benefits verification request.

## Supported REST HTTP Methods

**URI**: `/services/data/vXX.X/actions/standard/parseEbvFhirResponse`

Where `XX.X` is the latest API version.

**Formats**: JSON, XML

**HTTP Methods**: POST

**Authentication**: `Authorization: Bearer TOKEN`

Where `TOKEN` is your OAuth access token.

## Inputs

|Input|Type|Description|
|-----|----|-----------|
|`careBenefitVerifyRequestId`|ID|Required<br/>The ID of the care benefit verify request.|
|`jsonResponse`|String|Required<br/>The raw JSON response from the first FHIR request call to verify patient eligibility and benefits.|
|`memberPlanId`|ID|Required<br/>The ID of the member plan to link the coverage benefit to.|

## Outputs

|Output|Type|Description|
|------|----|-----------|
| | | |
|`coverageBenefitId`|ID|The ID of the coverage benefit record that was created.|
|`errorMessage`|String|The error details if parsing and record creation failed.|
|`isCoverageActive`|Boolean|Indicates whether insurance coverage is currently active (`true`) or not (`false`).|
|`isSuccess`|Boolean|Indicates whether parsing and record creation was successful (`true`) or not (`false`).|

## Example

This sample request is for the Parse Eligibility and Benefit Verification (EBV) FHIR Response action


```nolang
{
        "inputs": [
        {
        "memberPlanId": "0p0xx0000004C92GAE",
        "careBenefitVerifyRequestId": "0kdxx0000004C92GAE",
        "jsonResponse": "{\"resourceType\": \"Bundle\", \"id\": \"coverage-eligibility-response-example\", ...}"
        }
        ]
        }
```

This sample response is for the Parse Eligibility and Benefit Verification (EBV) FHIR Response action


```nolang
[
        {
        "isSuccess": true,
        "errorMessage": null,
        "coverageBenefitId": "0jfxx0000004C92GAE",
        "isCoverageActive": true
        }
        ]
```

