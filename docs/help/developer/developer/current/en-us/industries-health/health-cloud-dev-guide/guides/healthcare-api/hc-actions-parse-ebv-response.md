---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: e7968132589016af31c6798685bdfabd4106817aa02e8a89b5e644dcd8e91a49
title: Parse Eligibility and Benefit Verification (EBV) Response Action
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries-health/health-cloud-dev-guide/guides/healthcare-api/hc-actions-parse-ebv-response.md
canonical_url: https://developer.salesforce.com/docs/industries/health-cloud-dev-guide/guide/hc-actions-parse-ebv-response.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: f58636107c28fe4f6abf1602e273e046783d3fa04735496939cd31c68326636e
products:
  - Health
---

# Parse Eligibility and Benefit Verification (EBV) Response Action

Parses the Call 2 (isPriorAuthRequired) JSON response from the eligibility and benefits clearinghouse and extracts the taskId to use for callback correlation.

This action is categorized under Health Cloud and is used to process the response from the second call in the eligibility and benefits verification process, specifically extracting the correlation ID for asynchronous callbacks.

## Supported REST HTTP Methods

**URI**: `/services/data/vXX.X/actions/standard/parseEbvResponse`

Where `XX.X` is the latest API version.

**Formats**: JSON, XML

**HTTP Methods**: POST

**Authentication**: `Authorization: Bearer TOKEN`

Where `TOKEN` is your OAuth access token.

## Inputs

|Input|Type|Description|
|-----|----|-----------|
|`httpStatusCode`|Integer|The HTTP status code from the callout. Non-2xx codes are treated as failures. Defaults to 200 if not provided.|
|`responseBody`|String|Required<br/>The raw JSON response body from the Call 2 (isPriorAuthRequired) clearinghouse callout.|

## Outputs

|Output|Type|Description|
|------|----|-----------|
|`taskId`|String|The Infinitus task UUID that's extracted from the response and used for callback correlation.|

## Example

Sample Request


```nolang
{
        "inputs": [
        {
        "responseBody": "{\"taskId\": \"550e8400-e29b-41d4-a716-44665544xx00\", \"status\": \"processing\"}",
        "httpStatusCode": 200
        }
        ]
        }
```

Sample Response


```nolang
[
        {
        "taskId": "550e8400-e29b-41d4-a716-44665544xx00"
        }
        ]
```

